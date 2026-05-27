// ================================================================
// 全媒体矩阵发布接口定义
// ================================================================

export type ChannelId =
  | "telegram_channel" // Production
  | "twitter"          // Production
  | "wechat"           // Production
  | "douyin"
  | "xiaohongshu"
  | "wechat_video"
  | "kuaishou"
  | "bilibili"
  | "tiktok"
  | "youtube"
  | "facebook"
  | "instagram"
  | "threads"
  | "pinterest"
  | "linkedin"
  | "wordpress"
  | "medium";

export type ContentType =
  | "short_post"
  | "long_post"
  | "article"
  | "thread"
  | "video"
  | "image_post"
  | "link_share";

export type PublishStatus =
  | "pending"
  | "approved"
  | "publishing"
  | "published"
  | "failed"
  | "rejected";

// 标准化内容结构
export interface PublishContent {
  title?: string;
  body: string;
  summary?: string;
  imageUrls?: string[];
  videoUrl?: string;
  link?: string;
  tags?: string[];
  metadata?: Record<string, unknown>;
}

// 渠道配置
export interface ChannelConfig {
  channelId: ChannelId;
  enabled: boolean;
  credentials: Record<string, string>;
  defaults?: Record<string, unknown>;
}

// 发布结果
export interface PublishResult {
  success: boolean;
  postId?: string;
  postUrl?: string;
  error?: string;
  raw?: any;
}

// 格式化后的内容
export interface FormattedContent {
  primary: string;
  secondary?: string;
  media?: string[];
  warnings?: string[];
}

// 数据统计
export interface PostAnalytics {
  views?: number;
  likes?: number;
  shares?: number;
  comments?: number;
}

// 发布状态详情
export interface PostStatus {
  postId: string;
  status: "live" | "draft" | "removed";
  rawStatus?: string;
}

// 验证结果
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

// 渠道适配器基类接口
export interface ChannelAdapter {
  readonly id: ChannelId;
  readonly name: string;
  readonly icon: string;
  readonly color: string;
  readonly supportedTypes: ContentType[];
  readonly maxLength?: number;
  readonly requiresApproval: boolean;

  validate(content: PublishContent): ValidationResult;
  formatContent(content: PublishContent): FormattedContent;
  publish(content: PublishContent, config: ChannelConfig): Promise<PublishResult>;
  getStatus(postId: string, config: ChannelConfig): Promise<PostStatus>;
  getAnalytics(postId: string, config: ChannelConfig): Promise<PostAnalytics>;
}
