// WeChat Video — Coming Soon
import { BaseChannelAdapter } from "./base";
import { ChannelConfig, ContentType, PublishContent, PublishResult } from "../types";

export class WechatVideoAdapter extends BaseChannelAdapter {
  readonly id = "wechat_video" as const;
  readonly name = "微信视频号";
  readonly icon = "📹";
  readonly color = "#07C160";
  readonly supportedTypes: ContentType[] = ["video"];
  readonly requiresApproval = true;

  async publish(_content: PublishContent, _config: ChannelConfig): Promise<PublishResult> {
    return {
      success: false,
      error: "微信视频号 API 接入中 — 预留结构",
    };
  }
}
