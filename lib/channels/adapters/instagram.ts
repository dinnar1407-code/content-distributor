// Instagram — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class InstagramAdapter extends BaseChannelAdapter {
  readonly id = "instagram" as const;
  readonly name = "Instagram";
  readonly icon = "📸";
  readonly color = "#E4405F";
  readonly supportedTypes: ContentType[] = ["image_post", "video"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "Instagram Graph API integration coming soon",
    };
  }
}
