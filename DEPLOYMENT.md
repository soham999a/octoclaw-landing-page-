# Deployment Guide

## Quick Deploy to Vercel

### 1. Prepare Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Go to SQL Editor and run the contents of `supabase-setup.sql`
3. Go to Settings → API to get your credentials:
   - Project URL (NEXT_PUBLIC_SUPABASE_URL)
   - Anon/Public key (NEXT_PUBLIC_SUPABASE_ANON_KEY)

### 2. Deploy to Vercel

#### Option A: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd octaclaw-landing
vercel

# Add environment variables when prompted
# Or add them in the Vercel dashboard
```

#### Option B: Using Vercel Dashboard

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

### 3. Verify Deployment

1. Visit your deployed URL
2. Test the email form in the hero section
3. Check Supabase dashboard to verify email was saved
4. Run Lighthouse audit (should be 95+)

## Environment Variables

Required for production:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Performance Checklist

- [ ] Lighthouse Performance score ≥ 95
- [ ] Lighthouse Accessibility score ≥ 95
- [ ] Lighthouse Best Practices score ≥ 95
- [ ] Lighthouse SEO score ≥ 95
- [ ] First Contentful Paint < 1.0s
- [ ] Largest Contentful Paint < 2.0s
- [ ] Cumulative Layout Shift < 0.1

## Post-Deployment

### Monitor Waitlist

Access your waitlist data in Supabase:

```sql
SELECT * FROM waitlist ORDER BY created_at DESC;
```

### Export Waitlist

```sql
COPY (SELECT email, created_at FROM waitlist ORDER BY created_at DESC) 
TO '/tmp/waitlist.csv' WITH CSV HEADER;
```

### Analytics (Optional)

Add Google Analytics or Plausible:

1. Add tracking script to `app/layout.tsx`
2. Track form submissions in `EmailForm.tsx`

## Troubleshooting

### Email form not working

1. Check browser console for errors
2. Verify Supabase credentials in `.env.local`
3. Check Supabase logs in dashboard
4. Verify RLS policies are set correctly

### Fonts not loading

1. Check Google Fonts CDN is accessible
2. Verify font variables in `tailwind.config.ts`
3. Check `layout.tsx` font imports

### Styling issues

1. Run `npm run build` to check for Tailwind errors
2. Verify `globals.css` is imported in `layout.tsx`
3. Check browser DevTools for CSS conflicts

## Custom Domain

1. Go to Vercel dashboard → Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for SSL certificate to provision (automatic)

## Security

- ✅ HTTPS enforced by Vercel
- ✅ Row Level Security enabled on Supabase
- ✅ Email validation on client and server
- ✅ Rate limiting (add Vercel Edge Config for production)
- ✅ No sensitive data in client code

## Support

For issues, check:
- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Vercel Documentation](https://vercel.com/docs)
