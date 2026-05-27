// TikTok — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class TiktokAdapter extends BaseChannelAdapter {
  readonly id = "tiktok" as const;
  readonly name = "TikTok";
  readonly icon = "🎵";
  readonly color = "#000000";
  readonly supportedTypes: ContentType[] = ["video"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "TikTok API integration coming soon — Stubbed structure",
    };
  }
}
