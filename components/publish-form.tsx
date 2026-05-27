"use client";

import { useState } from "react";
import { ChannelId, PublishContent } from "@/lib/channels/types";

interface ChannelPublishResult {
  channelId: string;
  channelName: string;
  icon: string;
  color: string;
  success: boolean;
  postUrl?: string;
  error?: string;
}

interface ChannelInfo {
  id: ChannelId;
  name: string;
  icon: string;
  color: string;
  description: string;
  isReady: boolean;
}

const CN_CHANNELS: ChannelInfo[] = [
  { id: "wechat", name: "微信公众号", icon: "💬", color: "#07C160", description: "Long-form articles", isReady: true },
  { id: "douyin", name: "抖音", icon: "🎵", color: "#000000", description: "Short video", isReady: false },
  { id: "xiaohongshu", name: "小红书", icon: "📕", color: "#FF2442", description: "Lifestyle blog", isReady: false },
  { id: "wechat_video", name: "微信视频号", icon: "📹", color: "#07C160", description: "Social video", isReady: false },
  { id: "kuaishou", name: "快手", icon: "🎬", color: "#FF4500", description: "Short video", isReady: false },
  { id: "bilibili", name: "Bilibili", icon: "📺", color: "#00A1D6", description: "Video & ACG", isReady: false },
];

const GLOBAL_CHANNELS: ChannelInfo[] = [
  { id: "telegram_channel", name: "Telegram", icon: "✈️", color: "#229ED9", description: "Instant messaging", isReady: true },
  { id: "twitter", name: "Twitter / X", icon: "𝕏", color: "#000000", description: "Short posts", isReady: true },
  { id: "tiktok", name: "TikTok", icon: "🎵", color: "#000000", description: "Global video", isReady: false },
  { id: "youtube", name: "YouTube", icon: "▶️", color: "#FF0000", description: "Video platform", isReady: false },
  { id: "facebook", name: "Facebook", icon: "👥", color: "#1877F2", description: "Social network", isReady: false },
  { id: "instagram", name: "Instagram", icon: "📸", color: "#E4405F", description: "Photo & video", isReady: false },
  { id: "threads", name: "Threads", icon: "🧵", color: "#000000", description: "Text-based social", isReady: false },
  { id: "pinterest", name: "Pinterest", icon: "📌", color: "#BD081C", description: "Visual discovery", isReady: false },
  { id: "linkedin", name: "LinkedIn", icon: "💼", color: "#0A66C2", description: "Professional", isReady: false },
];

export default function PublishForm() {
  const [body, setBody] = useState("");
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [link, setLink] = useState("");
  const [tags, setTags] = useState("");
  const [selectedChannels, setSelectedChannels] = useState<Set<ChannelId>>(
    new Set(["telegram_channel"])
  );
  const [results, setResults] = useState<ChannelPublishResult[] | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleChannel(id: ChannelId, isReady: boolean) {
    if (!isReady) return;
    setSelectedChannels((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function handlePublish() {
    if (selectedChannels.size === 0) {
      setError("Please select at least one channel");
      return;
    }

    setIsPublishing(true);
    setResults(null);
    setError(null);

    const content: PublishContent = {
      title: title.trim() || undefined,
      body,
      imageUrls: imageUrl.trim() ? [imageUrl.trim()] : undefined,
      link: link.trim() || undefined,
      tags: tags
        .split(/[,，]/)
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      const res = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, channelIds: Array.from(selectedChannels) }),
      });

      const data = (await res.json()) as { results?: ChannelPublishResult[]; error?: string };

      if (!res.ok) {
        setError(data.error || "Publish failed");
      } else {
        setResults(data.results || []);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
    } finally {
      setIsPublishing(false);
    }
  }

  const successCount = results?.filter((r) => r.success).length ?? 0;
  const failCount = results?.filter((r) => !r.success).length ?? 0;

  const renderChannelGrid = (channels: ChannelInfo[], label: string) => (
    <div className="mb-8">
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 px-1">{label}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {channels.map((ch) => {
          const checked = selectedChannels.has(ch.id);
          return (
            <button
              key={ch.id}
              onClick={() => toggleChannel(ch.id, ch.isReady)}
              disabled={!ch.isReady}
              className={`relative flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                !ch.isReady
                  ? "border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed"
                  : checked
                  ? "border-indigo-500 bg-indigo-50 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <span
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl ${!ch.isReady ? "filter grayscale" : ""}`}
                style={{ backgroundColor: `${ch.color}${ch.isReady ? "20" : "10"}` }}
              >
                {ch.icon}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className={`font-semibold text-sm ${ch.isReady ? "text-gray-900" : "text-gray-400"}`}>{ch.name}</p>
                  {ch.isReady && (
                    <span className="w-2 h-2 rounded-full bg-green-500" title="Ready"></span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5 truncate">{ch.isReady ? ch.description : "Coming Soon"}</p>
              </div>
              {ch.isReady && (
                <div
                  className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    checked ? "bg-indigo-500 border-indigo-500" : "border-gray-300 bg-white"
                  }`}
                >
                  {checked && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Form Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-4">
          <h2 className="text-white font-semibold text-lg">📝 Content Details</h2>
        </div>
        <div className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title (optional)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Catchy title..."
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          {/* Body */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Main Content <span className="text-red-500">*</span>
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your message here..."
              rows={6}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Link</label>
              <input
                type="url"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Channel Selection */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-4">
          <h2 className="text-white font-semibold text-lg">📡 Selection Platforms</h2>
        </div>
        <div className="p-6">
          {renderChannelGrid(CN_CHANNELS, "China Platforms")}
          {renderChannelGrid(GLOBAL_CHANNELS, "Global Platforms")}
        </div>
      </div>

      {/* Publish Button */}
      <button
        onClick={handlePublish}
        disabled={isPublishing || selectedChannels.size === 0 || !body.trim()}
        className="w-full py-4 rounded-xl font-bold text-white text-lg transition-all bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg active:scale-[0.99]"
      >
        {isPublishing ? "Publishing..." : `🚀 Publish to ${selectedChannels.size} Channels`}
      </button>

      {/* Results */}
      {results && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
            <h2 className="font-semibold text-lg">📊 Results</h2>
            <div className="text-sm font-medium">
              <span className="text-green-600">{successCount} Succeeded</span>
              <span className="mx-2 text-gray-300">|</span>
              <span className="text-red-500">{failCount} Failed</span>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {results.map((result) => (
              <div key={result.channelId} className="p-4 flex items-center gap-4">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg"
                  style={{ backgroundColor: `${result.color}20` }}
                >
                  {result.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm">{result.channelName}</p>
                  {result.success ? (
                    <p className="text-xs text-green-600 truncate">{result.postUrl || "Published successfully"}</p>
                  ) : (
                    <p className="text-xs text-red-500 truncate">{result.error}</p>
                  )}
                </div>
                <div>{result.success ? "✅" : "❌"}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
