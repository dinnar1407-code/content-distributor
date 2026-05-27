// YouTube — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class YouTubeAdapter extends BaseChannelAdapter {
  readonly id = "youtube" as const;
  readonly name = "YouTube";
  readonly icon = "▶️";
  readonly color = "#FF0000";
  readonly supportedTypes: ContentType[] = ["video"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "YouTube API integration coming soon — video upload requires Google Cloud OAuth setup",
    };
  }
}
