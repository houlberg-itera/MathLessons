# 🚀 Supabase Setup Guide for MathLessons

This guide will help you complete the initial Supabase setup for the MathLessons project.

**Project Information:**
- **Project ID:** `vvrcgroxipwgpoghkdrs`
- **Project URL:** `https://vvrcgroxipwgpoghkdrs.supabase.co`
- **Dashboard:** [https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs](https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs)

---

## ✅ What Has Been Completed

The following files have been created and configured:

1. **`.env.local`** - Local environment variables with placeholder values
2. **`.env.example`** - Example environment file (updated with Supabase config)
3. **`src/lib/supabase.ts`** - Supabase client configuration
4. **`src/app/api/test-supabase/route.ts`** - Connection test API endpoint

---

## 📋 Step-by-Step Setup Instructions

### Step 1: Find Your Supabase API Keys

1. **Open your Supabase Dashboard:**
   - Navigate to: [https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs](https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs)

2. **Go to Settings > API:**
   - Click on **"Settings"** in the left sidebar
   - Select **"API"** from the settings menu

3. **Copy your credentials:**
   
   You should see:
   
   **Project URL:**
   ```
   https://vvrcgroxipwgpoghkdrs.supabase.co
   ```
   *(This is already in your .env.local file)*
   
   **API Keys:**
   - **`anon` (public)** - Safe to use in client-side code
   - **`service_role`** - ⚠️ Keep secret! Never expose in client code
   
   Copy both keys.

---

### Step 2: Update Your `.env.local` File

1. **Open `.env.local`** in your code editor

2. **Replace the placeholder values:**

   Find these lines:
   ```env
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here
   ```

   Replace with your actual keys from Step 1:
   ```env
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

3. **(Optional) Update Database Password:**

   If you plan to use direct database connections:
   ```env
   DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.vvrcgroxipwgpoghkdrs.supabase.co:5432/postgres
   ```

   Find your database password in:
   - Dashboard > Settings > Database > Database Password
   - (You may need to reset it if you don't have it saved)

4. **Save the file**

---

### Step 3: Generate NextAuth Secret (Optional - for future use)

Generate a secure random string for NextAuth:

```powershell
# In PowerShell:
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | ForEach-Object {[char]$_})
```

Or use an online generator: [https://generate-secret.vercel.app/32](https://generate-secret.vercel.app/32)

Update in `.env.local`:
```env
NEXTAUTH_SECRET=your_generated_secret_here
```

---

### Step 4: Test Your Supabase Connection

1. **Start the development server:**
   ```powershell
   npm run dev
   ```

2. **Open the test endpoint:**
   
   Navigate to: [http://localhost:3000/api/test-supabase](http://localhost:3000/api/test-supabase)

3. **Expected responses:**

   **✅ Success (before database setup):**
   ```json
   {
     "success": true,
     "message": "✅ Supabase connection successful!",
     "note": "Database tables not yet created. This is expected for initial setup.",
     "nextSteps": "Run database migrations to create tables (Issue #2)",
     "connection": {
       "url": "https://vvrcgroxipwgpoghkdrs.supabase.co",
       "configured": true
     }
   }
   ```

   **❌ Error (check your keys):**
   ```json
   {
     "success": false,
     "error": "Invalid API key",
     "hint": "Check your .env.local file..."
   }
   ```

---

### Step 5: Verify Environment Variables Are Not Committed

Ensure `.env.local` is in `.gitignore`:

```powershell
git status
```

You should **NOT** see `.env.local` in the list of changes.

If you do see it:
```powershell
# Check .gitignore includes .env.local
Get-Content .gitignore | Select-String "\.env\.local"
```

---

## 📁 File Structure Created

```
MathLessons/
├── .env.local                          # ✅ Your local environment variables
├── .env.example                        # ✅ Template with placeholders
├── src/
│   ├── lib/
│   │   └── supabase.ts                # ✅ Supabase client configuration
│   └── app/
│       └── api/
│           └── test-supabase/
│               └── route.ts           # ✅ Connection test endpoint
```

---

## 🎯 Next Steps

### Immediate Actions:
1. ✅ Complete Steps 1-5 above
2. ✅ Verify connection works
3. ✅ Commit your changes (but NOT .env.local!)

### Future Work (Issue #2 - Database Schema):
The next phase involves creating the database schema:

1. **Database Tables:**
   - `profiles` - User profiles (linked to Supabase Auth)
   - `lessons` - Math lesson content
   - `exercises` - Exercise questions and answers
   - `user_progress` - Track user learning progress
   - `exercise_attempts` - Record exercise attempts
   - `achievements` - Achievement definitions
   - `user_achievements` - Unlocked achievements

2. **Row Level Security (RLS):**
   - Policies to protect user data
   - Public read access for lessons
   - User-specific access for progress data

3. **Database Functions:**
   - Calculate user points
   - Track streaks
   - Update progress

4. **Type Generation:**
   - Generate TypeScript types from database schema
   - Type-safe database queries

---

## 🔧 Using Supabase in Your Code

### Client Components (Browser):
```tsx
'use client'
import { supabase } from '@/lib/supabase'

export default function ClientComponent() {
  const fetchLessons = async () => {
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('grade_level', 1)
    
    if (error) console.error(error)
    return data
  }
  
  // ... rest of component
}
```

### Server Components:
```tsx
import { createServerSupabaseClient } from '@/lib/supabase'

export default async function ServerComponent() {
  const supabase = createServerSupabaseClient()
  
  const { data: lessons } = await supabase
    .from('lessons')
    .select('*')
    .eq('grade_level', 1)
  
  return <div>{/* render lessons */}</div>
}
```

### API Routes (Admin Operations):
```tsx
import { createAdminSupabaseClient } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const adminClient = createAdminSupabaseClient()
  
  // This bypasses RLS - use carefully!
  const { data, error } = await adminClient
    .from('users')
    .update({ role: 'admin' })
  
  return NextResponse.json({ data, error })
}
```

---

## 🆘 Troubleshooting

### Error: "Missing Supabase environment variables"
- Check that `.env.local` exists
- Verify variable names match exactly (case-sensitive)
- Restart the dev server after updating `.env.local`

### Error: "Invalid API key"
- Double-check you copied the correct keys from Supabase Dashboard
- Ensure there are no extra spaces or quotes
- Verify you're using the `anon` key, not `service_role` for client-side

### Connection test returns 404
- Ensure dev server is running (`npm run dev`)
- Check the URL: `http://localhost:3000/api/test-supabase`
- Verify the api route file was created correctly

### Changes to .env.local not taking effect
- Restart the development server (Ctrl+C, then `npm run dev`)
- Clear Next.js cache: `rm -rf .next` (or `Remove-Item -Recurse -Force .next` in PowerShell)

---

## 📚 Additional Resources

- [Supabase Next.js Guide](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)
- [Supabase JavaScript Client Docs](https://supabase.com/docs/reference/javascript/introduction)
- [Next.js Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)

---

## ✅ Checklist

- [ ] Found Supabase API keys in dashboard
- [ ] Updated `.env.local` with actual keys
- [ ] Generated NEXTAUTH_SECRET
- [ ] Started dev server (`npm run dev`)
- [ ] Tested connection at `/api/test-supabase`
- [ ] Verified `.env.local` is not in git
- [ ] Ready to move to Issue #2 (Database Schema)

---

**Need Help?** Check the [troubleshooting section](#-troubleshooting) above or review the Supabase dashboard for additional guidance.
