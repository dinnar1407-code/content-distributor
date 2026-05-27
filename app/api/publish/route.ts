import { NextRequest, NextResponse } from "next/server";
import { publishToChannels } from "@/lib/channels/publisher";
import { ChannelId, PublishContent } from "@/lib/channels/types";

export interface PublishRequest {
  content: PublishContent;
  channelIds: ChannelId[];
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as PublishRequest;

    if (!body.content?.body?.trim()) {
      return NextResponse.json(
        { error: "Content body is required" },
        { status: 400 }
      );
    }

    if (!Array.isArray(body.channelIds) || body.channelIds.length === 0) {
      return NextResponse.json(
        { error: "At least one channel must be selected" },
        { status: 400 }
      );
    }

    const results = await publishToChannels(body.channelIds, body.content);

    return NextResponse.json({ results });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
