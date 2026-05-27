import { ChannelAdapter, ChannelId } from "./types";
import { TwitterAdapter } from "./adapters/twitter";
import { LinkedInAdapter } from "./adapters/linkedin";
import { YouTubeAdapter } from "./adapters/youtube";
import { WechatAdapter } from "./adapters/wechat";
import { XiaohongshuAdapter } from "./adapters/xiaohongshu";
import { DouyinAdapter } from "./adapters/douyin";
import { TelegramChannelAdapter } from "./adapters/telegram-channel";
import { InstagramAdapter } from "./adapters/instagram";
import { FacebookAdapter } from "./adapters/facebook";
import { MediumAdapter } from "./adapters/medium";
import { WordPressAdapter } from "./adapters/wordpress";
import { WechatVideoAdapter } from "./adapters/wechat-video";
import { KuaishouAdapter } from "./adapters/kuaishou";
import { BilibiliAdapter } from "./adapters/bilibili";
import { TiktokAdapter } from "./adapters/tiktok";
import { ThreadsAdapter } from "./adapters/threads";
import { PinterestAdapter } from "./adapters/pinterest";

class ChannelRegistry {
  private adapters = new Map<ChannelId, ChannelAdapter>();

  constructor() {
    this.register(new TelegramChannelAdapter());
    this.register(new TwitterAdapter());
    this.register(new WechatAdapter());
    this.register(new DouyinAdapter());
    this.register(new XiaohongshuAdapter());
    this.register(new WechatVideoAdapter());
    this.register(new KuaishouAdapter());
    this.register(new BilibiliAdapter());
    this.register(new TiktokAdapter());
    this.register(new YouTubeAdapter());
    this.register(new FacebookAdapter());
    this.register(new InstagramAdapter());
    this.register(new ThreadsAdapter());
    this.register(new PinterestAdapter());
    this.register(new LinkedInAdapter());
    this.register(new WordPressAdapter());
    this.register(new MediumAdapter());
  }

  private register(adapter: ChannelAdapter) {
    this.adapters.set(adapter.id, adapter);
  }

  get(id: ChannelId): ChannelAdapter | undefined {
    return this.adapters.get(id);
  }

  getAll(): ChannelAdapter[] {
    return Array.from(this.adapters.values());
  }
}

export const channelRegistry = new ChannelRegistry();
