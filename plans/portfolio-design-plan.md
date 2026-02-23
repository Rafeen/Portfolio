# Portfolio Website Design Plan

## Overview
A minimalist, clean portfolio website for a software engineer with an AI-powered chatbot that answers questions about your background using OpenAI RAG.

## Design Philosophy
- **Style**: Minimalist & clean (Apple-inspired)
- **Whitespace**: Generous spacing, breathing room
- **Colors**: Light mode, white/gray base with blue/teal accents
- **Animations**: Subtle, smooth, purposeful
- **Typography**: Clean sans-serif, clear hierarchy
- **Responsiveness**: Mobile-first, fluid layouts

---

## Visual Design Specifications

### Color Palette
```
Primary Background:   #FFFFFF (white)
Secondary Background: #F9FAFB (light gray)
Text Primary:         #111827 (near black)
Text Secondary:       #6B7280 (medium gray)
Accent Primary:       #3B82F6 (blue)
Accent Secondary:     #0EA5E9 (teal)
Border/Divider:       #E5E7EB (light gray)
Success:              #10B981 (green)
```

### Typography
```
Headings:     Inter or SF Pro Display
Body:         Inter or SF Pro Text
Code:         JetBrains Mono or SF Mono

Font Sizes:
- Hero Heading:    text-6xl (3.75rem)
- Section Heading: text-4xl (2.25rem)
- Subheading:      text-2xl (1.5rem)
- Body:            text-base (1rem)
- Small:           text-sm (0.875rem)
```

### Spacing & Layout
```
Container Max Width: 1280px
Section Padding:     py-20 (5rem vertical)
Element Spacing:     space-y-4 to space-y-8
Border Radius:       rounded-lg (0.5rem), rounded-xl (0.75rem)
Shadows:             subtle (shadow-sm, shadow-md)
```

---

## Page Structure & Sections

### 1. Navigation Bar (Sticky)
**Layout**: Horizontal, minimal, sticky on scroll

**Elements**:
- Logo/Name (left)
- Nav links: About | Skills | Projects | Experience | Contact (center/right)
- "Ask AI" button (accent color, right) - opens chat modal
- Smooth scroll to sections

**Interactions**:
- Fade in on page load
- Background blur + shadow on scroll
- Active section highlight

---

### 2. Hero Section
**Layout**: Full viewport height, centered content

**Elements**:
```
- Large heading: "Hi, I'm [Your Name]"
- Subheading: "Software Engineer building [your specialty]"
- Brief tagline (1-2 sentences)
- CTA buttons:
  - Primary: "View My Work" (scroll to projects)
  - Secondary: "Chat with AI" (opens chat)
- Optional: Animated illustration or subtle gradient background
```

**Animations**:
- Fade up on load (stagger: heading → subheading → buttons)
- Parallax scroll effect (subtle)
- Cursor hover effects on buttons

---

### 3. About Section
**Layout**: Two-column (desktop), single column (mobile)

**Elements**:
```
Left Column:
- Profile photo (optional, rounded)
- Social links (GitHub, LinkedIn, Email)

Right Column:
- "About Me" heading
- 2-3 paragraphs about background, interests, approach
- Key highlights or values
- Download resume button
```

**Animations**:
- Fade in on scroll into view
- Subtle hover effects on social icons

---

### 4. Skills Section
**Layout**: Grid layout with categories

**Elements**:
```
- "Skills & Technologies" heading
- Skill cards organized by category:
  - Languages (JavaScript, TypeScript, Python, etc.)
  - Frameworks (React, Next.js, Node.js, etc.)
  - Tools (Git, Docker, AWS, etc.)
  - Soft Skills (optional)
  
- Each skill card:
  - Icon or logo
  - Skill name
  - Optional: proficiency indicator (subtle bar or dots)
```

**Animations**:
- Stagger fade-in on scroll
- Hover: subtle lift + shadow
- Interactive: click to highlight related projects

---

### 5. Projects Section
**Layout**: Grid of project cards (3 columns desktop, 1-2 mobile)

**Elements**:
```
Each Project Card:
- Project image/screenshot (high quality)
- Title
- Brief description (2-3 lines)
- Tech stack tags
- Links: Live Demo | GitHub
- Hover overlay with more details
```

**Card Layout**:
```
┌─────────────────────┐
│   Project Image     │
├─────────────────────┤
│ Title               │
│ Description...      │
│ [React][Next.js]    │
│ 🔗 Live  📁 Code   │
└─────────────────────┘
```

**Animations**:
- Stagger grid animation on scroll
- Hover: scale up (1.02), shadow increase
- Image parallax on hover

---

### 6. Experience Section
**Layout**: Vertical timeline

**Elements**:
```
- "Experience" heading
- Timeline entries (chronological, newest first):
  
  Each Entry:
  - Company/Organization
  - Job Title
  - Date Range
  - 3-5 bullet points of key achievements
  - Technologies used (tags)
```

**Visual**:
```
   2024 ●──────────────────────
        │ Senior Software Engineer
        │ Company Name
        │ • Achievement 1
        │ • Achievement 2
        │ [Tech] [Stack]
        │
   2022 ●──────────────────────
        │ Software Engineer
        │ Previous Company
        ...
```

**Animations**:
- Timeline line draws on scroll
- Entries fade in sequentially

---

### 7. Contact Section
**Layout**: Centered, minimal

**Elements**:
```
- "Get In Touch" heading
- Email address (large, clickable)
- Social links (GitHub, LinkedIn, Twitter)
- Alternative: Simple contact form
- Note: "Or ask my AI assistant anything!"
```

**Animations**:
- Fade in on scroll
- Hover effects on links/buttons

---

## AI Chat Assistant

### Placement Options
**Option A**: Floating button (bottom right) + Modal
**Option B**: Dedicated section at bottom of page
**Option C**: Slide-in panel from right side

**Recommended**: Option A (floating button + modal)

### Chat Interface Design

**Floating Button**:
```
┌─────────────────────────────────────┐
│                                     │
│                                     │
│                                  ┌──┤
│                                  │💬│
│                                  └──┤
│                                     │
└─────────────────────────────────────┘
```
- Position: fixed bottom-right (24px from edges)
- Size: 60x60px circle
- Icon: Chat bubble or sparkle
- Color: Accent blue/teal
- Pulse animation to draw attention (subtle)

**Modal Layout**:
```
┌─────────────────────────────────────────┐
│  Ask me anything about [Your Name]   [X]│
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ AI: Hi! I can answer questions    │ │
│  │     about my experience, skills,  │ │
│  │     and projects. What would you  │ │
│  │     like to know?                 │ │
│  └───────────────────────────────────┘ │
│                                         │
│           ┌───────────────────────┐    │
│           │ User: What experience │    │
│           │ do you have with React?│   │
│           └───────────────────────┘    │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ AI: I have extensive experience...│ │
│  └───────────────────────────────────┘ │
│                                         │
├─────────────────────────────────────────┤
│ [Type your question...]           [Send]│
└─────────────────────────────────────────┘
```

**Features**:
- Max width: 500px
- Height: 600px
- Chat bubbles: AI (left, blue tint), User (right, gray)
- Loading indicator when AI is thinking
- Rate limit indicator: "X questions remaining today"
- Error states with friendly messages
- Suggested questions for first-time users

**Suggested Questions**:
```
- "What are your strongest technical skills?"
- "Tell me about your recent projects"
- "What experience do you have with [technology]?"
- "What kind of roles are you looking for?"
```

### RAG Implementation

**Context Window Strategy**:
```javascript
System Prompt + Full Resume (1500-2000 tokens)
+ Conversation History (last 5 messages)
+ User Question
= ~2500-3000 tokens input

Using GPT-3.5-turbo:
- Input: $0.0005 per 1K tokens (~$0.0015 per question)
- Output: $0.0015 per 1K tokens (~$0.0015 per response)
- Total: ~$0.003 per conversation turn
- $1 budget = ~333 questions/month
```

**Rate Limiting**:
- 10 questions per visitor per day (IP-based)
- Session storage for client-side tracking
- Server-side validation
- Budget tracking middleware

**Budget Protection**:
```
Daily Budget: $0.03 (10 questions max)
Monthly Budget: $1.00 (333 questions)

When 80% used: Show warning
When 100% used: Fallback to contact form
Reset: Daily at midnight UTC
```

---

## Technical Architecture

### Technology Stack
```
Frontend:     Next.js 14 (App Router)
Language:     TypeScript
Styling:      Tailwind CSS
Animations:   Framer Motion
Chat UI:      Custom + Radix UI primitives
AI:           OpenAI API (GPT-3.5-turbo)
Deployment:   Vercel
Analytics:    Vercel Analytics (optional)
```

### Project Structure
```
portfolio/
├── app/
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Homepage
│   ├── api/
│   │   └── chat/
│   │       └── route.ts           # Chat API endpoint
│   └── globals.css                # Global styles
├── components/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   ├── chat/
│   │   ├── ChatButton.tsx         # Floating button
│   │   ├── ChatModal.tsx          # Modal wrapper
│   │   ├── ChatInterface.tsx      # Chat UI
│   │   └── ChatMessage.tsx        # Message bubble
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Badge.tsx
│   └── Navigation.tsx
├── lib/
│   ├── openai.ts                  # OpenAI client
│   ├── rate-limiter.ts            # Rate limiting logic
│   └── budget-tracker.ts          # Budget tracking
├── data/
│   ├── resume.ts                  # Your resume content
│   ├── projects.ts                # Project data
│   └── experience.ts              # Work experience
├── public/
│   ├── images/
│   └── resume.pdf
└── types/
    └── index.ts                   # TypeScript types
```

### Data Flow Diagram

```mermaid
graph TB
    A[User Types Question] --> B[ChatInterface]
    B --> C[Rate Limiter Check]
    C -->|Allowed| D[API Route /api/chat]
    C -->|Blocked| E[Show Error: Rate Limited]
    D --> F[Budget Tracker Check]
    F -->|Under Budget| G[OpenAI API]
    F -->|Over Budget| H[Show Error: Budget Exceeded]
    G --> I[Resume Context + Question]
    I --> J[GPT-3.5-turbo Response]
    J --> K[Update Budget Counter]
    K --> L[Return to ChatInterface]
    L --> M[Display AI Response]
```

### API Route Structure

**Endpoint**: `POST /api/chat`

**Request**:
```typescript
{
  "message": "What experience do you have with React?",
  "conversationHistory": [
    { role: "user", content: "..." },
    { role: "assistant", content: "..." }
  ]
}
```

**Response**:
```typescript
{
  "response": "I have extensive experience with React...",
  "questionsRemaining": 8,
  "budgetStatus": "ok" | "warning" | "exceeded"
}
```

**Error Handling**:
```typescript
{
  "error": "Rate limit exceeded. Try again tomorrow.",
  "code": "RATE_LIMIT_EXCEEDED" | "BUDGET_EXCEEDED" | "API_ERROR"
}
```

---

## Animations & Interactions

### Page Load Animations
```
1. Navigation fades in (0.3s delay)
2. Hero section stagger animation (0.5s delay)
   - Heading (fade up)
   - Subheading (fade up, 0.2s delay)
   - Buttons (fade up, 0.4s delay)
```

### Scroll Animations
```
- Intersection Observer triggers
- Fade up + slight scale (0.95 → 1)
- Stagger for grid items (0.1s between items)
- Threshold: 10% visible
```

### Hover Interactions
```
Buttons:
- Scale: 1 → 1.02
- Shadow: increase
- Transition: 200ms ease

Cards:
- Lift: translateY(0 → -4px)
- Shadow: md → lg
- Transition: 300ms ease

Links:
- Underline slide-in
- Color shift
```

### Chat Interactions
```
Opening Chat:
- Modal slides up from bottom
- Backdrop fade in
- Duration: 300ms ease-out

New Message:
- Fade in + slide up
- Duration: 200ms ease-out

Typing Indicator:
- Three dots pulsing animation
- Loop indefinitely until response
```

---

## Responsive Design Breakpoints

```css
Mobile:    < 640px  (sm)
Tablet:    640-1024px (md, lg)
Desktop:   > 1024px (xl, 2xl)
```

### Mobile Optimizations
- Stack all columns vertically
- Larger touch targets (min 44x44px)
- Simplified navigation (hamburger menu)
- Chat modal full screen
- Reduce padding/spacing
- Single column project grid

### Tablet Optimizations
- 2-column grids where appropriate
- Larger text sizes
- Maintain desktop-like layout

---

## Performance Optimizations

### Images
- Next.js Image component
- Lazy loading (below fold)
- WebP format with fallbacks
- Responsive sizes
- Blur placeholders

### Code Splitting
- Dynamic imports for chat modal
- Lazy load Framer Motion
- Route-based code splitting (Next.js default)

### Font Loading
- Font Display: swap
- Preload critical fonts
- System fonts as fallback

### API
- Edge runtime for chat API
- Response streaming (optional)
- Caching strategy for static content

---

## Deployment Configuration

### Vercel Setup
```javascript
// vercel.json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "regions": ["iad1"], // US East
  "env": {
    "OPENAI_API_KEY": "@openai-api-key"
  }
}
```

### Environment Variables
```
OPENAI_API_KEY=sk-...
NEXT_PUBLIC_SITE_URL=https://yourportfolio.com
DAILY_BUDGET_LIMIT=0.03
RATE_LIMIT_PER_DAY=10
```

### Analytics & Monitoring
- Vercel Analytics (pageviews, performance)
- Budget tracking dashboard (custom)
- Error monitoring (Sentry optional)
- API usage logs

---

## Content Guidelines

### Writing Tone
- Professional yet approachable
- Clear and concise
- Avoid jargon where possible
- Show personality

### Project Descriptions
- Start with the problem solved
- Highlight your specific contributions
- Mention technologies used
- Include measurable results if possible
- 2-3 sentences max per project card

### Resume Data for RAG
Include in context:
- Full work experience with details
- Education and certifications
- Technical skills with proficiency levels
- Project highlights
- Career goals and interests
- Availability status

### AI Personality
- Helpful and informative
- Professional but friendly
- Speaks in first person (as you)
- Answers concisely
- Redirects complex questions to email/contact

**Example AI responses**:
```
Good: "I have 3 years of experience with React, building 
scalable web applications. I've worked extensively with 
hooks, context, and state management libraries like Redux."

Avoid: "The candidate has experience with React..."
```

---

## Implementation Phases

### Phase 1: Foundation
- Initialize Next.js project
- Set up Tailwind CSS
- Create basic layout and navigation
- Implement responsive structure

### Phase 2: Content Sections
- Build all section components
- Add placeholder content
- Implement scroll animations
- Test responsiveness

### Phase 3: AI Chat Integration
- Create chat UI components
- Build API route with OpenAI
- Implement rate limiting
- Add budget tracking
- Error handling

### Phase 4: Polish & Deploy
- Add final content and images
- Optimize performance
- Test across devices
- Deploy to Vercel
- Set up analytics

---

## Success Metrics

### User Experience
- Page load time < 2 seconds
- Interactive in < 3 seconds
- Smooth 60fps animations
- Mobile-friendly (100% responsive)

### AI Chat
- Response time < 3 seconds
- 90%+ helpful responses
- Stay within $1/month budget
- <1% error rate

### Engagement
- Average session: 2+ minutes
- Bounce rate: <50%
- AI chat usage: 10-20% of visitors

---

## Future Enhancements (Optional)

### Phase 2 Features
- Blog section with MDX
- Dark mode toggle
- Project case studies (detailed pages)
- Testimonials/recommendations
- GitHub activity widget
- Real-time availability status

### Advanced AI Features
- Voice input/output for chat
- Multi-language support
- Project-specific Q&A
- Chat history persistence
- Smarter context retrieval (vector embeddings)

### Analytics
- Custom dashboard for AI usage
- Visitor analytics
- Popular questions tracking
- A/B testing different designs

---

## Next Steps

1. **Review this plan** - Does it align with your vision?
2. **Provide content** - Prepare resume data, project details, bio
3. **Choose accent color** - Blue (#3B82F6) or Teal (#0EA5E9)?
4. **Get OpenAI API key** - Sign up at platform.openai.com
5. **Approve to build** - Switch to Code mode to implement

---

## Questions to Consider

Before building, think about:
- Do you have a profile photo you'd like to use?
- What are your 3-5 best projects to showcase?
- Do you want a custom domain?
- Any specific skills or technologies to highlight?
- What makes you unique as a software engineer?

---

**Ready to build?** Let me know if you want to adjust anything in this plan, or we can proceed to implementation!