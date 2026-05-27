// Medium — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class MediumAdapter extends BaseChannelAdapter {
  readonly id = "medium" as const;
  readonly name = "Medium";
  readonly icon = "📖";
  readonly color = "#000000";
  readonly supportedTypes: ContentType[] = ["article", "long_post"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "Medium integration coming soon — add MEDIUM_INTEGRATION_TOKEN and MEDIUM_AUTHOR_ID to .env.local to enable",
    };
  }
}
