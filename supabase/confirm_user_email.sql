-- ============================================================================
-- Disable Email Confirmation for Development
-- MathLessons - Allow login without email confirmation
-- ============================================================================

-- This script is for DEVELOPMENT only!
-- In production, you should require email confirmation.

-- Update auth configuration
-- Note: This requires service_role access and might need to be done via Supabase Dashboard

-- Option 1: Go to Supabase Dashboard
-- https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs/auth/providers
-- Under "Email Auth" → Disable "Confirm email"

-- Option 2: Manually confirm the user's email
-- Replace 'ahn@itera.dk' with your email if different
UPDATE auth.users
SET email_confirmed_at = NOW(),
    confirmed_at = NOW()
WHERE email = 'ahn@itera.dk'
  AND email_confirmed_at IS NULL;

-- Verify the update
SELECT 
  id,
  email,
  email_confirmed_at IS NOT NULL as email_confirmed,
  created_at,
  last_sign_in_at
FROM auth.users
WHERE email = 'ahn@itera.dk';
