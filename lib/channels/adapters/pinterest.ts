// Pinterest — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class PinterestAdapter extends BaseChannelAdapter {
  readonly id = "pinterest" as const;
  readonly name = "Pinterest";
  readonly icon = "📌";
  readonly color = "#BD081C";
  readonly supportedTypes: ContentType[] = ["image_post"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "Pinterest API integration coming soon",
    };
  }
}
