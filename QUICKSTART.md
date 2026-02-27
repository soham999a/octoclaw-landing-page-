# Quick Start Guide

Get the OctaClaw landing page running in under 5 minutes.

## Step 1: Install Dependencies (30 seconds)

```bash
cd octaclaw-landing
npm install
```

## Step 2: Set Up Supabase (2 minutes)

### Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Name it "octaclaw-waitlist"
4. Choose a region and database password
5. Wait for project to be created (~2 minutes)

### Create Waitlist Table

1. Go to SQL Editor in Supabase dashboard
2. Copy and paste the contents of `supabase-setup.sql`
3. Click "Run"

### Get API Credentials

1. Go to Settings → API
2. Copy "Project URL" and "anon public" key

## Step 3: Configure Environment (30 seconds)

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and paste your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 4: Run Development Server (10 seconds)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Step 5: Test It! (1 minute)

1. Enter an email in the hero form
2. Click "Join Private Beta"
3. You should see "✓ You're on the list!"
4. Check Supabase dashboard → Table Editor → waitlist
5. Your email should be there!

## That's It! 🎉

Your landing page is now running locally.

## Next Steps

- Customize colors in `tailwind.config.ts`
- Edit copy in components
- Deploy to Vercel (see `DEPLOYMENT.md`)
- Add your own domain

## Troubleshooting

**Form not working?**
- Check `.env.local` has correct Supabase credentials
- Check browser console for errors
- Verify Supabase table was created

**Styling looks off?**
- Make sure you ran `npm install`
- Clear browser cache
- Check `globals.css` is loaded

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
```

## Need Help?

Check the full `README.md` and `DEPLOYMENT.md` for detailed instructions.
