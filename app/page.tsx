import PublishForm from "@/components/publish-form";

const CHANNELS = [
  { name: "Telegram Channel", icon: "✈️", color: "#229ED9" },
  { name: "Twitter / X", icon: "𝕏", color: "#000000" },
  { name: "微信公众号", icon: "💬", color: "#07C160" },
  { name: "LinkedIn", icon: "💼", color: "#0A66C2" },
  { name: "WordPress", icon: "📰", color: "#21759B" },
  { name: "Medium", icon: "📖", color: "#000000" },
  { name: "小红书", icon: "📕", color: "#FF2442" },
  { name: "YouTube", icon: "▶️", color: "#FF0000" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🚀</span>
            <span className="font-bold text-xl text-gray-900">ContentDistributor</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            System Online
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-6">
          <span>✨</span> Multi-Platform Content Distribution
        </div>
        <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
          一键发布，<span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">多平台直达</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-8">
          Publish Once, Reach Everywhere — Write once, distribute to Telegram, Twitter/X, WeChat, and more in seconds.
        </p>

        {/* Channel Icons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
          {CHANNELS.map((ch) => (
            <div
              key={ch.name}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm"
              title={ch.name}
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-base"
                style={{ backgroundColor: `${ch.color}20` }}
              >
                {ch.icon}
              </span>
              <span className="text-sm font-medium text-gray-700">{ch.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Publish Form */}
      <main className="max-w-4xl mx-auto px-6 pb-20">
        <PublishForm />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-gray-400">
          <p>ContentDistributor — Built with Next.js & Tailwind</p>
          <p>Supports Telegram · Twitter/X · WeChat · WordPress · LinkedIn · Medium · More coming</p>
        </div>
      </footer>
    </div>
  );
}
