# OctaClaw Landing Page

A cinematic, dark-mode enterprise SaaS landing page built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎨 Dark mode with teal (#00FFD8) and red (#FF2D2D) accents
- 🔒 Supabase waitlist integration
- ⚡ Optimized for Lighthouse 95+ score
- 📱 Fully responsive design
- 🎭 Frosted glass UI with noise texture overlay
- 🚀 Minimal JavaScript, maximum performance

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase

Create a Supabase project and add a `waitlist` table:

```sql
CREATE TABLE waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_waitlist_email ON waitlist(email);
CREATE INDEX idx_waitlist_created_at ON waitlist(created_at DESC);
```

### 3. Configure Environment Variables

Copy `.env.local.example` to `.env.local` and add your Supabase credentials:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

### 5. Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Project Structure

```
octaclaw-landing/
├── app/
│   ├── api/waitlist/route.ts    # Waitlist API endpoint
│   ├── layout.tsx                # Root layout with fonts
│   ├── page.tsx                  # Main landing page
│   └── globals.css               # Global styles
├── components/
│   ├── Navbar.tsx                # Fixed navigation
│   ├── HeroSection.tsx           # Hero with headline
│   ├── EmailForm.tsx             # Email capture form
│   ├── TrustBar.tsx              # Trust badges
│   ├── FeatureCards.tsx          # Feature grid
│   ├── TechCredibilityBlock.tsx  # Terminal section
│   ├── FinalCTA.tsx              # Final CTA
│   ├── Footer.tsx                # Footer
│   └── OctopusIcon.tsx           # Logo SVG
├── lib/
│   ├── supabase.ts               # Supabase client
│   └── validation.ts             # Email validation
└── types/
    ├── waitlist.ts               # Waitlist types
    └── api.ts                    # API response types
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Fonts**: Space Grotesk, JetBrains Mono
- **Icons**: Material Symbols
- **Deployment**: Vercel

## Performance

Target metrics:
- Lighthouse Performance: 95+
- First Contentful Paint: < 1.0s
- Largest Contentful Paint: < 2.0s
- Cumulative Layout Shift: < 0.1

## License

© 2024 OCTACLAW INDUSTRIES. ALL RIGHTS RESERVED.
