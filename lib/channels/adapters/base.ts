import {
  ChannelAdapter, ChannelConfig, ChannelId, ContentType,
  FormattedContent, PostAnalytics, PostStatus,
  PublishContent, PublishResult, ValidationResult,
} from "../types";

export abstract class BaseChannelAdapter implements ChannelAdapter {
  abstract readonly id: ChannelId;
  abstract readonly name: string;
  abstract readonly icon: string;
  abstract readonly color: string;
  abstract readonly supportedTypes: ContentType[];
  readonly maxLength?: number = undefined;
  readonly requiresApproval: boolean = true;

  abstract publish(content: PublishContent, config: ChannelConfig): Promise<PublishResult>;

  validate(content: PublishContent): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!content.body || content.body.trim().length === 0) {
      errors.push("Content body cannot be empty");
    }
    if (this.maxLength && content.body.length > this.maxLength) {
      errors.push(`Content exceeds ${this.maxLength} character limit (current: ${content.body.length})`);
    }
    if (!content.imageUrls?.length && this.supportedTypes.includes("image_post")) {
      warnings.push("Consider adding images to improve engagement");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  formatContent(content: PublishContent): FormattedContent {
    const warnings: string[] = [];
    let primary = content.body;

    if (this.maxLength && primary.length > this.maxLength) {
      primary = primary.slice(0, this.maxLength - 3) + "...";
      warnings.push(`Content truncated from ${content.body.length} to ${this.maxLength} characters`);
    }

    return { primary, warnings };
  }

  async getStatus(_postId: string, _config: ChannelConfig): Promise<PostStatus> {
    return { postId: _postId, status: "live" };
  }

  async getAnalytics(_postId: string, _config: ChannelConfig): Promise<PostAnalytics> {
    throw new Error(`${this.name} Analytics not yet implemented`);
  }

  protected stubPublish(): PublishResult {
    return {
      success: false,
      error: `${this.name} not yet connected — add credentials in .env.local to enable`,
    };
  }
}
