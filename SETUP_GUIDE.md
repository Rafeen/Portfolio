# Portfolio Setup Guide

Quick guide to get your portfolio up and running.

## Step 1: Get OpenAI API Key

1. Go to [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. Add $5-10 credits to your account

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Configure Environment

Create `.env.local` file:

```env
OPENAI_API_KEY=sk-your-key-here
DAILY_BUDGET_LIMIT=0.03
MONTHLY_BUDGET_LIMIT=1.00
RATE_LIMIT_PER_DAY=10
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Step 4: Update Your Information

### A. Resume Data (`data/resume.ts`)

Replace placeholder data with yours:

```typescript
export const resumeData: ResumeData = {
  name: "John Doe",                    // ← Your name
  title: "Senior Software Engineer",   // ← Your title
  bio: "Your bio here...",             // ← Your bio
  email: "john@example.com",           // ← Your email
  location: "San Francisco, CA",       // ← Your location
  
  experience: [
    {
      id: "1",
      company: "Your Company",         // ← Add your companies
      position: "Your Position",       // ← Your positions
      // ... fill in details
    }
  ],
  
  skills: [
    { name: "JavaScript", category: "languages" },  // ← Your skills
    // ... add more
  ],
  
  projects: [
    {
      id: "1",
      title: "Your Project",          // ← Your projects
      description: "...",
      // ... fill in details
    }
  ]
};
```

### B. Social Links (`data/social-links.ts`)

```typescript
export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/yourusername",  // ← Your GitHub
    icon: "github"
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/yourusername",  // ← Your LinkedIn
    icon: "linkedin"
  },
  // ... add more
];
```

### C. Site Metadata (`app/layout.tsx`)

```typescript
export const metadata: Metadata = {
  title: "John Doe | Software Engineer",  // ← Your name
  description: "Your description...",      // ← Your description
  authors: [{ name: "Your Name" }],       // ← Your name
};
```

## Step 5: Test Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Test the AI Chat:

1. Click the chat button (bottom right)
2. Ask: "What are your strongest skills?"
3. Verify it responds with your information

## Step 6: Deploy to Vercel

### Option A: GitHub (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Add environment variables
   - Deploy!

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

## Step 7: Add Environment Variables to Vercel

In Vercel dashboard → Settings → Environment Variables:

```
OPENAI_API_KEY=sk-your-key-here
DAILY_BUDGET_LIMIT=0.03
MONTHLY_BUDGET_LIMIT=1.00
RATE_LIMIT_PER_DAY=10
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

## Step 8: Custom Domain (Optional)

1. Buy domain from Namecheap, GoDaddy, etc.
2. In Vercel: Settings → Domains → Add domain
3. Follow DNS configuration instructions
4. Update `NEXT_PUBLIC_SITE_URL` to your domain

## Common Issues

### Issue: Chat returns errors

**Solution**: 
- Verify OpenAI API key is correct
- Check you have credits in OpenAI account
- Look at browser console for error details

### Issue: TypeScript errors

**Solution**:
```bash
npm run type-check
```

### Issue: Build fails

**Solution**:
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Issue: Rate limit too restrictive

**Solution**: Edit `.env.local`:
```env
RATE_LIMIT_PER_DAY=20  # Increase from 10 to 20
```

## Monitoring Costs

### Check OpenAI Usage

1. Go to [platform.openai.com/usage](https://platform.openai.com/usage)
2. Monitor daily/monthly usage
3. Set up billing alerts

### Expected Costs

- GPT-3.5-turbo: ~$0.003 per chat interaction
- 10 visitors/day × 5 questions = 50 questions
- 50 × $0.003 = $0.15/day = ~$4.50/month

To stay under $1/month:
- Limit to ~333 questions/month
- ~11 questions/day average
- Current rate limit: 10/day/visitor ✅

## Next Steps

1. ✅ Add your profile photo
2. ✅ Add project screenshots
3. ✅ Customize colors if desired
4. ✅ Test on mobile devices
5. ✅ Share with friends for feedback
6. ✅ Add Google Analytics (optional)
7. ✅ Submit to job applications!

## Need Help?

- Read full README.md
- Check design plan in plans/portfolio-design-plan.md
- Review code comments
- Test thoroughly before deploying

---

**Estimated setup time**: 30-60 minutes

Good luck with your portfolio! 🚀
