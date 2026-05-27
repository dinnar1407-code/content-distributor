// Threads — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class ThreadsAdapter extends BaseChannelAdapter {
  readonly id = "threads" as const;
  readonly name = "Threads";
  readonly icon = "🧵";
  readonly color = "#000000";
  readonly supportedTypes: ContentType[] = ["short_post", "image_post"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "Threads API integration coming soon",
    };
  }
}
