// WordPress — REST API (production-ready when credentials are set)
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class WordPressAdapter extends BaseChannelAdapter {
  readonly id = "wordpress" as const;
  readonly name = "WordPress";
  readonly icon = "📰";
  readonly color = "#21759B";
  readonly supportedTypes: ContentType[] = ["article", "short_post"];
  readonly requiresApproval = true;

  async publish(content: PublishContent, config: ChannelConfig): Promise<PublishResult> {
    const siteUrl = config.credentials.siteUrl;
    const username = config.credentials.username;
    const appPassword = config.credentials.appPassword;

    if (!siteUrl || !username || !appPassword) {
      return {
        success: false,
        error: "WordPress not configured — add WORDPRESS_SITE_URL, WORDPRESS_USERNAME, WORDPRESS_APP_PASSWORD to .env.local",
      };
    }

    try {
      const normalizedUrl = siteUrl.replace(/\/$/, "");
      const endpoint = `${normalizedUrl}/wp-json/wp/v2/posts`;
      const authString = Buffer.from(`${username}:${appPassword}`).toString("base64");

      const metaStatus = content.metadata?.status as string | undefined;
      const publishStatus =
        metaStatus === "publish" || metaStatus === "draft"
          ? metaStatus
          : config.defaults?.publishStatus === "publish"
          ? "publish"
          : "draft";

      const tagSlugs = (content.tags ?? []).map((t) =>
        t.toLowerCase().replace(/\s+/g, "-")
      );

      const postData: Record<string, unknown> = {
        title: content.title || "Untitled",
        content: content.body,
        status: publishStatus,
        ...(content.summary ? { excerpt: content.summary } : {}),
        ...(tagSlugs.length > 0 ? { tags: tagSlugs } : {}),
      };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Basic ${authString}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(postData),
      });

      if (!response.ok) {
        const errorData = (await response.json().catch(() => ({}))) as Record<string, unknown>;
        const errorMessage =
          "message" in errorData
            ? String(errorData.message)
            : `HTTP ${response.status}`;
        return { success: false, error: errorMessage };
      }

      const post = (await response.json()) as { id?: number; link?: string };

      if (!post.id || !post.link) {
        return { success: false, error: "Invalid response from WordPress" };
      }

      return {
        success: true,
        postId: String(post.id),
        postUrl: post.link,
      };
    } catch (err) {
      return { success: false, error: err instanceof Error ? err.message : "Unknown error" };
    }
  }
}
