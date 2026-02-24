# Student Authentication - Implementation Plan

**Phase-by-phase guide for implementing the new student authentication system**

**Designer:** UI/UX Design Subagent  
**Date:** February 23, 2026  
**Estimated Time:** 16-24 hours (2-3 days)

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Phase 1: Foundation (4-6 hours)](#phase-1-foundation-4-6-hours)
3. [Phase 2: Signup Flow (6-8 hours)](#phase-2-signup-flow-6-8-hours)
4. [Phase 3: Login Flow (3-4 hours)](#phase-3-login-flow-3-4-hours)
5. [Phase 4: Navigation & Integration (3-4 hours)](#phase-4-navigation--integration-3-4-hours)
6. [Phase 5: Testing & Polish (2-3 hours)](#phase-5-testing--polish-2-3-hours)
7. [Migration Guide](#migration-guide)
8. [Rollout Strategy](#rollout-strategy)

---

## Overview

### What We're Building
Direct student authentication replacing the parent/child account system.

### Key Changes
- ❌ Remove: Parent accounts, child profiles, PIN verification
- ✅ Add: 4-step student signup, simple login, remember last grade
- 🔄 Update: Homepage, grade selector, navigation

### Success Criteria
- [ ] New student can sign up in <2 minutes
- [ ] Returning student can log in in <10 seconds
- [ ] All flows work on mobile, tablet, desktop
- [ ] Meets WCAG AA accessibility standards
- [ ] All text in Danish
- [ ] Matches Nordic design system

---

## Phase 1: Foundation (4-6 hours)

### 1.1 Database Schema Updates

**Task:** Update `user_profiles` table schema

```sql
-- Create user_profiles table (if not exists)
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) UNIQUE NOT NULL,
  display_name TEXT NOT NULL CHECK (char_length(display_name) >= 2 AND char_length(display_name) <= 20),
  avatar_id TEXT NOT NULL,
  current_grade_id INTEGER CHECK (current_grade_id >= 1 AND current_grade_id <= 5),
  last_grade_id INTEGER CHECK (last_grade_id >= 1 AND last_grade_id <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for performance
CREATE INDEX IF NOT EXISTS idx_user_profiles_user_id ON user_profiles(user_id);

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

**Files to create/update:**
- `supabase/migrations/[timestamp]_student_auth_schema.sql`
- Update `src/types/auth.types.ts` with new interfaces

**Checklist:**
- [ ] Create migration file
- [ ] Run migration on local Supabase
- [ ] Test RLS policies
- [ ] Update TypeScript types
- [ ] Update foreign keys in `lesson_progress`, `achievements` tables

**Time:** 2 hours

---

### 1.2 Translations (Danish)

**Task:** Add authentication strings to Danish translations

**File:** `src/translations/da.ts`

```typescript
// Add to existing da.ts file
export const da = {
  // ... existing translations ...
  
  auth: {
    signup: {
      step1: {
        heading: 'Opret en konto',
        subheading: 'Lad os starte med din e-mail adresse',
        emailLabel: 'Email',
        emailPlaceholder: 'din@email.dk',
        passwordLabel: 'Adgangskode',
        passwordHint: 'Mindst 8 tegn',
        confirmPasswordLabel: 'Bekræft adgangskode',
        nextButton: 'Næste',
        footerText: 'Har du allerede en konto?',
        footerLink: 'Log ind',
      },
      step2: {
        heading: 'Hvad hedder du?',
        subheading: 'Dette navn vil andre kunne se',
        nameLabel: 'Dit navn',
        namePlaceholder: 'Emil',
        charactersRemaining: '{{count}}/20 tegn tilbage',
        tipText: 'Brug dit rigtige fornavn eller et sjovt kaldenavn!',
        nextButton: 'Næste',
        backButton: 'Tilbage',
      },
      step3: {
        heading: 'Vælg din avatar',
        subheading: 'Hvilket dyr repræsenterer dig bedst?',
        nextButton: 'Næste',
        backButton: 'Tilbage',
      },
      step4: {
        heading: 'Hvilken klasse går du i?',
        subheading: 'Vælg dit klassetrin for at starte',
        backButton: 'Tilbage',
      },
      progress: {
        stepOf: '{{current}} af {{total}}',
      },
    },
    login: {
      heading: 'Velkommen tilbage!',
      subheading: 'Log ind for at fortsætte',
      emailLabel: 'Email',
      emailPlaceholder: 'din@email.dk',
      passwordLabel: 'Adgangskode',
      rememberMe: 'Husk mig',
      forgotPassword: 'Glemt adgangskode?',
      loginButton: 'Log ind',
      divider: 'eller',
      signupButton: 'Opret ny konto',
      backLink: 'Tilbage til forside',
    },
    validation: {
      emailRequired: 'Email er påkrævet',
      emailInvalid: 'Indtast en gyldig e-mail adresse',
      passwordRequired: 'Adgangskode er påkrævet',
      passwordMinLength: 'Adgangskode skal være mindst 8 tegn',
      passwordsNoMatch: 'Adgangskoder matcher ikke',
      confirmPasswordRequired: 'Bekræft din adgangskode',
      nameRequired: 'Indtast dit navn',
      nameMinLength: 'Navn skal være mindst 2 tegn',
      nameMaxLength: 'Navn må højst være 20 tegn',
      namePattern: 'Brug kun bogstaver, mellemrum og bindestreg',
      avatarRequired: 'Vælg en avatar',
      gradeRequired: 'Vælg en klasse',
    },
    errors: {
      invalidCredentials: 'Forkert e-mail eller adgangskode',
      emailNotConfirmed: 'Bekræft venligst din e-mail først',
      emailAlreadyExists: 'Denne e-mail er allerede registreret',
      networkError: 'Ingen internetforbindelse',
      serverError: 'Der opstod en fejl. Prøv venligst igen.',
      tooManyAttempts: 'For mange forsøg. Vent venligst et øjeblik.',
    },
  },
  
  grades: {
    grade1: {
      name: 'Klasse 1',
      description: 'Tælle, lægge sammen, trække fra',
    },
    grade2: {
      name: 'Klasse 2',
      description: 'Gange, dele, mønstre',
    },
    grade3: {
      name: 'Klasse 3',
      description: 'Brøker, decimaltal, geometri',
    },
    grade4: {
      name: 'Klasse 4',
      description: 'Algebra, areal, volumen',
    },
    grade5: {
      name: 'Klasse 5',
      description: 'Procenter, koordinater, ligninger',
    },
  },
};
```

**Checklist:**
- [ ] Add auth translations
- [ ] Add grade descriptions
- [ ] Test interpolation ({{count}}, {{name}})
- [ ] Export updated translation object

**Time:** 1 hour

---

### 1.3 Shared Components

**Task:** Create reusable form components

**Components to create:**

#### `src/components/auth/FormInput.tsx`
```tsx
interface FormInputProps {
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  hint?: string;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  className?: string;
}
```

#### `src/components/auth/PasswordInput.tsx`
```tsx
interface PasswordInputProps extends Omit<FormInputProps, 'type'> {
  showToggle?: boolean;
}
```

#### `src/components/auth/ProgressBar.tsx`
```tsx
interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  className?: string;
}
```

#### `src/components/auth/PrimaryButton.tsx`
```tsx
interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  loading?: boolean;
  disabled?: boolean;
  href?: string;
  className?: string;
}
```

**Checklist:**
- [ ] Create `FormInput.tsx`
- [ ] Create `PasswordInput.tsx` with show/hide toggle
- [ ] Create `ProgressBar.tsx` with step indicator
- [ ] Create `PrimaryButton.tsx` with loading state
- [ ] Create `SecondaryButton.tsx` (outlined variant)
- [ ] Add Storybook stories for each (optional)
- [ ] Test accessibility (keyboard nav, screen readers)

**Time:** 3 hours

---

## Phase 2: Signup Flow (6-8 hours)

### 2.1 Signup Context & State Management

**Task:** Create signup flow state machine

**File:** `src/contexts/SignupContext.tsx`

```tsx
import { createContext, useContext, useReducer, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';

type SignupStep = 1 | 2 | 3 | 4;

interface SignupData {
  email: string;
  password: string;
  displayName: string;
  avatarId: string;
  gradeId: number;
}

interface SignupState {
  currentStep: SignupStep;
  data: Partial<SignupData>;
  isLoading: boolean;
  error: string | null;
}

type SignupAction =
  | { type: 'NEXT_STEP'; payload: Partial<SignupData> }
  | { type: 'PREV_STEP' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET' };

// ... rest of implementation
```

**Checklist:**
- [ ] Create `SignupContext.tsx` with reducer
- [ ] Implement state transitions
- [ ] Add `goToNextStep()` function
- [ ] Add `goToPreviousStep()` function
- [ ] Add `completeSignup()` async function
- [ ] Handle Supabase auth.signUp
- [ ] Handle user_profiles insert
- [ ] Add error handling
- [ ] Test state persistence in sessionStorage (optional)

**Time:** 2 hours

---

### 2.2 Signup Step Components

**Task:** Create 4 signup step components

#### Step 1: Email & Password
**File:** `src/app/signup/components/Step1EmailPassword.tsx`

```tsx
export default function Step1EmailPassword() {
  const { goToNextStep } = useSignup();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Validate
    // Call goToNextStep({ email, password })
  };

  return (
    <form onSubmit={handleSubmit}>
      <ProgressBar currentStep={1} totalSteps={4} />
      <Icon>🎓</Icon>
      <Heading>{t('auth.signup.step1.heading')}</Heading>
      <Subheading>{t('auth.signup.step1.subheading')}</Subheading>
      
      <FormInput
        label={t('auth.signup.step1.emailLabel')}
        type="email"
        value={email}
        onChange={setEmail}
        error={errors.email}
        required
      />
      
      <PasswordInput
        label={t('auth.signup.step1.passwordLabel')}
        value={password}
        onChange={setPassword}
        error={errors.password}
        hint={t('auth.signup.step1.passwordHint')}
        showToggle
        required
      />
      
      <PasswordInput
        label={t('auth.signup.step1.confirmPasswordLabel')}
        value={confirmPassword}
        onChange={setConfirmPassword}
        error={errors.confirmPassword}
        showToggle
        required
      />
      
      <PrimaryButton type="submit">
        {t('auth.signup.step1.nextButton')}
      </PrimaryButton>
    </form>
  );
}
```

#### Step 2: Display Name
**File:** `src/app/signup/components/Step2DisplayName.tsx`

#### Step 3: Avatar Selection  
**File:** `src/app/signup/components/Step3Avatar.tsx`  
**Note:** Reuse existing `AvatarSelector` component!

#### Step 4: Grade Selection
**File:** `src/app/signup/components/Step4Grade.tsx`

**Checklist:**
- [ ] Create `Step1EmailPassword.tsx`
- [ ] Create `Step2DisplayName.tsx` with character counter
- [ ] Create `Step3Avatar.tsx` (wrapper for AvatarSelector)
- [ ] Create `Step4Grade.tsx` with grade cards
- [ ] Add validation for each step
- [ ] Add loading states
- [ ] Add error handling
- [ ] Test back button preserves data
- [ ] Test keyboard navigation

**Time:** 4 hours

---

### 2.3 Signup Page Layout

**Task:** Create main signup page

**File:** `src/app/signup/page.tsx`

```tsx
'use client';

import { SignupProvider, useSignup } from '@/contexts/SignupContext';
import Step1EmailPassword from './components/Step1EmailPassword';
import Step2DisplayName from './components/Step2DisplayName';
import Step3Avatar from './components/Step3Avatar';
import Step4Grade from './components/Step4Grade';

function SignupContent() {
  const { state } = useSignup();

  const steps = {
    1: <Step1EmailPassword />,
    2: <Step2DisplayName />,
    3: <Step3Avatar />,
    4: <Step4Grade />,
  };

  return (
    <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={state.currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {steps[state.currentStep]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <SignupProvider>
      <SignupContent />
    </SignupProvider>
  );
}
```

**Checklist:**
- [ ] Create `/signup/page.tsx`
- [ ] Add SignupProvider wrapper
- [ ] Add step routing logic
- [ ] Add page transitions
- [ ] Add loading overlay
- [ ] Test full signup flow
- [ ] Test error states
- [ ] Test redirect after completion

**Time:** 2 hours

---

## Phase 3: Login Flow (3-4 hours)

### 3.1 Login Page

**Task:** Create simple login page

**File:** `src/app/login/page.tsx`

```tsx
'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useTranslation } from '@/i18n/hooks';
import FormInput from '@/components/auth/FormInput';
import PasswordInput from '@/components/auth/PasswordInput';
import PrimaryButton from '@/components/auth/PrimaryButton';
import SecondaryButton from '@/components/auth/SecondaryButton';

export default function LoginPage() {
  const { t } = useTranslation();
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      // 1. Sign in with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      // 2. Get user profile
      const { data: profile } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', data.user.id)
        .single();

      // 3. Redirect
      if (profile?.current_grade_id || profile?.last_grade_id) {
        const gradeId = profile.current_grade_id || profile.last_grade_id;
        router.push(`/grade/${gradeId}`);
      } else {
        router.push('/grade-select');
      }
    } catch (error: any) {
      if (error.message === 'Invalid login credentials') {
        setErrors({ general: t('auth.errors.invalidCredentials') });
      } else {
        setErrors({ general: t('auth.errors.serverError') });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        
        {/* Icon */}
        <div className="text-center mb-6">
          <span className="text-6xl">🔐</span>
        </div>
        
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal text-center mb-3">
          {t('auth.login.heading')}
        </h1>
        
        {/* Subheading */}
        <p className="text-lg text-grade1Nordic-stone text-center mb-10">
          {t('auth.login.subheading')}
        </p>
        
        {/* Error Banner */}
        {errors.general && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <p className="text-base text-red-600 flex items-center gap-2">
              <span>⚠️</span>
              <span>{errors.general}</span>
            </p>
          </div>
        )}
        
        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <FormInput
            label={t('auth.login.emailLabel')}
            type="email"
            value={email}
            onChange={setEmail}
            placeholder={t('auth.login.emailPlaceholder')}
            required
          />
          
          <PasswordInput
            label={t('auth.login.passwordLabel')}
            value={password}
            onChange={setPassword}
            showToggle
            required
          />
          
          {/* Options Row */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-5 h-5 rounded border-2 border-grade1Nordic-mist
                           text-grade1Nordic-blue focus:ring-2 
                           focus:ring-grade1Nordic-blue/20"
              />
              <span className="text-base text-grade1Nordic-charcoal">
                {t('auth.login.rememberMe')}
              </span>
            </label>
            
            <a
              href="/forgot-password"
              className="text-base text-grade1Nordic-blue hover:underline"
            >
              {t('auth.login.forgotPassword')}
            </a>
          </div>
          
          {/* Submit Button */}
          <PrimaryButton type="submit" loading={isLoading}>
            {t('auth.login.loginButton')}
          </PrimaryButton>
        </form>
        
        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-grade1Nordic-mist"></div>
          <span className="text-sm text-grade1Nordic-stone">
            {t('auth.login.divider')}
          </span>
          <div className="flex-1 h-px bg-grade1Nordic-mist"></div>
        </div>
        
        {/* Signup Button */}
        <SecondaryButton href="/signup">
          {t('auth.login.signupButton')}
        </SecondaryButton>
        
        {/* Back Link */}
        <p className="text-center text-sm text-grade1Nordic-stone mt-6">
          <a href="/" className="hover:text-grade1Nordic-charcoal transition-colors">
            {t('auth.login.backLink')}
          </a>
        </p>
        
      </div>
    </div>
  );
}
```

**Checklist:**
- [ ] Create `/login/page.tsx`
- [ ] Add form with email and password
- [ ] Add remember me checkbox
- [ ] Add forgot password link
- [ ] Implement login logic with Supabase
- [ ] Handle errors (invalid credentials, network, etc.)
- [ ] Redirect to dashboard or grade selector
- [ ] Add loading state
- [ ] Test keyboard navigation
- [ ] Test error messages display

**Time:** 3 hours

---

## Phase 4: Navigation & Integration (3-4 hours)

### 4.1 Update Homepage

**Task:** Make homepage auth-aware

**File:** `src/app/page.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Check auth state
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      
      if (session?.user) {
        // Fetch profile
        supabase
          .from('user_profiles')
          .select('*')
          .eq('user_id', session.user.id)
          .single()
          .then(({ data }) => setProfile(data));
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div>
      <Header user={user} profile={profile} />
      
      {user && profile ? (
        <WelcomeBackHero user={user} profile={profile} />
      ) : (
        <WelcomeNewHero />
      )}
    </div>
  );
}
```

**Checklist:**
- [ ] Update `/page.tsx` to check auth state
- [ ] Add `<Header>` with conditional rendering
- [ ] Show user menu when logged in (avatar + name + logout)
- [ ] Show login/signup buttons when logged out
- [ ] Add `<WelcomeBackHero>` for logged-in users
- [ ] Add `<WelcomeNewHero>` for logged-out users
- [ ] Test logout functionality
- [ ] Test redirect to dashboard
- [ ] Test redirect to grade selector

**Time:** 2 hours

---

### 4.2 Update Grade Selector

**Task:** Add progress tracking to grade selector

**File:** `src/app/grade-select/page.tsx`

```tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { GRADES } from '@/lib/constants/grades';

export default function GradeSelectPage() {
  const router = useRouter();
  const [gradeProgress, setGradeProgress] = useState({});
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Get current user
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push('/login');
        return;
      }
      
      setUserId(user.id);
      
      // Fetch progress for all grades
      // ... query lesson_progress table
    });
  }, []);

  const handleGradeSelect = async (gradeId: number) => {
    // Update user profile
    await supabase
      .from('user_profiles')
      .update({
        current_grade_id: gradeId,
        last_grade_id: gradeId,
      })
      .eq('user_id', userId);
    
    // Redirect to grade dashboard
    router.push(`/grade/${gradeId}`);
  };

  return (
    <div className="min-h-screen bg-grade1Nordic-snow px-4 py-12">
      <div className="max-w-5xl mx-auto">
        
        <h1 className="text-4xl md:text-5xl font-medium text-grade1Nordic-charcoal text-center mb-4">
          Vælg din klasse
        </h1>
        
        <p className="text-xl text-grade1Nordic-stone text-center mb-12">
          Hvilket klassetrin vil du øve i dag?
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GRADES.map((grade) => (
            <GradeCard
              key={grade.id}
              grade={grade}
              progress={gradeProgress[grade.id]}
              onClick={() => handleGradeSelect(grade.id)}
            />
          ))}
        </div>
        
      </div>
    </div>
  );
}
```

**Checklist:**
- [ ] Update `/grade-select/page.tsx`
- [ ] Add auth check (redirect to login if not logged in)
- [ ] Fetch grade progress from database
- [ ] Display progress on each grade card
- [ ] Update `current_grade_id` and `last_grade_id` on selection
- [ ] Add loading state while fetching data
- [ ] Test navigation to grade dashboard
- [ ] Test back button

**Time:** 2 hours

---

### 4.3 Update Navigation

**Task:** Remove old navigation, add logout

**Files to update:**
- `src/app/layout.tsx` - Add header with user menu
- `src/components/Header.tsx` - Create if doesn't exist
- All grade dashboards - Update "Back" button destination

**Changes:**
- ❌ Remove "Back to Profile Selection" buttons
- ✅ Add "Back to Grade Select" buttons (where needed)
- ✅ Add logout button in header
- ✅ Show user avatar + name in header

**Checklist:**
- [ ] Create `<Header>` component with user menu
- [ ] Add logout functionality
- [ ] Update all "Back" buttons to go to grade selector
- [ ] Remove profile selection references
- [ ] Test navigation flow
- [ ] Test logout redirects to homepage

**Time:** 1 hour

---

## Phase 5: Testing & Polish (2-3 hours)

### 5.1 Manual Testing

**Signup Flow:**
- [ ] Can complete all 4 steps
- [ ] Back button preserves data
- [ ] Validation works on each step
- [ ] Email validation catches invalid emails
- [ ] Password must be 8+ characters
- [ ] Passwords must match
- [ ] Display name 2-20 characters
- [ ] Display name pattern validation works
- [ ] Avatar selection works
- [ ] Grade selection works
- [ ] Redirect to dashboard after completion
- [ ] New user profile created in database

**Login Flow:**
- [ ] Can log in with valid credentials
- [ ] Error shown for invalid email
- [ ] Error shown for invalid password
- [ ] Error shown for wrong credentials
- [ ] Remember me checkbox works
- [ ] Forgot password link navigates correctly
- [ ] Redirect to dashboard (if has last grade)
- [ ] Redirect to grade selector (if no last grade)
- [ ] Session persists on page reload

**Navigation:**
- [ ] Homepage shows correct content when logged out
- [ ] Homepage shows correct content when logged in
- [ ] Header shows login/signup buttons when logged out
- [ ] Header shows user menu when logged in
- [ ] Logout button works
- [ ] Grade selector accessible from homepage
- [ ] Back buttons work correctly
- [ ] Protected routes redirect to login

**Responsive:**
- [ ] Works on 360px width (small mobile)
- [ ] Works on 768px width (tablet)
- [ ] Works on 1440px width (desktop)
- [ ] Touch targets are 44px+ on mobile
- [ ] No horizontal scrolling
- [ ] Forms readable on all sizes
- [ ] Buttons accessible on all sizes

**Accessibility:**
- [ ] All forms keyboard navigable
- [ ] Tab order is logical
- [ ] Enter submits forms
- [ ] Escape closes modals
- [ ] Focus indicators visible
- [ ] ARIA labels on icon buttons
- [ ] Error messages announced to screen readers
- [ ] Loading states have aria-busy
- [ ] Color contrast meets WCAG AA

**Time:** 2 hours

---

### 5.2 Code Cleanup

**Checklist:**
- [ ] Remove unused parent/child components
- [ ] Delete `PINInput.tsx`
- [ ] Delete `ProfileCard.tsx`
- [ ] Delete `PinVerificationModal.tsx`
- [ ] Remove parent dashboard routes
- [ ] Update imports (remove deleted components)
- [ ] Remove unused translations
- [ ] Clean up commented code
- [ ] Update TypeScript types
- [ ] Fix any TypeScript errors
- [ ] Fix any ESLint warnings
- [ ] Run Prettier formatting

**Time:** 1 hour

---

## Migration Guide

### For Existing Users (if applicable)

If you have existing users in the old parent/child system:

#### Step 1: Data Migration Script

Create migration script to convert child profiles to student accounts:

```typescript
// scripts/migrate-to-student-auth.ts
import { createClient } from '@supabase/supabase-js';

async function migrateChildProfiles() {
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
  
  // 1. Get all child profiles
  const { data: children } = await supabase
    .from('child_profiles')
    .select('*');
  
  for (const child of children) {
    // 2. Create new auth account
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: `child-${child.id}@temp.mathlessons.dk`,  // Temporary email
      password: generateRandomPassword(),
      email_confirm: true,
    });
    
    if (authError) {
      console.error(`Failed to create auth for child ${child.id}:`, authError);
      continue;
    }
    
    // 3. Create user profile
    await supabase.from('user_profiles').insert({
      user_id: authData.user.id,
      display_name: child.name,
      avatar_id: child.avatar_id,
      current_grade_id: child.current_grade_id,
      last_grade_id: child.current_grade_id,
    });
    
    // 4. Update lesson_progress foreign keys
    await supabase
      .from('lesson_progress')
      .update({ user_id: authData.user.id })
      .eq('child_profile_id', child.id);
    
    // 5. Update achievements foreign keys
    await supabase
      .from('achievements')
      .update({ user_id: authData.user.id })
      .eq('child_profile_id', child.id);
    
    // 6. Send password reset email to parent
    await sendPasswordResetEmail(child.parent_email, authData.user.id);
  }
  
  console.log(`Migrated ${children.length} child profiles`);
}
```

#### Step 2: Communication Plan

**Email to parents (1 week before):**
```
Subject: MathLessons er ved at blive endnu bedre! 🎓

Kære forælder,

Vi opdaterer MathLessons til at gøre det nemmere for dit barn at lære matematik!

HVAD ÆNDRER SIG:
- Dit barn får sin egen konto (ingen profilvalg længere)
- Hurtigere adgang til lektioner
- Enklere login-flow

HVAD DU SKAL GØRE:
- Den [dato] vil du modtage en e-mail med instruktioner
- Dit barn vil få en ny adgangskode
- Al fremgang og præmier gemmes!

Hvis du har spørgsmål, kontakt os på support@mathlessons.dk

Med venlig hilsen,
MathLessons teamet
```

**Email to parents (migration day):**
```
Subject: Din nye MathLessons konto er klar! 🎉

Kære forælder,

Din barns MathLessons konto er nu opdateret!

LOG IND NU:
1. Gå til mathlessons.dk/login
2. Indtast: [child temporary email]
3. Klik "Glemt adgangskode?" for at oprette ny

FØRSTE GANG:
- Opret en ny adgangskode
- (Valgfrit) Skift e-mail til din egen
- Alt data er bevaret!

SUPPORT:
support@mathlessons.dk

Med venlig hilsen,
MathLessons teamet
```

---

## Rollout Strategy

### Option A: Hard Cutover (Recommended for small user base)

1. **Schedule:** Pick a weekend night (low traffic)
2. **Downtime:** 1-2 hours maintenance window
3. **Steps:**
   - Put app in maintenance mode
   - Run migration script
   - Deploy new code
   - Test production
   - Send migration emails
   - Monitor for issues

**Pros:** Simple, clean cutover  
**Cons:** Requires downtime

---

### Option B: Gradual Rollout (Recommended for large user base)

1. **Week 1:** Deploy new code alongside old (feature flag)
2. **Week 2:** Migrate 10% of users (beta testers)
3. **Week 3:** Migrate 50% of users
4. **Week 4:** Migrate remaining users
5. **Week 5:** Remove old code

**Pros:** Low risk, can monitor and fix issues  
**Cons:** More complex, requires feature flags

---

### Option C: New Users Only (Safest)

1. **Day 1:** Deploy new auth for new signups only
2. **Week 1-4:** Monitor new user experience
3. **Week 5:** Plan migration for existing users
4. **Week 6:** Migrate existing users

**Pros:** Zero risk to existing users  
**Cons:** Two systems running in parallel

---

## Post-Launch Checklist

- [ ] Monitor error logs for auth issues
- [ ] Track signup completion rate
- [ ] Track login success rate
- [ ] Monitor time-to-first-lesson metric
- [ ] Collect user feedback
- [ ] Monitor support tickets
- [ ] Check database performance
- [ ] Verify email delivery
- [ ] Test forgot password flow
- [ ] Update documentation

---

## Success Metrics

Track these metrics to measure success:

| Metric | Before | Target | Actual |
|--------|--------|--------|--------|
| Signup time | 5 min | <2 min | ___ |
| Login time | 30 sec | <10 sec | ___ |
| Clicks to content | 6-8 | 2-3 | ___ |
| Signup completion rate | ___ % | >70% | ___ % |
| Login success rate | ___ % | >95% | ___ % |
| Support tickets (auth) | ___ | <5/week | ___ |
| User satisfaction | ___ / 5 | >4.5 / 5 | ___ / 5 |

---

## Troubleshooting

### Common Issues

**"Email already exists"**
- Check if user migrated from old system
- Offer password reset
- Contact support if needed

**"Unable to create account"**
- Check Supabase logs
- Verify email confirmation settings
- Check RLS policies

**"Redirect loop after login"**
- Check user_profiles record exists
- Verify current_grade_id or last_grade_id set
- Check redirect logic

**"Session not persisting"**
- Check cookie settings
- Verify Supabase client config
- Check "Remember me" implementation

---

## Resources

- [Full Design Spec](STUDENT_AUTH_UI_DESIGN.md)
- [Quick Reference](STUDENT_AUTH_QUICK_REFERENCE.md)
- [Before/After Comparison](STUDENT_AUTH_BEFORE_AFTER.md)
- [Supabase Auth Docs](https://supabase.com/docs/guides/auth)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## Support

For questions during implementation:
- Check design docs first
- Search Supabase docs
- Test in Storybook (if available)
- Ask in team chat
- Create GitHub issue if needed

---

**Ready to implement? Start with Phase 1! 🚀**
