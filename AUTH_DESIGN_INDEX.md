# Authentication System Design - Complete Index

**Design Subagent Deliverable**  
**Status:** ✅ Ready for Implementation  
**Date:** February 20, 2026

---

## Quick Start for Coding Agent

**Start here:** [AUTH_SYSTEM_DESIGN.md](AUTH_SYSTEM_DESIGN.md)

This is the **master design specification** with everything you need to implement the authentication system.

---

## Document Structure

### 📘 Primary Design Spec (START HERE)
- **[AUTH_SYSTEM_DESIGN.md](AUTH_SYSTEM_DESIGN.md)** - Complete, focused design covering:
  - System overview (parent/child account model)
  - 3 core screens with full layouts
  - Component specifications
  - Database schema requirements
  - Implementation notes (file structure, Supabase integration)
  - Translation keys
  - Accessibility requirements
  - Implementation checklist

### 📚 Supporting Documents

- **[NORDIC_AUTH_DESIGN.md](NORDIC_AUTH_DESIGN.md)** - Detailed designs for:
  - Login page (in-depth)
  - Signup flow (2-step detailed version)
  - Password reset flow
  - Additional component states and animations

- **[NORDIC_COMPONENT_SPECS.md](NORDIC_COMPONENT_SPECS.md)** - Reusable components:
  - Button styles (primary, secondary, danger)
  - Input field styles
  - Card styles
  - Nordic design system reference

- **[NORDIC_COLOR_REFERENCE.md](NORDIC_COLOR_REFERENCE.md)** - Color system:
  - Complete Nordic palette with hex codes
  - Usage guidelines
  - Contrast ratios

---

## What's New (Additions to NORDIC_AUTH_DESIGN.md)

### ✨ Screen 2: Child Profile Selection
**Location:** [AUTH_SYSTEM_DESIGN.md](AUTH_SYSTEM_DESIGN.md#screen-2-child-profile-selection)

This is the **critical missing piece** from the previous auth design. After parent logs in, they select which child profile to use.

**Features:**
- Profile cards with avatar, name, grade, and quick stats
- "Add Child" card with dashed border
- Hover states with border color change
- Parent logout and settings buttons

### ✨ Database Schema for Parent/Child Accounts
**Location:** [AUTH_SYSTEM_DESIGN.md](AUTH_SYSTEM_DESIGN.md#database-schema-requirements)

New `child_profiles` table that links to Supabase `auth.users` (parents).

**Key Changes:**
- Parents = Supabase Auth users (email/password)
- Children = Database records (NOT separate auth users)
- PIN support for quick switching
- Updates to existing tables (user_progress, exercise_attempts, etc.)

### ✨ Combined Login/Signup Page
**Location:** [AUTH_SYSTEM_DESIGN.md](AUTH_SYSTEM_DESIGN.md#screen-1-parent-loginsignup)

Simplified approach: Single page with toggle between Login and Signup modes.

**Benefits:**
- Reduces cognitive load
- Fewer pages to maintain
- Matches Nordic simplicity principle

### ✨ PIN Feature for Quick Child Switching
**Location:** [AUTH_SYSTEM_DESIGN.md](AUTH_SYSTEM_DESIGN.md#screen-3-createedit-child-profile)

Optional 4-digit PIN for children to switch profiles without parent re-login.

**Features:**
- Toggle component (ON/OFF)
- Large numeric input (mobile-friendly)
- bcrypt hashing
- 24-hour expiration for security

---

## Implementation Flow

### Step 1: Database Setup
Read: [Database Schema Requirements](AUTH_SYSTEM_DESIGN.md#database-schema-requirements)

1. Add `child_profiles` table to `supabase_schema.sql`
2. Update foreign keys in existing tables
3. Run migration
4. Generate TypeScript types

### Step 2: Auth Infrastructure
Read: [Implementation Notes](AUTH_SYSTEM_DESIGN.md#implementation-notes-for-coding-agent)

Create these files:
```
lib/auth/
├── parent-auth.ts       # Signup, login, logout
├── child-profile.ts     # CRUD for child profiles
└── pin.ts               # PIN hashing/validation

lib/constants/
└── avatars.ts           # Avatar array

types/
└── auth.types.ts        # ParentAccount, ChildProfile interfaces
```

### Step 3: Reusable Components
Read: [Component Specifications](AUTH_SYSTEM_DESIGN.md#component-specifications)

Create these components:
```
components/auth/
├── AuthForm.tsx         # Combined login/signup form
├── ProfileCard.tsx      # Child profile selection card
├── AvatarSelector.tsx   # 12-avatar grid
├── GradeSelector.tsx    # 5-grade buttons
├── PINInput.tsx         # 4-digit PIN input
└── Toggle.tsx           # ON/OFF switch
```

### Step 4: Auth Pages
Read: [Core Screens](AUTH_SYSTEM_DESIGN.md#core-screens-3-essential)

Create these pages:
```
app/auth/
├── login/page.tsx              # Screen 1: Login/Signup
├── select-profile/page.tsx     # Screen 2: Profile Selection
└── create-profile/page.tsx     # Screen 3: Create/Edit Child
```

### Step 5: Middleware & Routing
Read: [Routing & Navigation Flow](AUTH_SYSTEM_DESIGN.md#routing--navigation-flow)

Update `src/middleware.ts` with auth state checks and redirects.

### Step 6: Translations
Read: [Translation Keys](AUTH_SYSTEM_DESIGN.md#translation-keys-to-add)

Add these sections to `src/translations/da.ts`:
- `auth` (login/signup text)
- `profileSelection` (profile selection text)
- `createProfile` (create/edit profile text)
- `avatars` (avatar names in Danish)
- `errors.auth` and `errors.profile` (error messages)

### Step 7: Testing
Read: [Implementation Checklist](AUTH_SYSTEM_DESIGN.md#implementation-checklist-for-coding-agent)

Test all flows, mobile responsiveness, and accessibility.

---

## Design Philosophy

### Nordic Design Principles Applied

**Enkelhed (Simplicity):**
- Combined login/signup page (one toggle vs separate pages)
- Minimal form fields
- Clear visual hierarchy

**Tryghed (Safety):**
- Large touch targets (48px minimum)
- Clear error messages in Danish
- Visible focus states

**Tilgængelighed (Accessibility):**
- WCAG AA compliant
- Keyboard navigation
- Screen reader support
- High contrast

**Gennemsigtighed (Transparency):**
- Clear explanations for parents (email usage, PIN purpose)
- Help text under form fields
- Straightforward user flow

---

## Color Palette Quick Reference

From Nordic Grade 1 design system:

```css
--nordic-blue: #8FB9D9;      /* Primary buttons, focus states */
--warm-sand: #E8DCC4;         /* (Not used in auth, reserved for lessons) */
--forest-green: #A8C5A6;      /* Success buttons, checkmarks */
--soft-coral: #E6A89C;        /* Error messages, delete actions */
--snow-white: #F9F8F6;        /* Page background */
--charcoal: #4A4A4A;          /* Primary text */
--mist-gray: #D8D8D8;         /* Borders, disabled states */
--stone-gray: #989898;        /* Secondary text, placeholders */
--ice-blue: #D4E8F0;          /* Avatar backgrounds, subtle accents */
--birch-white: #FDFCFB;       /* Card backgrounds */
```

---

## File Organization

```
MathLessons/
├── AUTH_DESIGN_INDEX.md          ← YOU ARE HERE
├── AUTH_SYSTEM_DESIGN.md         ← Master spec (start here)
├── NORDIC_AUTH_DESIGN.md         ← Detailed login/signup/reset
├── NORDIC_COMPONENT_SPECS.md     ← Component library
├── NORDIC_COLOR_REFERENCE.md     ← Color system
├── I18N_USAGE_GUIDE.md           ← Translation usage
└── supabase_schema.sql           ← Database schema (update this)
```

---

## Estimated Timeline

**Total:** 12-16 hours for experienced Next.js developer

- Database setup: 1-2 hours
- Auth infrastructure: 2-3 hours
- Components: 3-4 hours
- Pages: 3-4 hours
- Middleware: 1 hour
- Translations: 1 hour
- Testing: 2-3 hours

---

## Questions?

If anything is unclear:
1. Check [AUTH_SYSTEM_DESIGN.md](AUTH_SYSTEM_DESIGN.md) first (most comprehensive)
2. Then [NORDIC_AUTH_DESIGN.md](NORDIC_AUTH_DESIGN.md) for visual details
3. Then [NORDIC_COMPONENT_SPECS.md](NORDIC_COMPONENT_SPECS.md) for component patterns

**All designs are complete and ready for implementation!** 🎉

---

**Design Subagent Sign-off:** ✅  
**Date:** February 20, 2026  
**Status:** Ready for Coding Agent
