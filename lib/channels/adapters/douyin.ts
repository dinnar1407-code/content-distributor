// Douyin — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class DouyinAdapter extends BaseChannelAdapter {
  readonly id = "douyin" as const;
  readonly name = "抖音";
  readonly icon = "🎵";
  readonly color = "#000000";
  readonly supportedTypes: ContentType[] = ["video"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "抖音 API 接入中 — 预留结构",
    };
  }
}
