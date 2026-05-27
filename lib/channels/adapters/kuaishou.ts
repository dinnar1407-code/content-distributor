// Kuaishou — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class KuaishouAdapter extends BaseChannelAdapter {
  readonly id = "kuaishou" as const;
  readonly name = "快手";
  readonly icon = "🎬";
  readonly color = "#FF4500";
  readonly supportedTypes: ContentType[] = ["video"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "快手 API 接入中 — 预留结构",
    };
  }
}
