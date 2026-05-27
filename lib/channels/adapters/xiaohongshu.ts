// 小红书 — Coming Soon (no official API available)
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class XiaohongshuAdapter extends BaseChannelAdapter {
  readonly id = "xiaohongshu" as const;
  readonly name = "小红书";
  readonly icon = "📕";
  readonly color = "#FF2442";
  readonly supportedTypes: ContentType[] = ["image_post", "short_post"];
  readonly maxLength = 1000;
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "小红书暂无官方 API，接口预留中。",
    };
  }
}
