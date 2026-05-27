# Content Distributor

> 一键发布，多平台直达 — Publish Once, Reach Everywhere

A standalone multi-platform content distribution tool. Write once, publish to Telegram, Twitter/X, WeChat Official Account, and more — in one click.

## ✨ Features

- **Multi-Channel Publishing** — Telegram, Twitter/X, WeChat Official Account (微信公众号) + 5 more coming soon
- **Beautiful Web UI** — Simple, modern publish form with real-time results
- **Channel Status** — See exactly what succeeded or failed per channel
- **Credential Management** — All credentials stored in `.env.local`, never in code
- **TypeScript** — Full type safety throughout
- **Fast Deploy** — One-click deploy to Vercel or Railway

## 🚀 Production-Ready Channels

| Channel | Icon | Status |
|---------|------|--------|
| Telegram Channel | ✈️ | ✅ Live — Bot API |
| Twitter / X | 𝕏 | ✅ Live — OAuth 1.0a API v2 |
| 微信公众号 | 💬 | ✅ Live — Access token + draft mass send |

## 🔜 Coming Soon

| Channel | Icon |
|---------|------|
| LinkedIn | 💼 |
| WordPress | 📰 |
| Medium | 📖 |
| 小红书 | 📕 |
| YouTube | ▶️ |

## 📦 Setup

### 1. Clone & Install

```bash
git clone https://github.com/dinnar1407-code/content-distributor.git
cd content-distributor
npm install
```

### 2. Configure Credentials

Copy the template and fill in your credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your API keys:

```env
# Telegram
TELEGRAM_BOT_TOKEN="your-telegram-bot-token"
TELEGRAM_CHAT_ID="your-telegram-channel-id"

# Twitter / X (OAuth 1.0a)
TWITTER_API_KEY="your-api-key"
TWITTER_API_SECRET="your-api-secret"
TWITTER_ACCESS_TOKEN="your-access-token"
TWITTER_ACCESS_SECRET="your-access-secret"

# WeChat Official Account
WECHAT_APP_ID="your-app-id"
WECHAT_APP_SECRET="your-app-secret"
WECHAT_PUBLISH_MODE="draft"  # or "mass"
```

### 3. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Set your environment variables in the Vercel dashboard under Settings → Environment Variables.

## 🌐 Deploy to Railway

```bash
npm i -g @railway/cli
railway login
railway init
railway up
```

Set environment variables via `railway variables set` or the Railway dashboard.

## 🏗️ Architecture

```
lib/channels/
├── types.ts          # Core interfaces (PublishContent, ChannelAdapter, etc.)
├── registry.ts       # Channel registry — register all adapters here
├── publisher.ts      # publishToChannels() — main publishing engine
└── adapters/
    ├── base.ts           # BaseChannelAdapter with default implementations
    ├── telegram-channel.ts  # ✅ Production
    ├── twitter.ts         # ✅ Production
    ├── wechat.ts          # ✅ Production
    ├── linkedin.ts        # 🔜 Coming Soon
    ├── wordpress.ts       # 🔜 Coming Soon (needs credentials)
    ├── medium.ts          # 🔜 Coming Soon
    ├── xiaohongshu.ts     # 🔜 Coming Soon
    └── youtube.ts         # 🔜 Coming Soon
```

## 🔌 Adding a New Channel

1. Create `lib/channels/adapters/my-channel.ts` extending `BaseChannelAdapter`
2. Implement `publish()`, `validate()`, and `formatContent()`
3. Register in `lib/channels/registry.ts`
4. Add env vars to `.env.local.example`

## 📄 License

MIT
