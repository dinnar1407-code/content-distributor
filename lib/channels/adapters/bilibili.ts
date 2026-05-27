// Bilibili — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class BilibiliAdapter extends BaseChannelAdapter {
  readonly id = "bilibili" as const;
  readonly name = "Bilibili";
  readonly icon = "📺";
  readonly color = "#00A1D6";
  readonly supportedTypes: ContentType[] = ["video", "article"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "Bilibili API 接入中 — 预留结构",
    };
  }
}
