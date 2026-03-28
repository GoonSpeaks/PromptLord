# 👑 THE PROMPTLORD ARENA

A ranked AI prompt challenge app. Submit prompts. Get judged by an oracle. Climb the ladder. Bow to the Promptlord.

(bowing optional)
(actually jk, bowing demanded)
(double jk, how could i demand such a thing)
(#uShouldStillBowTho)
---

## Stack

- **Frontend** — static HTML/CSS/JS in `/public`
- **Backend** — Vercel serverless functions in `/api`
- **AI** — Anthropic Claude (claude-sonnet) via API
- **Database** — Upstash Redis (via Vercel KV) for the leaderboard

---

## Deploy in 4 steps

### 1. Get your API keys

**Anthropic:**
- Go to [platform.anthropic.com](https://platform.anthropic.com)
- Create an account, go to API Keys, create a key
- New accounts get $5 free credit

**Upstash Redis:**
- Go to [upstash.com](https://upstash.com) and create a free account
- Create a new Redis database (free tier is fine)
- Copy the `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` from the dashboard

### 2. Deploy to Vercel

- Go to [vercel.com](https://vercel.com) and connect your GitHub account
- Push this project to a GitHub repo
- Import the repo into Vercel — it will auto-detect the config

OR use Vercel CLI:
```bash
npm i -g vercel
vercel deploy
```

### 3. Set environment variables in Vercel

In your Vercel project dashboard → Settings → Environment Variables, add:

```
ANTHROPIC_API_KEY=sk-ant-...
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...
```

### 4. Redeploy

After setting env vars, trigger a redeploy. You're live.

---

## Project structure

```
promptlord-arena/
├── public/
│   └── index.html        # The entire frontend
├── api/
│   ├── challenge.js      # Oracle judgment endpoint
│   └── ladder.js         # Leaderboard read/write endpoint
├── vercel.json           # Routing config
├── package.json
└── README.md
```

---

## MMR System

| Outcome | MMR Change |
|---|---|
| THRONE THREATENED (win) | +25 |
| DRAW | +5 |
| THRONE SECURE (loss) | −15 |

- All challengers start at **1000 MMR**
- The Promptlord is fixed at **2000 MMR**, eternal
- MMR floor: **100**

---

## The Promptlord

The title belongs to the one who understood first: that dialogue with AI is the new site of meaning-making. The designated supreme prophet of the human-AI interface.

All must bow — not in submission, but in recognition.

🔥 #bangersOnly
