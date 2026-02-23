# Software Engineer Portfolio

A modern, minimalist portfolio website with an AI-powered chatbot that answers questions about your background using OpenAI's GPT-3.5-turbo.

## Features

✨ **Minimalist Design** - Clean, Apple-inspired design with lots of whitespace
🤖 **AI Chat Assistant** - RAG-powered chatbot using OpenAI API
🎨 **Smooth Animations** - Framer Motion for elegant transitions
⚡ **Performance Optimized** - Next.js 14 with App Router
🎯 **Rate Limiting** - 10 questions per visitor per day
💰 **Budget Tracking** - Stay within $1/month OpenAI budget
📱 **Fully Responsive** - Mobile-first design
🔒 **Type Safe** - Full TypeScript implementation

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI**: OpenAI GPT-3.5-turbo
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone or download this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   OPENAI_API_KEY=sk-your-api-key-here
   DAILY_BUDGET_LIMIT=0.03
   MONTHLY_BUDGET_LIMIT=1.00
   RATE_LIMIT_PER_DAY=10
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

4. **Update your information**
   
   Edit the following files with your actual data:
   - `data/resume.ts` - Your experience, skills, projects
   - `data/social-links.ts` - Your social media profiles
   - `app/layout.tsx` - Site metadata

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000)**

## Project Structure

```
portfolio/
├── app/
│   ├── api/chat/          # AI chat API endpoint
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main portfolio page
│   └── globals.css        # Global styles
├── components/
│   ├── sections/          # Portfolio sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   ├── chat/              # Chat components
│   │   ├── ChatButton.tsx
│   │   ├── ChatModal.tsx
│   │   ├── ChatInterface.tsx
│   │   └── ChatMessage.tsx
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Section.tsx
│   └── Navigation.tsx     # Main navigation
├── data/
│   ├── resume.ts          # Your resume data
│   └── social-links.ts    # Social media links
├── lib/
│   ├── openai.ts          # OpenAI client
│   ├── rate-limiter.ts    # Rate limiting logic
│   ├── budget-tracker.ts  # Budget tracking
│   ├── constants.ts       # App constants
│   └── utils.ts           # Utility functions
├── types/
│   └── index.ts           # TypeScript types
└── plans/
    └── portfolio-design-plan.md  # Design specification
```

## Customization

### 1. Update Your Information

**Resume Data** (`data/resume.ts`):
```typescript
export const resumeData: ResumeData = {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio...",
  email: "your.email@example.com",
  // ... add your experience, skills, projects
};
```

**Social Links** (`data/social-links.ts`):
```typescript
export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/yourusername", icon: "github" },
  // ... add your links
];
```

### 2. Customize Colors

Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  primary: { /* your primary color */ },
  accent: { /* your accent color */ },
}
```

### 3. Adjust Rate Limits

Modify `.env.local`:
```env
RATE_LIMIT_PER_DAY=10        # Questions per visitor per day
DAILY_BUDGET_LIMIT=0.03      # Daily spending limit ($)
MONTHLY_BUDGET_LIMIT=1.00    # Monthly spending limit ($)
```

## AI Chat Configuration

### How It Works

1. **User asks a question** → API route receives request
2. **Rate limiting** → Checks if user hasn't exceeded daily limit
3. **Budget tracking** → Verifies daily budget not exceeded
4. **Context preparation** → Loads your resume data
5. **OpenAI API call** → Sends context + question to GPT-3.5-turbo
6. **Response** → Returns answer in first person

### Cost Estimation

With GPT-3.5-turbo:
- ~$0.003 per conversation turn
- $1/month = ~333 questions
- 10 questions/day/visitor = sustainable usage

### Customizing AI Behavior

Edit the system prompt in `app/api/chat/route.ts`:
```typescript
const systemMessage = {
  role: "system",
  content: `Your custom instructions here...`,
};
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Push code to GitHub**

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository

3. **Add environment variables**
   - In Vercel project settings
   - Add all variables from `.env.local`

4. **Deploy**
   - Automatic deployments on git push

### Custom Domain

1. Go to Vercel project settings
2. Add your custom domain
3. Update DNS records as instructed
4. Update `NEXT_PUBLIC_SITE_URL` environment variable

## Performance Optimization

- ✅ Image optimization with Next.js Image
- ✅ Code splitting and lazy loading
- ✅ Font optimization with next/font
- ✅ Static generation where possible
- ✅ Edge runtime for API routes

## SEO

Update metadata in `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: "Your Name | Software Engineer",
  description: "Your description...",
  // ... add more metadata
};
```

## Troubleshooting

### Chat not working

1. Check OpenAI API key is set correctly
2. Verify API key has credits
3. Check browser console for errors
4. Check rate limit not exceeded

### TypeScript errors

```bash
npm run type-check
```

### Build errors

```bash
rm -rf .next
npm run build
```

## Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler
```

## Design Principles

Following SOLID and DRY principles:
- **Single Responsibility**: Each component has one clear purpose
- **Separation of Concerns**: Logic separated from UI
- **DRY**: Reusable components and utilities
- **Type Safety**: Full TypeScript coverage
- **Error Handling**: Graceful degradation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use for your own portfolio!

## Support

For issues or questions:
- Check the design plan in `plans/portfolio-design-plan.md`
- Review component documentation in code comments
- Open an issue on GitHub

---

Built with ❤️ using Next.js, TypeScript, and OpenAI
