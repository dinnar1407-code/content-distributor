// ================================================================
// 全媒体矩阵发布接口定义
// ================================================================

export type ChannelId =
  | "twitter"
  | "linkedin"
  | "youtube"
  | "wechat"
  | "xiaohongshu"
  | "douyin"
  | "telegram_channel"
  | "instagram"
  | "facebook"
  | "medium"
  | "wordpress"
  | "producthunt"
  | "hackernews"
  | "indiehackers";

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
  tags?: string[];
  link?: string;
  language?: "zh" | "en";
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
  raw?: unknown;
}

// 内容格式化结果
export interface FormattedContent {
  primary: string;
  attachments?: unknown[];
  warnings?: string[];
}

// 帖子状态
export interface PostStatus {
  postId: string;
  status: "live" | "removed" | "pending_review";
  publishedAt?: string;
}

// 互动数据
export interface PostAnalytics {
  postId: string;
  impressions: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  fetchedAt: string;
}

// 内容校验结果
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

// ================================================================
// 核心接口
// ================================================================
export interface ChannelAdapter {
  readonly id: ChannelId;
  readonly name: string;
  readonly icon: string;
  readonly color: string;
  readonly supportedTypes: ContentType[];
  readonly maxLength?: number;
  readonly requiresApproval: boolean;

  publish(content: PublishContent, config: ChannelConfig): Promise<PublishResult>;
  validate(content: PublishContent): ValidationResult;
  formatContent(content: PublishContent): FormattedContent;

  getStatus?(postId: string, config: ChannelConfig): Promise<PostStatus>;
  getAnalytics?(postId: string, config: ChannelConfig): Promise<PostAnalytics>;
}
