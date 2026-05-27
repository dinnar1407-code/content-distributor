import { channelRegistry } from "./registry";
import { ChannelId, ChannelConfig, PublishContent } from "./types";

// ── Channel credential loaders (env-var based, no DB needed) ──────────────

const CHANNEL_CREDENTIAL_ENV: Record<ChannelId, Record<string, string>> = {
  telegram_channel: {
    botToken: process.env.TELEGRAM_BOT_TOKEN || "",
    channelId: process.env.TELEGRAM_CHAT_ID || "",
  },
  twitter: {
    apiKey: process.env.TWITTER_API_KEY || "",
    apiSecret: process.env.TWITTER_API_SECRET || "",
    accessToken: process.env.TWITTER_ACCESS_TOKEN || "",
    accessSecret: process.env.TWITTER_ACCESS_SECRET || "",
  },
  wechat: {
    appId: process.env.WECHAT_APP_ID || "",
    appSecret: process.env.WECHAT_APP_SECRET || "",
  },
  wordpress: {
    siteUrl: process.env.WORDPRESS_SITE_URL || "",
    username: process.env.WORDPRESS_USERNAME || "",
    appPassword: process.env.WORDPRESS_APP_PASSWORD || "",
  },
  linkedin: {
    accessToken: process.env.LINKEDIN_ACCESS_TOKEN || "",
    personUrn: process.env.LINKEDIN_PERSON_URN || "",
  },
  medium: {
    integrationToken: process.env.MEDIUM_INTEGRATION_TOKEN || "",
    authorId: process.env.MEDIUM_AUTHOR_ID || "",
  },
  youtube: {},
  xiaohongshu: {},
  douyin: {},
  wechat_video: {},
  kuaishou: {},
  bilibili: {},
  tiktok: {},
  facebook: {},
  instagram: {},
  threads: {},
  pinterest: {},
};

const CHANNEL_DEFAULTS_ENV: Record<ChannelId, Record<string, unknown>> = {
  wechat: {
    publishMode: process.env.WECHAT_PUBLISH_MODE || "draft",
    defaultThumbMediaId: process.env.WECHAT_DEFAULT_THUMB_MEDIA_ID || "",
  },
  telegram_channel: {},
  twitter: {},
  douyin: {},
  xiaohongshu: {},
  wechat_video: {},
  kuaishou: {},
  bilibili: {},
  tiktok: {},
  youtube: {},
  facebook: {},
  instagram: {},
  threads: {},
  pinterest: {},
  linkedin: {},
  wordpress: {},
  medium: {},
};

function isConfigured(credentials: Record<string, string>): boolean {
  return Object.values(credentials).some((v) => v.trim().length > 0);
}

function buildChannelConfig(channelId: ChannelId): ChannelConfig {
  return {
    channelId,
    enabled: isConfigured(CHANNEL_CREDENTIAL_ENV[channelId] ?? {}),
    credentials: CHANNEL_CREDENTIAL_ENV[channelId] ?? {},
    defaults: CHANNEL_DEFAULTS_ENV[channelId] ?? {},
  };
}

// ── Public API ──────────────────────────────────────────────────────────────

export interface ChannelPublishResult {
  channelId: string;
  channelName: string;
  icon: string;
  color: string;
  success: boolean;
  postUrl?: string;
  error?: string;
}

export async function publishToChannels(
  channelIds: ChannelId[],
  content: PublishContent
): Promise<ChannelPublishResult[]> {
  const results: ChannelPublishResult[] = [];

  for (const channelId of channelIds) {
    const adapter = channelRegistry.get(channelId);
    if (!adapter) {
      results.push({
        channelId,
        channelName: channelId,
        icon: "❓",
        color: "#999",
        success: false,
        error: `Channel ${channelId} not registered`,
      });
      continue;
    }

    const config = buildChannelConfig(channelId);

    if (!config.enabled) {
      results.push({
        channelId,
        channelName: adapter.name,
        icon: adapter.icon,
        color: adapter.color,
        success: false,
        error: "Not configured — add credentials in .env.local",
      });
      continue;
    }

    try {
      const result = await adapter.publish(content, config);
      results.push({
        channelId,
        channelName: adapter.name,
        icon: adapter.icon,
        color: adapter.color,
        success: result.success,
        postUrl: result.postUrl,
        error: result.error,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      results.push({
        channelId,
        channelName: adapter.name,
        icon: adapter.icon,
        color: adapter.color,
        success: false,
        error: message,
      });
    }
  }

  return results;
}

export function formatPublishResults(results: ChannelPublishResult[]): string {
  return results
    .map((r) =>
      r.success
        ? `${r.icon} ${r.channelName} ✓${r.postUrl ? ` → ${r.postUrl}` : ""}`
        : `${r.icon} ${r.channelName} ✗ ${r.error || "Failed"}`
    )
    .join("\n");
}
