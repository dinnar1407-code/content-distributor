import { ChannelAdapter, ChannelId } from "./types";
import { TelegramChannelAdapter } from "./adapters/telegram-channel";
import { TwitterAdapter } from "./adapters/twitter";
import { LinkedInAdapter } from "./adapters/linkedin";
import { WordPressAdapter } from "./adapters/wordpress";
import { WechatAdapter } from "./adapters/wechat";
import { XiaohongshuAdapter } from "./adapters/xiaohongshu";
import { YouTubeAdapter } from "./adapters/youtube";
import { MediumAdapter } from "./adapters/medium";

class ChannelRegistry {
  private adapters = new Map<ChannelId, ChannelAdapter>();

  register(adapter: ChannelAdapter): void {
    this.adapters.set(adapter.id, adapter);
  }

  get(id: ChannelId): ChannelAdapter | undefined {
    return this.adapters.get(id);
  }

  getAll(): ChannelAdapter[] {
    return Array.from(this.adapters.values());
  }

  getEnabled(): ChannelAdapter[] {
    return this.getAll();
  }

  isRegistered(id: ChannelId): boolean {
    return this.adapters.has(id);
  }
}

export const channelRegistry = new ChannelRegistry();

// Register all adapters
channelRegistry.register(new TelegramChannelAdapter());
channelRegistry.register(new TwitterAdapter());
channelRegistry.register(new LinkedInAdapter());
channelRegistry.register(new WordPressAdapter());
channelRegistry.register(new WechatAdapter());
channelRegistry.register(new XiaohongshuAdapter());
channelRegistry.register(new YouTubeAdapter());
channelRegistry.register(new MediumAdapter());
