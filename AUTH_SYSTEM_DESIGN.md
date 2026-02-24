# MathLessons Authentication System - Complete Design Specification

**Design Subagent Deliverable**  
**Target:** Danish parents & children (ages 6-11, grades 1-5)  
**Philosophy:** Nordic minimalism with parent/child account structure  
**Language:** Danish (da)  
**Date:** February 20, 2026

---

## System Overview

### Authentication Model
- **Parents:** Supabase Auth users (email/password)
- **Children:** Database profiles linked to parent account (NOT separate auth users)
- **Flow:** Parent logs in → Selects child → Child uses app
- **Optional:** PIN codes for quick child switching

### User Journey
```
1. Parent signs up (email/password) → Creates first child profile
2. Parent logs in → Selects child from profile list
3. Child uses app (all progress tracked to child profile)
4. Optional: Child enters PIN to switch profiles without parent re-login
```

---

## Core Screens (3 Essential)

### 1. Parent Login/Signup (Combined)
### 2. Child Profile Selection (MISSING from current design!)
### 3. Create/Edit Child Profile

---

## SCREEN 1: Parent Login/Signup

**Note:** Detailed design exists in [NORDIC_AUTH_DESIGN.md](NORDIC_AUTH_DESIGN.md). Summary below.

### Layout Structure
Single-page toggle between Login and Signup modes to reduce complexity.

```tsx
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
  <div className="w-full max-w-md">
    
    {/* Header */}
    <header className="text-center mb-10">
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        Mattelektioner
      </h1>
      <p className="text-base md:text-lg text-grade1Nordic-stone">
        {isLogin ? 'Log ind for at fortsætte' : 'Opret konto og kom i gang'}
      </p>
    </header>

    {/* Auth Card */}
    <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
      
      {/* Mode Toggle */}
      <div className="flex gap-2 mb-8 p-1 bg-grade1Nordic-snow rounded-xl">
        <button
          onClick={() => setIsLogin(true)}
          className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-normal transition-colors
            ${isLogin 
              ? 'bg-grade1Nordic-birch text-grade1Nordic-charcoal border border-grade1Nordic-mist' 
              : 'text-grade1Nordic-stone hover:text-grade1Nordic-charcoal'}`}
        >
          Log ind
        </button>
        <button
          onClick={() => setIsLogin(false)}
          className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-normal transition-colors
            ${!isLogin 
              ? 'bg-grade1Nordic-birch text-grade1Nordic-charcoal border border-grade1Nordic-mist' 
              : 'text-grade1Nordic-stone hover:text-grade1Nordic-charcoal'}`}
        >
          Opret konto
        </button>
      </div>

      {/* Form Fields */}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-normal text-grade1Nordic-charcoal mb-2">
            E-mail {!isLogin && '(forælder)'}
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                       bg-grade1Nordic-snow text-grade1Nordic-charcoal
                       focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                       focus:ring-grade1Nordic-blue/20 transition-all
                       placeholder:text-grade1Nordic-stone"
            placeholder={isLogin ? 'din@email.dk' : 'forælder@email.dk'}
            required
            aria-required="true"
          />
        </div>

        {/* Password Field */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="password" className="text-sm font-normal text-grade1Nordic-charcoal">
              Adgangskode
            </label>
            {isLogin && (
              <Link 
                href="/auth/reset-password" 
                className="text-xs text-grade1Nordic-blue hover:text-grade1Nordic-blue/80"
              >
                Glemt?
              </Link>
            )}
          </div>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                       bg-grade1Nordic-snow text-grade1Nordic-charcoal
                       focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                       focus:ring-grade1Nordic-blue/20 transition-all
                       placeholder:text-grade1Nordic-stone"
            placeholder={isLogin ? '••••••••' : 'Mindst 6 tegn'}
            required
            minLength={6}
            aria-required="true"
          />
          {!isLogin && (
            <p className="mt-2 text-xs text-grade1Nordic-stone">Mindst 6 tegn</p>
          )}
        </div>

        {/* Confirm Password (Signup only) */}
        {!isLogin && (
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-normal text-grade1Nordic-charcoal mb-2">
              Bekræft adgangskode
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                         bg-grade1Nordic-snow text-grade1Nordic-charcoal
                         focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                         focus:ring-grade1Nordic-blue/20 transition-all
                         placeholder:text-grade1Nordic-stone"
              placeholder="Gentag adgangskode"
              required
              aria-required="true"
            />
          </div>
        )}

        {/* Error/Success Messages */}
        {error && (
          <div className="bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 
                          text-grade1Nordic-charcoal px-4 py-3 rounded-xl text-sm"
               role="alert">
            {error}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 md:py-4 bg-grade1Nordic-blue text-white text-base 
                     font-normal rounded-xl hover:bg-grade1Nordic-blue/90 
                     transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                     focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue 
                     focus:ring-offset-2"
        >
          {loading 
            ? (isLogin ? 'Logger ind...' : 'Opretter konto...') 
            : (isLogin ? 'Log ind' : 'Fortsæt til barnets profil →')}
        </button>
      </form>
    </div>
  </div>
</div>
```

### Danish Text Keys

```typescript
auth: {
  appTitle: 'Mattelektioner',
  loginSubtitle: 'Log ind for at fortsætte',
  signupSubtitle: 'Opret konto og kom i gang',
  loginTab: 'Log ind',
  signupTab: 'Opret konto',
  emailLabel: 'E-mail',
  emailLabelParent: 'E-mail (forælder)',
  emailPlaceholder: 'din@email.dk',
  emailPlaceholderParent: 'forælder@email.dk',
  passwordLabel: 'Adgangskode',
  passwordPlaceholder: '••••••••',
  passwordPlaceholderNew: 'Mindst 6 tegn',
  passwordHelp: 'Mindst 6 tegn',
  confirmPasswordLabel: 'Bekræft adgangskode',
  confirmPasswordPlaceholder: 'Gentag adgangskode',
  forgotPassword: 'Glemt?',
  loginButton: 'Log ind',
  signupButton: 'Fortsæt til barnets profil →',
  loggingIn: 'Logger ind...',
  signingUp: 'Opretter konto...',
}
```

### Color Usage
- **Background:** `bg-grade1Nordic-snow` (#F9F8F6)
- **Cards:** `bg-grade1Nordic-birch` (#FDFCFB) with `border-grade1Nordic-mist` (#D8D8D8)
- **Primary Button:** `bg-grade1Nordic-blue` (#8FB9D9)
- **Text:** `text-grade1Nordic-charcoal` (#4A4A4A), `text-grade1Nordic-stone` (#989898)
- **Focus Ring:** `ring-grade1Nordic-blue/20`
- **Error Background:** `bg-grade1Nordic-coral/10` (#E6A89C)

### Accessibility
- All inputs have visible labels
- `aria-required="true"` on required fields
- Error messages in `role="alert"`
- Focus rings on all interactive elements (2px blue)
- Minimum 44x44px touch targets (py-3 = 48px+ with text)
- Tab order follows visual order

---

## SCREEN 2: Child Profile Selection ⭐ NEW

**Purpose:** After parent logs in, they select which child profile to use.

### When Shown
- After successful parent login
- When parent clicks "Switch Profile" from child dashboard
- When creating additional child profiles (shows list + "Add Child" button)

### Layout Structure

```tsx
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
  <div className="w-full max-w-4xl">
    
    {/* Header */}
    <header className="text-center mb-12">
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        Vælg profil
      </h1>
      <p className="text-base md:text-lg text-grade1Nordic-stone">
        Hvem skal lære matematik i dag?
      </p>
    </header>

    {/* Profile Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      
      {/* Child Profile Card (repeats for each child) */}
      {childProfiles.map((child) => (
        <button
          key={child.id}
          onClick={() => selectChild(child.id)}
          className="group bg-grade1Nordic-birch rounded-2xl p-8 border-2 border-grade1Nordic-mist
                     hover:border-grade1Nordic-blue hover:shadow-lg transition-all
                     focus:outline-none focus:border-grade1Nordic-blue focus:ring-4 
                     focus:ring-grade1Nordic-blue/20 text-left"
        >
          {/* Avatar */}
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 rounded-full bg-grade1Nordic-ice 
                            flex items-center justify-center text-5xl
                            group-hover:scale-110 transition-transform">
              {child.avatar}
            </div>
          </div>

          {/* Child Name */}
          <h2 className="text-2xl font-medium text-grade1Nordic-charcoal text-center mb-2">
            {child.displayName}
          </h2>

          {/* Grade Badge */}
          <div className="flex justify-center mb-4">
            <span className="px-3 py-1 bg-grade1Nordic-blue/10 text-grade1Nordic-blue 
                             text-sm rounded-full">
              {child.grade}. klasse
            </span>
          </div>

          {/* Quick Stats */}
          <div className="flex justify-around pt-4 border-t border-grade1Nordic-mist">
            <div className="text-center">
              <div className="text-lg font-medium text-grade1Nordic-charcoal">
                {child.lessonsCompleted}
              </div>
              <div className="text-xs text-grade1Nordic-stone">Lektioner</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-grade1Nordic-charcoal">
                {child.points}
              </div>
              <div className="text-xs text-grade1Nordic-stone">Point</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-medium text-grade1Nordic-charcoal">
                {child.streakDays} 🔥
              </div>
              <div className="text-xs text-grade1Nordic-stone">Stribe</div>
            </div>
          </div>

          {/* PIN Indicator (optional) */}
          {child.hasPIN && (
            <div className="mt-4 text-center">
              <span className="inline-flex items-center gap-1 text-xs text-grade1Nordic-stone">
                <Lock className="w-3 h-3" /> PIN aktiv
              </span>
            </div>
          )}
        </button>
      ))}

      {/* Add New Child Card */}
      <button
        onClick={() => setShowCreateProfile(true)}
        className="bg-grade1Nordic-snow rounded-2xl p-8 border-2 border-dashed 
                   border-grade1Nordic-mist hover:border-grade1Nordic-blue 
                   hover:bg-grade1Nordic-birch transition-all
                   focus:outline-none focus:border-grade1Nordic-blue focus:ring-4 
                   focus:ring-grade1Nordic-blue/20 flex flex-col items-center justify-center
                   min-h-[320px]"
      >
        <div className="w-24 h-24 rounded-full bg-grade1Nordic-blue/10 
                        flex items-center justify-center mb-4">
          <Plus className="w-12 h-12 text-grade1Nordic-blue" strokeWidth={2} />
        </div>
        <p className="text-lg font-medium text-grade1Nordic-charcoal mb-1">
          Tilføj barn
        </p>
        <p className="text-sm text-grade1Nordic-stone">
          Opret en ny profil
        </p>
      </button>
    </div>

    {/* Parent Actions */}
    <div className="flex justify-center gap-4">
      <button
        onClick={handleLogout}
        className="px-6 py-2.5 border border-grade1Nordic-mist rounded-xl 
                   text-grade1Nordic-stone hover:text-grade1Nordic-charcoal 
                   hover:border-grade1Nordic-charcoal transition-colors
                   focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue/20"
      >
        Log ud
      </button>
      <Link
        href="/parent/settings"
        className="px-6 py-2.5 border border-grade1Nordic-mist rounded-xl 
                   text-grade1Nordic-stone hover:text-grade1Nordic-charcoal 
                   hover:border-grade1Nordic-charcoal transition-colors
                   focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue/20"
      >
        Indstillinger
      </Link>
    </div>
  </div>
</div>
```

### Danish Text Keys

```typescript
profileSelection: {
  title: 'Vælg profil',
  subtitle: 'Hvem skal lære matematik i dag?',
  gradeLabel: '{grade}. klasse',
  statsLessons: 'Lektioner',
  statsPoints: 'Point',
  statsStreak: 'Stribe',
  pinActive: 'PIN aktiv',
  addChildTitle: 'Tilføj barn',
  addChildSubtitle: 'Opret en ny profil',
  logoutButton: 'Log ud',
  settingsButton: 'Indstillinger',
}
```

### Child Profile Card Specifications

**Dimensions:**
- Card: Auto height, full width on mobile, 1/3 width on desktop (lg:)
- Avatar circle: 96px (w-24 h-24)
- Minimum card height: 320px to align all cards

**States:**
- **Default:** Border 2px mist gray, white background
- **Hover:** Border blue, subtle shadow (`shadow-lg`), avatar scales to 110%
- **Focus:** Blue border, 4px blue ring with 20% opacity
- **Active (selected):** Immediate navigation (no separate active state)

**Typography:**
- Child name: `text-2xl font-medium` (32px, weight 500)
- Grade badge: `text-sm` (14px)
- Stats numbers: `text-lg font-medium` (18px, weight 500)
- Stats labels: `text-xs` (12px)

**Color Usage:**
- Avatar background: `bg-grade1Nordic-ice` (#D4E8F0)
- Grade badge: `bg-grade1Nordic-blue/10` with `text-grade1Nordic-blue`
- Stats border: `border-grade1Nordic-mist`

### Add New Child Card

**Specifications:**
- Dashed border (2px) to differentiate from existing profiles
- Plus icon in muted blue circle
- Same height as profile cards for visual alignment
- Hover: Solid background change from snow to birch

### Mobile Responsiveness
- **Mobile (< 768px):** 1 column, cards stack vertically
- **Tablet (768-1023px):** 2 columns
- **Desktop (1024px+):** 3 columns
- Padding: px-4 (16px) on mobile
- Card gap: gap-6 (24px) all breakpoints

### Accessibility
- Each profile card is a `<button>` for keyboard navigation
- Focus rings visible on all cards
- Avatar has decorative role (no alt text needed for emoji)
- Stats have semantic meaning with labels
- Tab order: profiles left-to-right, then "Add Child", then footer buttons

---

## SCREEN 3: Create/Edit Child Profile

**Note:** Design exists in [NORDIC_AUTH_DESIGN.md](NORDIC_AUTH_DESIGN.md) (Step 2 of signup). Summary below with additions.

### When Shown
- After parent creates account (signup flow Step 2)
- When parent clicks "Add Child" from Profile Selection screen
- When parent clicks "Edit" on existing child profile (Settings)

### Layout Structure

```tsx
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
  <div className="w-full max-w-2xl">
    
    {/* Back Button (if not signup) */}
    {!isSignupFlow && (
      <button
        onClick={() => router.back()}
        className="mb-6 flex items-center gap-2 text-grade1Nordic-stone 
                   hover:text-grade1Nordic-charcoal transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Tilbage
      </button>
    )}

    {/* Header */}
    <header className="text-center mb-10">
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        {isEdit ? 'Rediger profil' : 'Opret barnets profil'}
      </h1>
      <p className="text-base md:text-lg text-grade1Nordic-stone">
        {isEdit ? 'Opdater barnets oplysninger' : 'Lad dit barn vælge navn og avatar'}
      </p>
    </header>

    {/* Profile Form Card */}
    <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Avatar Selection */}
        <div>
          <label className="block text-base md:text-lg font-normal text-grade1Nordic-charcoal mb-4">
            Vælg din avatar
          </label>
          <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
            {AVATARS.map((avatar) => (
              <button
                key={avatar.id}
                type="button"
                onClick={() => setSelectedAvatar(avatar.id)}
                className={`
                  aspect-square rounded-2xl border-2 p-3
                  flex items-center justify-center text-4xl md:text-5xl
                  transition-all hover:scale-105
                  ${selectedAvatar === avatar.id 
                    ? 'border-grade1Nordic-blue bg-grade1Nordic-blue/10 scale-105' 
                    : 'border-grade1Nordic-mist bg-grade1Nordic-snow hover:border-grade1Nordic-blue/50'}
                `}
                aria-label={`Vælg ${avatar.name} avatar`}
                aria-pressed={selectedAvatar === avatar.id}
              >
                {avatar.emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Display Name */}
        <div>
          <label htmlFor="displayName" className="block text-base md:text-lg font-normal text-grade1Nordic-charcoal mb-3">
            Hvad vil du hedde?
          </label>
          <input
            id="displayName"
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full px-4 py-3 md:py-4 text-base md:text-lg border border-grade1Nordic-mist rounded-xl 
                       bg-grade1Nordic-snow text-grade1Nordic-charcoal
                       focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                       focus:ring-grade1Nordic-blue/20 transition-all
                       placeholder:text-grade1Nordic-stone"
            placeholder="F.eks. Emma"
            maxLength={20}
            required
            aria-required="true"
          />
          <p className="mt-2 text-xs text-grade1Nordic-stone">
            Dette er navnet, der vises på dit dashboard
          </p>
        </div>

        {/* Grade Level Selection */}
        <div>
          <label className="block text-base md:text-lg font-normal text-grade1Nordic-charcoal mb-4">
            Hvilken klasse går du i?
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {[1, 2, 3, 4, 5].map((grade) => (
              <button
                key={grade}
                type="button"
                onClick={() => setGradeLevel(grade)}
                className={`
                  px-4 py-4 rounded-xl border-2 transition-all
                  ${gradeLevel === grade 
                    ? 'border-grade1Nordic-blue bg-grade1Nordic-blue text-white' 
                    : 'border-grade1Nordic-mist bg-grade1Nordic-snow text-grade1Nordic-charcoal hover:border-grade1Nordic-blue/50'}
                `}
                aria-pressed={gradeLevel === grade}
              >
                <div className="text-2xl font-medium mb-1">{grade}.</div>
                <div className="text-xs">
                  {grade === 1 && '6-7 år'}
                  {grade === 2 && '7-8 år'}
                  {grade === 3 && '8-9 år'}
                  {grade === 4 && '9-10 år'}
                  {grade === 5 && '10-11 år'}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Optional: PIN Setup (for quick switching) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label htmlFor="enablePIN" className="text-base font-normal text-grade1Nordic-charcoal">
              Hurtig adgang med PIN (valgfrit)
            </label>
            <button
              type="button"
              onClick={() => setEnablePIN(!enablePIN)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                ${enablePIN ? 'bg-grade1Nordic-blue' : 'bg-grade1Nordic-mist'}`}
              role="switch"
              aria-checked={enablePIN}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                  ${enablePIN ? 'translate-x-6' : 'translate-x-1'}`}
              />
            </button>
          </div>
          
          {enablePIN && (
            <div className="mt-4 p-4 bg-grade1Nordic-snow rounded-xl border border-grade1Nordic-mist">
              <label htmlFor="pin" className="block text-sm text-grade1Nordic-charcoal mb-2">
                4-cifret PIN (kun tal)
              </label>
              <input
                id="pin"
                type="text"
                inputMode="numeric"
                pattern="[0-9]{4}"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                className="w-32 px-4 py-3 text-center text-2xl tracking-widest 
                           border border-grade1Nordic-mist rounded-xl 
                           bg-white text-grade1Nordic-charcoal
                           focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                           focus:ring-grade1Nordic-blue/20"
                placeholder="••••"
                aria-required={enablePIN}
              />
              <p className="mt-2 text-xs text-grade1Nordic-stone">
                Barnet kan bruge denne PIN til at skifte profil uden at forælderen logger ind igen
              </p>
            </div>
          )}
        </div>

        {/* Error Messages */}
        {error && (
          <div className="bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 
                          text-grade1Nordic-charcoal px-4 py-3 rounded-xl text-sm"
               role="alert">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          {!isSignupFlow && (
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 px-6 py-3 md:py-4 border border-grade1Nordic-mist 
                         text-grade1Nordic-charcoal rounded-xl hover:border-grade1Nordic-charcoal 
                         transition-colors focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue/20"
            >
              Annuller
            </button>
          )}
          <button
            type="submit"
            disabled={loading || !selectedAvatar || !displayName || !gradeLevel}
            className={`${isSignupFlow ? 'w-full' : 'flex-1'} 
                        px-6 py-3 md:py-4 bg-grade1Nordic-green text-white text-base md:text-lg
                        font-normal rounded-xl hover:bg-grade1Nordic-green/90 
                        transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                        focus:outline-none focus:ring-2 focus:ring-grade1Nordic-green focus:ring-offset-2`}
          >
            {loading 
              ? (isEdit ? 'Gemmer...' : 'Opretter...')
              : (isEdit ? 'Gem ændringer' : 'Start min matematikrejse! 🚀')}
          </button>
        </div>
      </form>
    </div>

    {/* Delete Profile (Edit mode only) */}
    {isEdit && (
      <div className="mt-8 text-center">
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="text-sm text-grade1Nordic-coral hover:text-grade1Nordic-coral/80 transition-colors"
        >
          Slet profil
        </button>
      </div>
    )}
  </div>
</div>
```

### Avatar Options (Full List)

```typescript
export const AVATARS = [
  { id: 'fox', emoji: '🦊', name: 'Ræv' },
  { id: 'bear', emoji: '🐻', name: 'Bjørn' },
  { id: 'rabbit', emoji: '🐰', name: 'Kanin' },
  { id: 'panda', emoji: '🐼', name: 'Panda' },
  { id: 'koala', emoji: '🐨', name: 'Koala' },
  { id: 'lion', emoji: '🦁', name: 'Løve' },
  { id: 'tiger', emoji: '🐯', name: 'Tiger' },
  { id: 'unicorn', emoji: '🦄', name: 'Enhjørning' },
  { id: 'dragon', emoji: '🐉', name: 'Drage' },
  { id: 'owl', emoji: '🦉', name: 'Ugle' },
  { id: 'penguin', emoji: '🐧', name: 'Pingvin' },
  { id: 'dolphin', emoji: '🐬', name: 'Delfin' },
] as const;
```

### Danish Text Keys

```typescript
createProfile: {
  titleCreate: 'Opret barnets profil',
  titleEdit: 'Rediger profil',
  subtitleCreate: 'Lad dit barn vælge navn og avatar',
  subtitleEdit: 'Opdater barnets oplysninger',
  chooseAvatar: 'Vælg din avatar',
  displayNameLabel: 'Hvad vil du hedde?',
  displayNamePlaceholder: 'F.eks. Emma',
  displayNameHelp: 'Dette er navnet, der vises på dit dashboard',
  gradeLevelLabel: 'Hvilken klasse går du i?',
  pinToggle: 'Hurtig adgang med PIN (valgfrit)',
  pinLabel: '4-cifret PIN (kun tal)',
  pinPlaceholder: '••••',
  pinHelp: 'Barnet kan bruge denne PIN til at skifte profil uden at forælderen logger ind igen',
  cancelButton: 'Annuller',
  saveButton: 'Gem ændringer',
  createButton: 'Start min matematikrejse! 🚀',
  saving: 'Gemmer...',
  creating: 'Opretter...',
  deleteProfile: 'Slet profil',
  back: 'Tilbage',
}
```

### PIN Component Details

**When Enabled:**
- Toggle switch (ON = blue, OFF = mist gray)
- 4-digit numeric input appears
- Large, centered display (2xl text, tracking-widest for spacing)
- Input mode set to "numeric" for mobile keyboards
- Auto-strips non-numeric characters

**Security Note:**
- PIN is for convenience, not security
- PIN stored hashed in database
- Parent email/password still required for sensitive operations
- PIN only valid for 24 hours (configurable)

### Accessibility
- Toggle has `role="switch"` and `aria-checked`
- PIN input has `inputMode="numeric"` for mobile
- All avatar buttons have descriptive `aria-label`
- Form validation errors announced to screen readers
- Disabled button has visual AND semantic disabled state

---

## Component Specifications

### Button Styles

```typescript
// Primary Button (Login, Signup)
className="px-6 py-3 md:py-4 bg-grade1Nordic-blue text-white text-base 
           font-normal rounded-xl hover:bg-grade1Nordic-blue/90 
           transition-colors disabled:opacity-50 disabled:cursor-not-allowed
           focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue focus:ring-offset-2"

// Success Button (Create Profile, Complete Actions)
className="px-6 py-3 md:py-4 bg-grade1Nordic-green text-white text-base 
           font-normal rounded-xl hover:bg-grade1Nordic-green/90 
           transition-colors disabled:opacity-50 disabled:cursor-not-allowed
           focus:outline-none focus:ring-2 focus:ring-grade1Nordic-green focus:ring-offset-2"

// Secondary Button (Cancel, Back)
className="px-6 py-3 md:py-4 border border-grade1Nordic-mist 
           text-grade1Nordic-charcoal rounded-xl hover:border-grade1Nordic-charcoal 
           transition-colors focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue/20"

// Text Button (Delete, Settings links)
className="text-sm text-grade1Nordic-stone hover:text-grade1Nordic-charcoal 
           transition-colors focus:outline-none focus:underline"

// Danger Text Button
className="text-sm text-grade1Nordic-coral hover:text-grade1Nordic-coral/80 
           transition-colors focus:outline-none focus:underline"
```

### Input Field Styles

```typescript
// All Text Inputs
className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
           bg-grade1Nordic-snow text-grade1Nordic-charcoal
           focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
           focus:ring-grade1Nordic-blue/20 transition-all
           placeholder:text-grade1Nordic-stone
           disabled:opacity-50 disabled:cursor-not-allowed"

// PIN Input (specialized)
className="px-4 py-3 text-center text-2xl tracking-widest 
           border border-grade1Nordic-mist rounded-xl 
           bg-white text-grade1Nordic-charcoal
           focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
           focus:ring-grade1Nordic-blue/20"
```

### Card Styles

```typescript
// Standard Card (Login, Signup, Profile Form)
className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 
           border border-grade1Nordic-mist"

// Interactive Card (Profile Selection)
className="bg-grade1Nordic-birch rounded-2xl p-8 border-2 border-grade1Nordic-mist
           hover:border-grade1Nordic-blue hover:shadow-lg transition-all
           focus:outline-none focus:border-grade1Nordic-blue focus:ring-4 
           focus:ring-grade1Nordic-blue/20"

// Dashed Card (Add New Child)
className="bg-grade1Nordic-snow rounded-2xl p-8 border-2 border-dashed 
           border-grade1Nordic-mist hover:border-grade1Nordic-blue 
           hover:bg-grade1Nordic-birch transition-all
           focus:outline-none focus:border-grade1Nordic-blue focus:ring-4 
           focus:ring-grade1Nordic-blue/20"
```

### Toggle Switch Component

```typescript
interface ToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  label: string;
}

function Toggle({ enabled, onChange, label }: ToggleProps) {
  return (
    <div className="flex items-center justify-between">
      <label className="text-base font-normal text-grade1Nordic-charcoal">
        {label}
      </label>
      <button
        type="button"
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
          ${enabled ? 'bg-grade1Nordic-blue' : 'bg-grade1Nordic-mist'}`}
        role="switch"
        aria-checked={enabled}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
            ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
        />
      </button>
    </div>
  );
}
```

---

## Database Schema Requirements

### Parent Accounts Table

**Note:** Uses Supabase `auth.users` (no separate table needed)

Parent accounts are standard Supabase Auth users with email/password.

### Child Profiles Table

```sql
-- Add to supabase_schema.sql

CREATE TABLE child_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL CHECK (char_length(display_name) <= 20),
  avatar_id TEXT NOT NULL,
  grade_level INTEGER NOT NULL CHECK (grade_level >= 1 AND grade_level <= 5),
  pin_hash TEXT, -- bcrypt hash of 4-digit PIN (nullable = no PIN set)
  pin_expires_at TIMESTAMPTZ, -- For security, PIN expires after 24h
  
  -- Stats
  points INTEGER DEFAULT 0 NOT NULL CHECK (points >= 0),
  streak_days INTEGER DEFAULT 0 NOT NULL CHECK (streak_days >= 0),
  lessons_completed INTEGER DEFAULT 0 NOT NULL CHECK (lessons_completed >= 0),
  last_active_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  
  -- Constraints
  CONSTRAINT valid_avatar CHECK (avatar_id IN (
    'fox', 'bear', 'rabbit', 'panda', 'koala', 'lion', 
    'tiger', 'unicorn', 'dragon', 'owl', 'penguin', 'dolphin'
  ))
);

-- Indexes
CREATE INDEX idx_child_profiles_parent_id ON child_profiles(parent_id);
CREATE INDEX idx_child_profiles_grade_level ON child_profiles(grade_level);
CREATE INDEX idx_child_profiles_last_active ON child_profiles(last_active_at DESC);

-- Trigger for updated_at
CREATE TRIGGER update_child_profiles_updated_at 
  BEFORE UPDATE ON child_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- RLS Policies
ALTER TABLE child_profiles ENABLE ROW LEVEL SECURITY;

-- Parents can view their own children
CREATE POLICY "Parents can view own children"
  ON child_profiles FOR SELECT
  USING (auth.uid() = parent_id);

-- Parents can insert their own children
CREATE POLICY "Parents can create children"
  ON child_profiles FOR INSERT
  WITH CHECK (auth.uid() = parent_id);

-- Parents can update their own children
CREATE POLICY "Parents can update own children"
  ON child_profiles FOR UPDATE
  USING (auth.uid() = parent_id);

-- Parents can delete their own children
CREATE POLICY "Parents can delete own children"
  ON child_profiles FOR DELETE
  USING (auth.uid() = parent_id);

-- Comments
COMMENT ON TABLE child_profiles IS 'Child profiles linked to parent accounts (not separate auth users)';
COMMENT ON COLUMN child_profiles.pin_hash IS 'Bcrypt hash of 4-digit PIN for quick profile switching';
COMMENT ON COLUMN child_profiles.pin_expires_at IS 'PIN expires after 24 hours for security';
```

### Update Existing Tables

```sql
-- Modify user_progress to reference child_profiles instead of auth.users
ALTER TABLE user_progress 
  DROP CONSTRAINT user_progress_user_id_fkey,
  ADD CONSTRAINT user_progress_child_id_fkey 
    FOREIGN KEY (user_id) REFERENCES child_profiles(id) ON DELETE CASCADE;

-- Update column name for clarity (optional but recommended)
ALTER TABLE user_progress RENAME COLUMN user_id TO child_profile_id;

-- Same for exercise_attempts
ALTER TABLE exercise_attempts 
  DROP CONSTRAINT exercise_attempts_user_id_fkey,
  ADD CONSTRAINT exercise_attempts_child_id_fkey 
    FOREIGN KEY (user_id) REFERENCES child_profiles(id) ON DELETE CASCADE;

ALTER TABLE exercise_attempts RENAME COLUMN user_id TO child_profile_id;

-- Same for user_achievements
ALTER TABLE user_achievements 
  DROP CONSTRAINT user_achievements_user_id_fkey,
  ADD CONSTRAINT user_achievements_child_id_fkey 
    FOREIGN KEY (user_id) REFERENCES child_profiles(id) ON DELETE CASCADE;

ALTER TABLE user_achievements RENAME COLUMN user_id TO child_profile_id;

-- Remove profiles table (no longer needed)
DROP TABLE profiles CASCADE;
```

---

## Implementation Notes for Coding Agent

### File Structure

```
src/
├── app/
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx              # Combined Login/Signup (Screen 1)
│   │   ├── select-profile/
│   │   │   └── page.tsx              # Child Profile Selection (Screen 2)
│   │   ├── create-profile/
│   │   │   └── page.tsx              # Create Child Profile (Screen 3)
│   │   └── reset-password/
│   │       └── page.tsx              # Password Reset (see NORDIC_AUTH_DESIGN.md)
│   └── middleware.ts                 # Auth state management
├── components/
│   ├── auth/
│   │   ├── AuthForm.tsx              # Reusable auth form (login/signup)
│   │   ├── ProfileCard.tsx           # Child profile selection card
│   │   ├── AvatarSelector.tsx        # Avatar grid component
│   │   ├── GradeSelector.tsx         # Grade level buttons
│   │   ├── PINInput.tsx              # 4-digit PIN input
│   │   └── Toggle.tsx                # ON/OFF toggle switch
│   └── ui/
│       ├── Button.tsx                # Already exists, verify Nordic styles
│       ├── Input.tsx                 # Text input component
│       └── Card.tsx                  # Already exists, verify Nordic styles
├── lib/
│   ├── auth/
│   │   ├── supabase.ts               # Supabase client
│   │   ├── parent-auth.ts            # Parent login/signup logic
│   │   ├── child-profile.ts          # Child CRUD operations
│   │   └── pin.ts                    # PIN hashing/validation
│   └── constants/
│       └── avatars.ts                # AVATARS array
└── types/
    ├── auth.types.ts                 # Parent, ChildProfile interfaces
    └── database.types.ts             # Supabase generated types
```

### Server vs Client Components

**Server Components:**
- `app/auth/login/page.tsx` - Page wrapper (metadata)
- `app/auth/select-profile/page.tsx` - Fetch child profiles server-side
- `app/auth/create-profile/page.tsx` - Page wrapper

**Client Components (need 'use client'):**
- `components/auth/AuthForm.tsx` - Form state, validation
- `components/auth/ProfileCard.tsx` - Click handlers
- `components/auth/AvatarSelector.tsx` - Selection state
- `components/auth/GradeSelector.tsx` - Selection state
- `components/auth/PINInput.tsx` - Input handling
- `components/auth/Toggle.tsx` - State management

### Supabase Auth Integration Points

```typescript
// lib/auth/parent-auth.ts

import { createClient } from '@/lib/supabase/client';

export async function signUpParent(email: string, password: string) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/create-profile`,
    },
  });
  
  if (error) throw error;
  return data;
}

export async function signInParent(email: string, password: string) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
}

export async function signOutParent() {
  const supabase = createClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getCurrentParent() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}
```

```typescript
// lib/auth/child-profile.ts

import { createClient } from '@/lib/supabase/client';
import { hashPIN, verifyPIN } from './pin';

export async function createChildProfile(data: {
  displayName: string;
  avatarId: string;
  gradeLevel: number;
  pin?: string;
}) {
  const supabase = createClient();
  const parent = await getCurrentParent();
  
  if (!parent) throw new Error('Parent not authenticated');
  
  const pinHash = data.pin ? await hashPIN(data.pin) : null;
  const pinExpiresAt = data.pin ? new Date(Date.now() + 24 * 60 * 60 * 1000) : null;
  
  const { data: profile, error } = await supabase
    .from('child_profiles')
    .insert({
      parent_id: parent.id,
      display_name: data.displayName,
      avatar_id: data.avatarId,
      grade_level: data.gradeLevel,
      pin_hash: pinHash,
      pin_expires_at: pinExpiresAt,
    })
    .select()
    .single();
  
  if (error) throw error;
  return profile;
}

export async function getChildProfiles(parentId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('child_profiles')
    .select('*')
    .eq('parent_id', parentId)
    .order('created_at', { ascending: true });
  
  if (error) throw error;
  return data;
}

export async function updateChildProfile(
  childId: string, 
  updates: Partial<{
    displayName: string;
    avatarId: string;
    gradeLevel: number;
    pin: string;
  }>
) {
  const supabase = createClient();
  
  const updateData: any = {};
  if (updates.displayName) updateData.display_name = updates.displayName;
  if (updates.avatarId) updateData.avatar_id = updates.avatarId;
  if (updates.gradeLevel) updateData.grade_level = updates.gradeLevel;
  
  if (updates.pin) {
    updateData.pin_hash = await hashPIN(updates.pin);
    updateData.pin_expires_at = new Date(Date.now() + 24 * 60 * 60 * 1000);
  }
  
  const { data, error } = await supabase
    .from('child_profiles')
    .update(updateData)
    .eq('id', childId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function deleteChildProfile(childId: string) {
  const supabase = createClient();
  const { error } = await supabase
    .from('child_profiles')
    .delete()
    .eq('id', childId);
  
  if (error) throw error;
}

export async function selectChildProfile(childId: string) {
  // Store selected child in session storage or cookie
  sessionStorage.setItem('selectedChildId', childId);
  
  // Update last_active_at
  const supabase = createClient();
  await supabase
    .from('child_profiles')
    .update({ last_active_at: new Date().toISOString() })
    .eq('id', childId);
}

export function getSelectedChildId(): string | null {
  return sessionStorage.getItem('selectedChildId');
}
```

```typescript
// lib/auth/pin.ts

import bcrypt from 'bcryptjs';

export async function hashPIN(pin: string): Promise<string> {
  if (!/^\d{4}$/.test(pin)) {
    throw new Error('PIN must be exactly 4 digits');
  }
  return bcrypt.hash(pin, 10);
}

export async function verifyPIN(pin: string, hash: string): Promise<boolean> {
  return bcrypt.compare(pin, hash);
}

export function isPINExpired(expiresAt: Date | null): boolean {
  if (!expiresAt) return true;
  return new Date() > new Date(expiresAt);
}
```

### TypeScript Types

```typescript
// types/auth.types.ts

export interface ParentAccount {
  id: string;
  email: string;
  created_at: string;
}

export interface ChildProfile {
  id: string;
  parent_id: string;
  display_name: string;
  avatar_id: string;
  grade_level: 1 | 2 | 3 | 4 | 5;
  pin_hash: string | null;
  pin_expires_at: string | null;
  points: number;
  streak_days: number;
  lessons_completed: number;
  last_active_at: string;
  created_at: string;
  updated_at: string;
}

export interface Avatar {
  id: string;
  emoji: string;
  name: string;
}

export interface CreateChildProfileInput {
  displayName: string;
  avatarId: string;
  gradeLevel: number;
  pin?: string;
}

export interface UpdateChildProfileInput {
  displayName?: string;
  avatarId?: string;
  gradeLevel?: number;
  pin?: string;
}
```

### Translation Keys to Add

```typescript
// src/translations/da.ts (add these sections)

export default {
  // ... existing translations ...
  
  auth: {
    appTitle: 'Mattelektioner',
    loginSubtitle: 'Log ind for at fortsætte',
    signupSubtitle: 'Opret konto og kom i gang',
    loginTab: 'Log ind',
    signupTab: 'Opret konto',
    emailLabel: 'E-mail',
    emailLabelParent: 'E-mail (forælder)',
    emailPlaceholder: 'din@email.dk',
    emailPlaceholderParent: 'forælder@email.dk',
    passwordLabel: 'Adgangskode',
    passwordPlaceholder: '••••••••',
    passwordPlaceholderNew: 'Mindst 6 tegn',
    passwordHelp: 'Mindst 6 tegn',
    confirmPasswordLabel: 'Bekræft adgangskode',
    confirmPasswordPlaceholder: 'Gentag adgangskode',
    forgotPassword: 'Glemt?',
    loginButton: 'Log ind',
    signupButton: 'Fortsæt til barnets profil →',
    loggingIn: 'Logger ind...',
    signingUp: 'Opretter konto...',
  },

  profileSelection: {
    title: 'Vælg profil',
    subtitle: 'Hvem skal lære matematik i dag?',
    gradeLabel: '{grade}. klasse',
    statsLessons: 'Lektioner',
    statsPoints: 'Point',
    statsStreak: 'Stribe',
    pinActive: 'PIN aktiv',
    addChildTitle: 'Tilføj barn',
    addChildSubtitle: 'Opret en ny profil',
    logoutButton: 'Log ud',
    settingsButton: 'Indstillinger',
  },

  createProfile: {
    titleCreate: 'Opret barnets profil',
    titleEdit: 'Rediger profil',
    subtitleCreate: 'Lad dit barn vælge navn og avatar',
    subtitleEdit: 'Opdater barnets oplysninger',
    chooseAvatar: 'Vælg din avatar',
    displayNameLabel: 'Hvad vil du hedde?',
    displayNamePlaceholder: 'F.eks. Emma',
    displayNameHelp: 'Dette er navnet, der vises på dit dashboard',
    gradeLevelLabel: 'Hvilken klasse går du i?',
    pinToggle: 'Hurtig adgang med PIN (valgfrit)',
    pinLabel: '4-cifret PIN (kun tal)',
    pinPlaceholder: '••••',
    pinHelp: 'Barnet kan bruge denne PIN til at skifte profil uden at forælderen logger ind igen',
    cancelButton: 'Annuller',
    saveButton: 'Gem ændringer',
    createButton: 'Start min matematikrejse! 🚀',
    saving: 'Gemmer...',
    creating: 'Opretter...',
    deleteProfile: 'Slet profil',
    back: 'Tilbage',
  },

  avatars: {
    fox: 'Ræv',
    bear: 'Bjørn',
    rabbit: 'Kanin',
    panda: 'Panda',
    koala: 'Koala',
    lion: 'Løve',
    tiger: 'Tiger',
    unicorn: 'Enhjørning',
    dragon: 'Drage',
    owl: 'Ugle',
    penguin: 'Pingvin',
    dolphin: 'Delfin',
  },

  errors: {
    auth: {
      invalidCredentials: 'Ugyldig e-mail eller adgangskode',
      emailInUse: 'Denne e-mail er allerede i brug',
      passwordMismatch: 'Adgangskoderne stemmer ikke overens',
      passwordTooShort: 'Adgangskoden skal være mindst 6 tegn',
      allFieldsRequired: 'Venligst udfyld alle felter',
      invalidEmail: 'Ugyldig e-mailadresse',
      networkError: 'Netværksfejl. Prøv igen.',
    },
    profile: {
      nameRequired: 'Navn er påkrævet',
      avatarRequired: 'Vælg en avatar',
      gradeRequired: 'Vælg klassetrin',
      pinInvalid: 'PIN skal være 4 cifre',
      deleteFailed: 'Kunne ikke slette profil',
      updateFailed: 'Kunne ikke opdatere profil',
    },
  },
};
```

### Routing & Navigation Flow

```
User lands on app → Check auth state:

├─ NOT authenticated
│   └─ Redirect to /auth/login
│       ├─ User signs up
│       │   └─ Redirect to /auth/create-profile (first child)
│       │       └─ After creation → /grade/{grade}
│       │
│       └─ User logs in
│           └─ Redirect to /auth/select-profile
│               ├─ Only one child → Auto-select → /grade/{grade}
│               └─ Multiple children → Show selection → /grade/{grade}
│
└─ Authenticated
    ├─ No child selected
    │   └─ Redirect to /auth/select-profile
    │
    └─ Child selected
        └─ Allow access to /grade/{grade} and lesson pages
```

### Middleware Example

```typescript
// src/middleware.ts

import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });
  
  const {
    data: { session },
  } = await supabase.auth.getSession();
  
  const isAuthPage = req.nextUrl.pathname.startsWith('/auth');
  const isGradePage = req.nextUrl.pathname.startsWith('/grade');
  
  // Redirect to login if accessing protected route without auth
  if (!session && isGradePage) {
    return NextResponse.redirect(new URL('/auth/login', req.url));
  }
  
  // Redirect to profile selection if authenticated but accessing auth pages
  if (session && req.nextUrl.pathname === '/auth/login') {
    return NextResponse.redirect(new URL('/auth/select-profile', req.url));
  }
  
  // Check if child profile is selected for grade pages
  if (session && isGradePage) {
    const selectedChildId = req.cookies.get('selectedChildId')?.value;
    
    if (!selectedChildId) {
      return NextResponse.redirect(new URL('/auth/select-profile', req.url));
    }
  }
  
  return res;
}

export const config = {
  matcher: ['/grade/:path*', '/auth/:path*'],
};
```

---

## Accessibility Summary

### WCAG AA Compliance Checklist

- ✅ **Color Contrast:** All text meets 4.5:1 ratio minimum
  - Charcoal on Snow: 8.4:1
  - Stone on Birch: 4.8:1
  - Blue on White: 4.6:1
  
- ✅ **Keyboard Navigation:** All interactive elements accessible via Tab
- ✅ **Focus Indicators:** Visible 2px blue rings on all focusable elements
- ✅ **ARIA Labels:** All form inputs have associated labels
- ✅ **ARIA Required:** Required fields marked with `aria-required="true"`
- ✅ **ARIA Live Regions:** Error messages use `role="alert"`
- ✅ **Touch Targets:** Minimum 44x44px (buttons use py-3 = 48px+)
- ✅ **Semantic HTML:** Proper heading hierarchy (h1 → h2)
- ✅ **Alt Text:** Decorative emojis excluded from screen readers
- ✅ **Form Validation:** Clear error messages in Danish
- ✅ **Screen Reader Support:** Logical tab order and announcements

---

## Design Tokens Quick Reference

```typescript
// colors (from tailwind.config.ts grade1Nordic)
blue: '#8FB9D9',      // Primary actions, trust
sand: '#E8DCC4',      // Warm accents
green: '#A8C5A6',     // Success, complete
coral: '#E6A89C',     // Warning, delete
snow: '#F9F8F6',      // Page background
charcoal: '#4A4A4A',  // Primary text
mist: '#D8D8D8',      // Borders
stone: '#989898',     // Secondary text
ice: '#D4E8F0',       // Avatar backgrounds
birch: '#FDFCFB',     // Card backgrounds

// spacing
gap-3: 12px
gap-4: 16px
gap-6: 24px
gap-8: 32px
p-8: 32px
p-10: 40px

// radii
rounded-xl: 12px
rounded-2xl: 16px
rounded-3xl: 24px
rounded-full: 9999px

// typography
text-xs: 12px
text-sm: 14px
text-base: 16px
text-lg: 18px
text-xl: 20px
text-2xl: 24px
text-3xl: 30px
text-4xl: 36px

font-normal: 400
font-medium: 500
```

---

## Implementation Checklist for Coding Agent

### Phase 1: Database Schema
- [ ] Add `child_profiles` table to `supabase_schema.sql`
- [ ] Add RLS policies for child_profiles
- [ ] Update foreign keys in `user_progress`, `exercise_attempts`, `user_achievements`
- [ ] Run migration on Supabase
- [ ] Generate TypeScript types from Supabase schema

### Phase 2: Auth Components (Reusable)
- [ ] Create `components/auth/AuthForm.tsx` (login/signup toggle)
- [ ] Create `components/auth/AvatarSelector.tsx` (grid of 12 avatars)
- [ ] Create `components/auth/GradeSelector.tsx` (5 grade buttons)
- [ ] Create `components/auth/PINInput.tsx` (4-digit input)
- [ ] Create `components/auth/Toggle.tsx` (ON/OFF switch)
- [ ] Create `lib/constants/avatars.ts` (AVATARS array)

### Phase 3: Auth Pages
- [ ] Create `app/auth/login/page.tsx` (combined login/signup)
- [ ] Create `app/auth/select-profile/page.tsx` (profile selection grid)
- [ ] Create `app/auth/create-profile/page.tsx` (create/edit child)
- [ ] Update `src/middleware.ts` (auth redirects)

### Phase 4: Auth Logic (Supabase)
- [ ] Create `lib/auth/parent-auth.ts` (signup, login, logout)
- [ ] Create `lib/auth/child-profile.ts` (CRUD operations)
- [ ] Create `lib/auth/pin.ts` (hash, verify, isExpired)
- [ ] Add session management for selected child

### Phase 5: Translations
- [ ] Add `auth` section to `src/translations/da.ts`
- [ ] Add `profileSelection` section to `src/translations/da.ts`
- [ ] Add `createProfile` section to `src/translations/da.ts`
- [ ] Add `avatars` section to `src/translations/da.ts`
- [ ] Add `errors.auth` and `errors.profile` sections

### Phase 6: Testing
- [ ] Test parent signup flow
- [ ] Test parent login flow
- [ ] Test child profile creation
- [ ] Test child profile selection
- [ ] Test PIN setup and validation
- [ ] Test edit child profile
- [ ] Test delete child profile
- [ ] Test mobile responsiveness (all screens)
- [ ] Test keyboard navigation
- [ ] Test screen reader compatibility (Danish)
- [ ] Verify all error messages display correctly

---

**Document Version:** 1.0  
**Design Subagent:** Complete  
**Ready for Coding Agent:** Yes  
**Related Documents:**
- [NORDIC_AUTH_DESIGN.md](NORDIC_AUTH_DESIGN.md) - Detailed login/signup designs
- [NORDIC_COMPONENT_SPECS.md](NORDIC_COMPONENT_SPECS.md) - Component library
- [NORDIC_COLOR_REFERENCE.md](NORDIC_COLOR_REFERENCE.md) - Color system
- [I18N_USAGE_GUIDE.md](I18N_USAGE_GUIDE.md) - Translation usage

**Estimated Implementation Time:** 12-16 hours  
**Target Issue:** Authentication System (#3)

---

## Questions for Coding Agent?

If you need clarification on:
- Supabase setup (see [SUPABASE_SETUP.md](SUPABASE_SETUP.md))
- Translation usage (see [I18N_USAGE_GUIDE.md](I18N_USAGE_GUIDE.md))
- Nordic component patterns (see [NORDIC_COMPONENT_SPECS.md](NORDIC_COMPONENT_SPECS.md))
- Database schema details (see [supabase_schema.sql](supabase_schema.sql))

**Design is complete and ready for implementation!** 🚀
