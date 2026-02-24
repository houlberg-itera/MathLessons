-- ============================================================================
-- Reset Password for User
-- MathLessons - Development Only
-- ============================================================================

-- This will allow you to set a new password via the Supabase Auth API
-- You'll need to use the Supabase Dashboard for this

-- OPTION 1: Send password reset email
-- Go to: https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs/auth/users
-- Find user: ahn@itera.dk
-- Click the three dots (...) menu
-- Select "Send password recovery"

-- OPTION 2: Manually set a password (requires service role in code)
-- This needs to be done via API, see below

-- OPTION 3: Delete and recreate user (DEVELOPMENT ONLY!)
-- ⚠️ WARNING: This will delete the user and all related data
-- DELETE FROM auth.users WHERE email = 'ahn@itera.dk';
-- Then sign up again with a new password

-- Check user status
SELECT 
  id,
  email,
  email_confirmed_at IS NOT NULL as confirmed,
  created_at,
  last_sign_in_at,
  banned_until
FROM auth.users
WHERE email = 'ahn@itera.dk';
