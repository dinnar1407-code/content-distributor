// 微信公众号 — 完整发布流程（无 DB 版，使用内存缓存）
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

// In-memory token cache (key = appId)
const tokenCache = new Map<string, { token: string; expiresAt: number }>();

const WX_BASE = "https://api.weixin.qq.com";

interface WxTokenResponse {
  access_token?: string;
  expires_in?: number;
  errcode?: number;
  errmsg?: string;
}

async function getAccessToken(appId: string, appSecret: string): Promise<string> {
  const cached = tokenCache.get(appId);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.token;
  }

  const url = `${WX_BASE}/cgi-bin/token?grant_type=client_credential&appid=${appId}&secret=${appSecret}`;
  const res = await fetch(url).catch(() => {
    throw new Error("Failed to get access_token: network error");
  });
  if (!res.ok) {
    throw new Error(`Failed to get access_token: HTTP ${res.status}`);
  }
  const data = (await res.json()) as WxTokenResponse;

  if (!data.access_token) {
    throw new Error(`access_token error: [${data.errcode}] ${data.errmsg}`);
  }

  const expiresAt = Date.now() + ((data.expires_in ?? 7200) - 300) * 1000;
  tokenCache.set(appId, { token: data.access_token, expiresAt });

  return data.access_token;
}

export interface WxArticle {
  title: string;
  author: string;
  content: string;
  digest: string;
  thumb_media_id: string;
  need_open_comment: number;
  only_fans_can_comment: number;
}

function buildArticle(
  content: PublishContent,
  defaults: Record<string, unknown>,
  thumbMediaId: string
): WxArticle {
  return {
    title: content.title ?? "No Title",
    author: typeof defaults.author === "string" ? defaults.author : "",
    content: content.body,
    digest: (content.summary ?? content.body).slice(0, 120),
    thumb_media_id: thumbMediaId,
    need_open_comment: 0,
    only_fans_can_comment: 0,
  };
}

interface WxMediaUploadResponse {
  media_id?: string;
  errcode?: number;
  errmsg?: string;
}

async function uploadThumbMedia(imageUrl: string, accessToken: string): Promise<string> {
  const imgRes = await fetch(imageUrl).catch(() => {
    throw new Error("Cover image download failed: network error");
  });
  if (!imgRes.ok) {
    throw new Error(`Cover image download failed: HTTP ${imgRes.status}`);
  }
  const imgBuffer = await imgRes.arrayBuffer();
  const contentType = imgRes.headers.get("content-type")?.split(";")[0] ?? "image/jpeg";
  const imgBlob = new Blob([imgBuffer], { type: contentType });
  const fileName = imageUrl.split("/").pop()?.split("?")[0] || "cover.jpg";

  const form = new FormData();
  form.append("media", imgBlob, fileName);

  const url = `${WX_BASE}/cgi-bin/media/upload?access_token=${accessToken}&type=thumb`;
  const res = await fetch(url, { method: "POST", body: form }).catch(() => {
    throw new Error("Cover image upload failed: network error");
  });
  if (!res.ok) {
    throw new Error(`Cover image upload failed: HTTP ${res.status}`);
  }
  const data = (await res.json()) as WxMediaUploadResponse;

  if (!data.media_id) {
    throw new Error(`Cover image upload failed: [${data.errcode}] ${data.errmsg}`);
  }

  return data.media_id;
}

interface WxDraftAddResponse {
  media_id?: string;
  errcode?: number;
  errmsg?: string;
}

async function addDraft(article: WxArticle, accessToken: string): Promise<string> {
  const url = `${WX_BASE}/cgi-bin/draft/add?access_token=${accessToken}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ articles: [article] }),
  }).catch(() => {
    throw new Error("Draft creation failed: network error");
  });
  if (!res.ok) {
    throw new Error(`Draft creation failed: HTTP ${res.status}`);
  }
  const data = (await res.json()) as WxDraftAddResponse;

  if (!data.media_id) {
    throw new Error(`Draft creation failed: [${data.errcode}] ${data.errmsg}`);
  }

  return data.media_id;
}

interface WxMassSendResponse {
  errcode?: number;
  errmsg?: string;
  msg_id?: number;
  msg_data_id?: number;
}

async function massSend(draftMediaId: string, accessToken: string): Promise<number> {
  const url = `${WX_BASE}/cgi-bin/message/mass/sendall?access_token=${accessToken}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      filter: { is_to_all: true },
      mpnews: { media_id: draftMediaId },
      msgtype: "mpnews",
      send_ignore_reprint: 1,
    }),
  }).catch(() => {
    throw new Error("Mass send failed: network error");
  });
  if (!res.ok) {
    throw new Error(`Mass send failed: HTTP ${res.status}`);
  }
  const data = (await res.json()) as WxMassSendResponse;

  if (data.errcode !== undefined && data.errcode !== 0) {
    throw new Error(`Mass send failed: [${data.errcode}] ${data.errmsg}`);
  }

  return data.msg_id ?? 0;
}

export class WechatAdapter extends BaseChannelAdapter {
  readonly id = "wechat" as const;
  readonly name = "微信公众号";
  readonly icon = "💬";
  readonly color = "#07C160";
  readonly supportedTypes: ContentType[] = ["article", "long_post", "image_post"];
  readonly requiresApproval = true;

  async publish(content: PublishContent, config: ChannelConfig): Promise<PublishResult> {
    const { appId, appSecret } = config.credentials;

    if (!appId || !appSecret) {
      return { success: false, error: "WeChat AppID or AppSecret not configured" };
    }

    const publishMode =
      typeof config.defaults?.publishMode === "string"
        ? config.defaults.publishMode
        : "draft";
    const defaults = config.defaults ?? {};

    try {
      const accessToken = await getAccessToken(appId, appSecret);

      let thumbMediaId = "";
      if (content.imageUrls?.[0]) {
        thumbMediaId = await uploadThumbMedia(content.imageUrls[0], accessToken);
      } else if (
        typeof defaults.defaultThumbMediaId === "string" &&
        defaults.defaultThumbMediaId
      ) {
        thumbMediaId = defaults.defaultThumbMediaId as string;
      } else {
        return {
          success: false,
          error:
            "微信公众号草稿需要封面图（imageUrls[0] 或 WECHAT_DEFAULT_THUMB_MEDIA_ID）",
        };
      }

      const article = buildArticle(content, defaults, thumbMediaId);
      const draftMediaId = await addDraft(article, accessToken);

      if (publishMode === "mass") {
        const msgId = await massSend(draftMediaId, accessToken);
        return {
          success: true,
          postId: String(msgId),
          raw: { mode: "mass", draftMediaId, msgId },
        };
      }

      return {
        success: true,
        postId: draftMediaId,
        raw: { mode: "draft" },
      };
    } catch (err) {
      return {
        success: false,
        error: err instanceof Error ? err.message : "Unknown error",
      };
    }
  }
}
