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

const ACTIVE_CHANNELS: { id: ChannelId; name: string; icon: string; color: string; description: string }[] = [
  { id: "telegram_channel", name: "Telegram Channel", icon: "✈️", color: "#229ED9", description: "Instant messaging" },
  { id: "twitter", name: "Twitter / X", icon: "𝕏", color: "#000000", description: "Short posts & threads" },
  { id: "wechat", name: "微信公众号", icon: "💬", color: "#07C160", description: "Long-form articles" },
];

const COMING_SOON_CHANNELS: { id: ChannelId; name: string; icon: string; color: string }[] = [
  { id: "linkedin", name: "LinkedIn", icon: "💼", color: "#0A66C2" },
  { id: "wordpress", name: "WordPress", icon: "📰", color: "#21759B" },
  { id: "medium", name: "Medium", icon: "📖", color: "#000000" },
  { id: "xiaohongshu", name: "小红书", icon: "📕", color: "#FF2442" },
  { id: "youtube", name: "YouTube", icon: "▶️", color: "#FF0000" },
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

  function toggleChannel(id: ChannelId) {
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

  return (
    <div className="space-y-8">
      {/* Form Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
          <h2 className="text-white font-semibold text-lg">📝 Content</h2>
        </div>
        <div className="p-6 space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title (optional)</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your post a catchy title..."
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          {/* Body */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Content <span className="text-red-500">*</span>
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="What do you want to share? Write your message here..."
              rows={6}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
            />
            <div className="flex justify-between items-center mt-1">
              <p className="text-xs text-gray-500">Plain text or Markdown supported</p>
              <p className={`text-xs font-medium ${body.length > 280 ? "text-orange-500" : "text-gray-400"}`}>
                {body.length} chars
              </p>
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL (optional)</label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          {/* Link */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Link (optional)</label>
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tags (optional, comma separated)
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="ai, news, tech, announcement"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>
        </div>
      </div>

      {/* Channel Selection */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4">
          <h2 className="text-white font-semibold text-lg">📡 Select Channels</h2>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-500 mb-4">Choose where to publish your content</p>

          {/* Active channels */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {ACTIVE_CHANNELS.map((ch) => {
              const checked = selectedChannels.has(ch.id);
              return (
                <button
                  key={ch.id}
                  onClick={() => toggleChannel(ch.id)}
                  className={`relative flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                    checked
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleChannel(ch.id)}
                    className="sr-only"
                  />
                  <span
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl"
                    style={{ backgroundColor: `${ch.color}20` }}
                  >
                    {ch.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm">{ch.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{ch.description}</p>
                  </div>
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
                </button>
              );
            })}
          </div>

          {/* Coming soon channels */}
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide font-semibold mb-3">
              Coming Soon
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {COMING_SOON_CHANNELS.map((ch) => (
                <div
                  key={ch.id}
                  className="flex items-center gap-2 p-3 rounded-xl border border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed"
                  title={`${ch.name} — Coming Soon`}
                >
                  <span className="text-lg">{ch.icon}</span>
                  <span className="text-sm text-gray-500 font-medium">{ch.name}</span>
                  <span className="ml-auto text-xs text-gray-400">🔜</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Publish Button */}
      <button
        onClick={handlePublish}
        disabled={isPublishing || selectedChannels.size === 0 || !body.trim()}
        className="w-full py-4 rounded-xl font-semibold text-white text-lg transition-all bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200 active:scale-98"
      >
        {isPublishing ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Publishing...
          </span>
        ) : (
          `🚀 Publish to ${selectedChannels.size} channel${selectedChannels.size !== 1 ? "s" : ""}`
        )}
      </button>

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <span className="text-red-500 text-xl flex-shrink-0">❌</span>
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      {/* Results */}
      {results && results.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className={`px-6 py-4 border-b border-gray-200 ${successCount > 0 && failCount === 0 ? "bg-green-50" : failCount > 0 && successCount === 0 ? "bg-red-50" : "bg-gray-50"}`}>
            <h2 className="font-semibold text-lg">
              📊 Results{" "}
              <span className="text-green-600 font-bold">{successCount} ✓</span>
              {failCount > 0 && <span className="text-red-500 font-bold"> · {failCount} ✗</span>}
            </h2>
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
                    result.postUrl ? (
                      <a
                        href={result.postUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-indigo-600 hover:underline truncate block"
                      >
                        {result.postUrl}
                      </a>
                    ) : (
                      <p className="text-xs text-green-600">Published successfully</p>
                    )
                  ) : (
                    <p className="text-xs text-red-500 truncate">{result.error}</p>
                  )}
                </div>
                <div className="flex-shrink-0">
                  {result.success ? (
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 text-lg">
                      ✓
                    </span>
                  ) : (
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-red-100 text-red-500 text-lg">
                      ✗
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
