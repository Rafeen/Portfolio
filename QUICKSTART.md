# Quick Start - 5 Minutes to Running Portfolio

## 1. Install Dependencies (1 min)
```bash
npm install
```

## 2. Set Environment Variables (1 min)

Create `.env.local`:
```env
OPENAI_API_KEY=sk-your-openai-key-here
DAILY_BUDGET_LIMIT=0.03
MONTHLY_BUDGET_LIMIT=1.00
RATE_LIMIT_PER_DAY=10
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Get OpenAI key: https://platform.openai.com/api-keys

## 3. Update Your Info (2 min)

Edit `data/resume.ts` - Replace with YOUR info:
- Name, title, email
- Work experience
- Skills
- Projects

## 4. Run Development Server (1 min)
```bash
npm run dev
```

Open: http://localhost:3000

## 5. Test AI Chat

Click chat button → Ask: "What are your skills?"

## Deploy to Vercel (Bonus)

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push

# Go to vercel.com → Import → Add environment variables → Deploy
```

Done! 🎉

For detailed setup: See `SETUP_GUIDE.md`
For full docs: See `README.md`
