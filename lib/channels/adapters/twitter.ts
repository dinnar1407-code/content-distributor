import { createHmac, randomBytes } from "crypto";
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class TwitterAdapter extends BaseChannelAdapter {
  readonly id = "twitter" as const;
  readonly name = "Twitter / X";
  readonly icon = "𝕏";
  readonly color = "#000000";
  readonly supportedTypes: ContentType[] = ["short_post", "thread"];
  readonly maxLength = 280;
  readonly requiresApproval = false;

  async publish(content: PublishContent, config: ChannelConfig): Promise<PublishResult> {
    const apiKey = config.credentials.apiKey;
    const apiSecret = config.credentials.apiSecret;
    const accessToken = config.credentials.accessToken;
    const accessSecret = config.credentials.accessSecret;

    if (!apiKey || !apiSecret || !accessToken || !accessSecret) {
      return this.stubPublish();
    }

    try {
      const tweetText = content.body.slice(0, 280);
      const endpoint = "https://api.twitter.com/2/tweets";
      const body = JSON.stringify({ text: tweetText });

      const authHeader = this.generateOAuth1Header(
        endpoint, "POST", apiKey, apiSecret, accessToken, accessSecret
      );

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
        body,
      });

      if (!response.ok) {
        const errorData = (await response.json().catch(() => ({}))) as Record<string, unknown>;
        const errorMessage =
          "detail" in errorData
            ? String(errorData.detail)
            : `HTTP ${response.status}`;
        return { success: false, error: errorMessage };
      }

      const result = (await response.json()) as { data?: { id: string } };
      const tweetId = result.data?.id;

      if (!tweetId) {
        return { success: false, error: "No tweet ID in response" };
      }

      return {
        success: true,
        postId: tweetId,
        postUrl: `https://twitter.com/i/web/status/${tweetId}`,
      };
    } catch (err) {
      return { success: false, error: err instanceof Error ? err.message : "Unknown error" };
    }
  }

  private generateOAuth1Header(
    url: string,
    method: string,
    consumerKey: string,
    consumerSecret: string,
    accessToken: string,
    accessTokenSecret: string
  ): string {
    const nonce = randomBytes(16).toString("hex");
    const timestamp = Math.floor(Date.now() / 1000).toString();

    const oauthParams: Record<string, string> = {
      oauth_consumer_key: consumerKey,
      oauth_token: accessToken,
      oauth_signature_method: "HMAC-SHA1",
      oauth_version: "1.0",
      oauth_nonce: nonce,
      oauth_timestamp: timestamp,
    };

    const sortedParams = Object.keys(oauthParams)
      .sort()
      .map((key) => `${this.percentEncode(key)}=${this.percentEncode(oauthParams[key])}`)
      .join("&");

    const signatureBaseString = [
      method,
      this.percentEncode(url),
      this.percentEncode(sortedParams),
    ].join("&");

    const signingKey = `${this.percentEncode(consumerSecret)}&${this.percentEncode(accessTokenSecret)}`;

    const signature = createHmac("sha1", signingKey)
      .update(signatureBaseString)
      .digest("base64");

    const authorizationParams: Record<string, string> = {
      ...oauthParams,
      oauth_signature: signature,
    };

    return (
      "OAuth " +
      Object.keys(authorizationParams)
        .sort()
        .map((key) => `${key}="${this.percentEncode(authorizationParams[key])}"`)
        .join(", ")
    );
  }

  private percentEncode(str: string): string {
    return encodeURIComponent(str)
      .replace(/!/g, "%21")
      .replace(/\*/g, "%2A")
      .replace(/'/g, "%27")
      .replace(/\(/g, "%28")
      .replace(/\)/g, "%29");
  }
}
