// Facebook — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class FacebookAdapter extends BaseChannelAdapter {
  readonly id = "facebook" as const;
  readonly name = "Facebook";
  readonly icon = "👥";
  readonly color = "#1877F2";
  readonly supportedTypes: ContentType[] = ["short_post", "image_post", "video"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "Facebook Graph API integration coming soon",
    };
  }
}
