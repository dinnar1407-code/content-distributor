// LinkedIn — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class LinkedInAdapter extends BaseChannelAdapter {
  readonly id = "linkedin" as const;
  readonly name = "LinkedIn";
  readonly icon = "💼";
  readonly color = "#0A66C2";
  readonly supportedTypes: ContentType[] = ["long_post", "article", "link_share", "image_post"];
  readonly maxLength = 3000;
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "LinkedIn API integration coming soon — add LINKEDIN_ACCESS_TOKEN and LINKEDIN_PERSON_URN to .env.local to enable",
    };
  }
}
