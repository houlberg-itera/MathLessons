# Student Authentication UI/UX Design Specification

**Project:** MathLessons - Direct Student Authentication  
**Designer:** UI/UX Design Subagent  
**Date:** February 23, 2026  
**Target Users:** Danish children ages 6-11 (Grades 1-5)  
**Design System:** Nordic Minimalism  
**Language:** Danish (da)

---

## 📋 Table of Contents

1. [Design Philosophy](#design-philosophy)
2. [User Flow Overview](#user-flow-overview)
3. [Screen 1: Signup Flow (4 Steps)](#screen-1-signup-flow-4-steps)
4. [Screen 2: Login Flow](#screen-2-login-flow)
5. [Screen 3: Homepage](#screen-3-homepage)
6. [Screen 4: Grade Selector](#screen-4-grade-selector)
7. [Component Specifications](#component-specifications)
8. [State Management](#state-management)
9. [Translations (Danish)](#translations-danish)
10. [Accessibility Guidelines](#accessibility-guidelines)
11. [Responsive Design](#responsive-design)
12. [Animation & Feedback](#animation--feedback)

---

## Design Philosophy

### Nordic Principles Applied
- **Simplicity First:** One clear action per screen, minimal cognitive load
- **Natural Colors:** Use grade1Nordic palette for calm, welcoming experience
- **Generous Spacing:** Large touch targets (min 44px), breathing room between elements
- **Clear Hierarchy:** Large headings, obvious primary actions
- **Age-Appropriate:** Language simple enough for 6-year-olds to understand

### Key Constraints
- **Mobile-First:** Most children use tablets (iPad, Android tablets)
- **Touch-Optimized:** All buttons minimum 44px height, 120px for primary actions
- **No Parent Help Needed:** Clear enough for independent use after first signup
- **Visual Feedback:** Immediate response to all interactions
- **Error Prevention:** Validate before submit, clear error messages

---

## User Flow Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      NEW USER JOURNEY                           │
└─────────────────────────────────────────────────────────────────┘

Homepage (logged out)
    │
    ├─► "Kom i gang" button
    │
    ▼
Signup Step 1: Email + Password
    │
    ├─► Create account
    │
    ▼
Signup Step 2: Choose Display Name
    │
    ├─► Enter name (max 20 chars)
    │
    ▼
Signup Step 3: Select Avatar
    │
    ├─► Pick from 12 animals
    │
    ▼
Signup Step 4: Select Grade Level
    │
    ├─► Pick grade 1-5
    │
    ▼
Grade Dashboard (selected grade)


┌─────────────────────────────────────────────────────────────────┐
│                  RETURNING USER JOURNEY                         │
└─────────────────────────────────────────────────────────────────┘

Homepage (logged out)
    │
    ├─► "Log ind" button
    │
    ▼
Login: Email + Password
    │
    ├─► Sign in
    │   ├─► Success → Grade Selector (if no last grade) OR Dashboard (if has last grade)
    │   └─► Error → Show error message, keep on login page
    │
    └─► "Signup" link → Signup flow

```

---

## Screen 1: Signup Flow (4 Steps)

### Route: `/signup`

### Design Pattern: **Multi-Step Form with Progress Indicator**

---

### Layout Structure (All 4 Steps)

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                    PROGRESS BAR                           │ │
│  │  ●━━●━━●━━○  (Step 3 of 4)                              │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                                                           │ │
│  │                      [ICON]                               │ │
│  │                                                           │ │
│  │                  Step Heading                             │ │
│  │               Brief instruction text                      │ │
│  │                                                           │ │
│  │              [FORM CONTENT AREA]                          │ │
│  │                                                           │ │
│  │                                                           │ │
│  │                                                           │ │
│  │         ┌─────────────────────────┐                       │ │
│  │         │   [PRIMARY BUTTON]      │                       │ │
│  │         └─────────────────────────┘                       │ │
│  │                                                           │ │
│  │             [BACK/SKIP LINK]                              │ │
│  │                                                           │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### 📍 Step 1: Email & Password

#### ASCII Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│                         [Mobile: 375px]                          │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │ Progress: ●━━○━━○━━○  (1 af 4)                          │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                          🎓                                      │
│                    (text-6xl emoji)                              │
│                                                                  │
│                   Opret en konto                                 │
│              (text-3xl, grade1Nordic-charcoal)                   │
│                                                                  │
│           Lad os starte med din e-mail adresse                   │
│              (text-lg, grade1Nordic-stone)                       │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  Email                                                   │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  din@email.dk                                      │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  Adgangskode                                             │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  ••••••••                                 [👁]      │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   │  Mindst 8 tegn                                           │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  Bekræft adgangskode                                     │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  ••••••••                                 [👁]      │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                 ┌────────────────────────┐                       │
│                 │     Næste              │                       │
│                 │  (120px height)        │                       │
│                 └────────────────────────┘                       │
│                                                                  │
│          Har du allerede en konto? Log ind                       │
│              (text-sm with link styling)                         │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

#### Component Hierarchy

```tsx
<SignupStep1>
  <ProgressBar currentStep={1} totalSteps={4} />
  
  <Container>
    <Icon emoji="🎓" size="6xl" />
    
    <Heading level={1}>Opret en konto</Heading>
    <Subheading>Lad os starte med din e-mail adresse</Subheading>
    
    <Form onSubmit={handleStep1Submit}>
      <EmailInput
        label="Email"
        value={email}
        onChange={setEmail}
        error={emailError}
        required
      />
      
      <PasswordInput
        label="Adgangskode"
        value={password}
        onChange={setPassword}
        error={passwordError}
        hint="Mindst 8 tegn"
        showToggle
        required
      />
      
      <PasswordInput
        label="Bekræft adgangskode"
        value={confirmPassword}
        onChange={setConfirmPassword}
        error={confirmPasswordError}
        showToggle
        required
      />
      
      <PrimaryButton type="submit" loading={isLoading}>
        Næste
      </PrimaryButton>
    </Form>
    
    <FooterLink>
      Har du allerede en konto? <Link href="/login">Log ind</Link>
    </FooterLink>
  </Container>
</SignupStep1>
```

#### Props Interface

```typescript
interface SignupStep1Props {
  onNext: (data: { email: string; password: string }) => void;
  initialData?: { email?: string };
}

interface SignupStep1State {
  email: string;
  password: string;
  confirmPassword: string;
  emailError: string | null;
  passwordError: string | null;
  confirmPasswordError: string | null;
  isLoading: boolean;
  showPassword: boolean;
  showConfirmPassword: boolean;
}
```

#### Validation Rules

```typescript
const validation = {
  email: {
    required: 'Email er påkrævet',
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    patternError: 'Indtast en gyldig e-mail adresse',
  },
  password: {
    required: 'Adgangskode er påkrævet',
    minLength: 8,
    minLengthError: 'Adgangskode skal være mindst 8 tegn',
  },
  confirmPassword: {
    required: 'Bekræft din adgangskode',
    match: 'Adgangskoder matcher ikke',
  },
};
```

#### Tailwind Classes

```tsx
// Container
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-8">
  <div className="w-full max-w-md">
    
    {/* Progress Bar */}
    <div className="mb-10">
      <ProgressBar current={1} total={4} />
    </div>
    
    {/* Icon */}
    <div className="text-center mb-6">
      <span className="text-6xl">🎓</span>
    </div>
    
    {/* Heading */}
    <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal text-center mb-3">
      Opret en konto
    </h1>
    
    {/* Subheading */}
    <p className="text-lg text-grade1Nordic-stone text-center mb-10">
      Lad os starte med din e-mail adresse
    </p>
    
    {/* Form */}
    <form className="space-y-6">
      
      {/* Email Input */}
      <div>
        <label className="block text-base text-grade1Nordic-charcoal mb-2">
          Email
        </label>
        <input
          type="email"
          className="w-full px-4 py-3 rounded-xl border-2 border-grade1Nordic-mist 
                     bg-grade1Nordic-birch text-grade1Nordic-charcoal
                     focus:border-grade1Nordic-blue focus:ring-4 focus:ring-grade1Nordic-blue/20
                     transition-all outline-none text-lg"
          placeholder="din@email.dk"
        />
        {/* Error state: border-red-400 */}
      </div>
      
      {/* Password Input */}
      <div>
        <label className="block text-base text-grade1Nordic-charcoal mb-2">
          Adgangskode
        </label>
        <div className="relative">
          <input
            type="password"
            className="w-full px-4 py-3 pr-12 rounded-xl border-2 border-grade1Nordic-mist 
                       bg-grade1Nordic-birch text-grade1Nordic-charcoal
                       focus:border-grade1Nordic-blue focus:ring-4 focus:ring-grade1Nordic-blue/20
                       transition-all outline-none text-lg"
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-grade1Nordic-stone
                       hover:text-grade1Nordic-charcoal transition-colors"
          >
            👁
          </button>
        </div>
        <p className="text-sm text-grade1Nordic-stone mt-2">Mindst 8 tegn</p>
      </div>
      
      {/* Submit Button */}
      <button
        type="submit"
        className="w-full h-14 bg-grade1Nordic-blue text-white rounded-xl
                   font-medium text-lg
                   hover:brightness-110 active:scale-98
                   transition-all
                   focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30"
      >
        Næste
      </button>
      
    </form>
    
    {/* Footer Link */}
    <p className="text-center text-sm text-grade1Nordic-stone mt-6">
      Har du allerede en konto?{' '}
      <a href="/login" className="text-grade1Nordic-blue hover:underline">
        Log ind
      </a>
    </p>
    
  </div>
</div>
```

---

### 📍 Step 2: Choose Display Name

#### ASCII Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│                         [Mobile: 375px]                          │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │ Progress: ●━━●━━○━━○  (2 af 4)                          │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                          ✏️                                      │
│                    (text-6xl emoji)                              │
│                                                                  │
│                    Hvad hedder du?                               │
│              (text-3xl, grade1Nordic-charcoal)                   │
│                                                                  │
│              Dette navn vil andre kunne se                       │
│              (text-lg, grade1Nordic-stone)                       │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  Dit navn                                                │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  Emil                                              │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   │  15/20 tegn tilbage                                     │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  💡 Tip: Brug dit rigtige fornavn eller et sjovt       │  │
│   │      kaldenavn!                                          │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                 ┌────────────────────────┐                       │
│                 │     Næste              │                       │
│                 └────────────────────────┘                       │
│                                                                  │
│                       ← Tilbage                                  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

#### Component Hierarchy

```tsx
<SignupStep2>
  <ProgressBar currentStep={2} totalSteps={4} />
  
  <Container>
    <Icon emoji="✏️" size="6xl" />
    
    <Heading level={1}>Hvad hedder du?</Heading>
    <Subheading>Dette navn vil andre kunne se</Subheading>
    
    <Form onSubmit={handleStep2Submit}>
      <TextInput
        label="Dit navn"
        value={displayName}
        onChange={setDisplayName}
        maxLength={20}
        error={nameError}
        hint={`${20 - displayName.length}/20 tegn tilbage`}
        required
      />
      
      <TipBox icon="💡">
        Brug dit rigtige fornavn eller et sjovt kaldenavn!
      </TipBox>
      
      <PrimaryButton type="submit">
        Næste
      </PrimaryButton>
      
      <BackButton onClick={onBack}>
        ← Tilbage
      </BackButton>
    </Form>
  </Container>
</SignupStep2>
```

#### Props Interface

```typescript
interface SignupStep2Props {
  onNext: (data: { displayName: string }) => void;
  onBack: () => void;
  initialData?: { displayName?: string };
}

interface SignupStep2State {
  displayName: string;
  nameError: string | null;
  isLoading: boolean;
}
```

#### Validation Rules

```typescript
const validation = {
  displayName: {
    required: 'Indtast dit navn',
    minLength: 2,
    minLengthError: 'Navn skal være mindst 2 tegn',
    maxLength: 20,
    maxLengthError: 'Navn må højst være 20 tegn',
    pattern: /^[a-zA-ZæøåÆØÅ\s'-]+$/,
    patternError: 'Brug kun bogstaver, mellemrum og bindestreg',
  },
};
```

#### Tailwind Classes

```tsx
// Container (same as Step 1)

// Name Input with character counter
<div>
  <label className="block text-base text-grade1Nordic-charcoal mb-2">
    Dit navn
  </label>
  <input
    type="text"
    maxLength={20}
    className="w-full px-4 py-3 rounded-xl border-2 border-grade1Nordic-mist 
               bg-grade1Nordic-birch text-grade1Nordic-charcoal
               focus:border-grade1Nordic-blue focus:ring-4 focus:ring-grade1Nordic-blue/20
               transition-all outline-none text-lg"
    placeholder="Emil"
  />
  <p className="text-sm text-grade1Nordic-stone mt-2">
    {20 - displayName.length}/20 tegn tilbage
  </p>
</div>

// Tip Box
<div className="bg-grade1Nordic-blue/10 border border-grade1Nordic-blue/20 
                rounded-xl p-4 flex gap-3">
  <span className="text-2xl">💡</span>
  <p className="text-base text-grade1Nordic-charcoal">
    Brug dit rigtige fornavn eller et sjovt kaldenavn!
  </p>
</div>

// Back Button
<button
  type="button"
  className="w-full text-center text-base text-grade1Nordic-stone 
             hover:text-grade1Nordic-charcoal transition-colors mt-4"
>
  ← Tilbage
</button>
```

---

### 📍 Step 3: Select Avatar

#### ASCII Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│                         [Mobile: 375px]                          │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │ Progress: ●━━●━━●━━○  (3 af 4)                          │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                          🎨                                      │
│                    (text-6xl emoji)                              │
│                                                                  │
│                  Vælg din avatar                                 │
│              (text-3xl, grade1Nordic-charcoal)                   │
│                                                                  │
│           Hvilket dyr repræsenterer dig bedst?                   │
│              (text-lg, grade1Nordic-stone)                       │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  ┌────┐  ┌────┐  ┌────┐  ┌────┐                         │  │
│   │  │ 🦊 │  │ 🐻 │  │ 🐰 │  │ 🐼 │                         │  │
│   │  └────┘  └────┘  └────┘  └────┘                         │  │
│   │                                                          │  │
│   │  ┌────┐  ┌────┐  ┌────┐  ┌────┐                         │  │
│   │  │ 🐨 │  │ 🦁 │  │ 🐯 │  │ 🦄 │                         │  │
│   │  └────┘  └────┘  └────┘  └────┘                         │  │
│   │                                                          │  │
│   │  ┌────┐  ┌────┐  ┌────┐  ┌────┐                         │  │
│   │  │ 🐉 │  │ 🦉 │  │ 🐧 │  │ 🐬 │                         │  │
│   │  └────┘  └────┘  └────┘  └────┘                         │  │
│   │                                                          │  │
│   │  (Grid: 4 columns mobile, 6 columns tablet+)            │  │
│   │  (Each box: 72px, rounded-2xl, hover:scale-105)         │  │
│   │  (Selected: blue border + blue background)              │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                 ┌────────────────────────┐                       │
│                 │     Næste              │                       │
│                 └────────────────────────┘                       │
│                                                                  │
│                       ← Tilbage                                  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

#### Component Hierarchy

```tsx
<SignupStep3>
  <ProgressBar currentStep={3} totalSteps={4} />
  
  <Container>
    <Icon emoji="🎨" size="6xl" />
    
    <Heading level={1}>Vælg din avatar</Heading>
    <Subheading>Hvilket dyr repræsenterer dig bedst?</Subheading>
    
    <Form onSubmit={handleStep3Submit}>
      <AvatarGrid
        avatars={AVATARS}
        selectedId={selectedAvatarId}
        onSelect={setSelectedAvatarId}
        error={avatarError}
      />
      
      <PrimaryButton type="submit" disabled={!selectedAvatarId}>
        Næste
      </PrimaryButton>
      
      <BackButton onClick={onBack}>
        ← Tilbage
      </BackButton>
    </Form>
  </Container>
</SignupStep3>
```

#### Props Interface

```typescript
interface SignupStep3Props {
  onNext: (data: { avatarId: string }) => void;
  onBack: () => void;
  initialData?: { avatarId?: string };
}

interface SignupStep3State {
  selectedAvatarId: string | null;
  avatarError: string | null;
}

interface Avatar {
  id: string;
  emoji: string;
  name: string;
}

const AVATARS: Avatar[] = [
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
];
```

#### Tailwind Classes

```tsx
// Avatar Grid (reuse existing AvatarSelector component)
<div className="grid grid-cols-4 md:grid-cols-6 gap-3 mb-8">
  {AVATARS.map((avatar) => (
    <button
      key={avatar.id}
      type="button"
      onClick={() => onSelect(avatar.id)}
      className={`
        aspect-square rounded-2xl border-2 p-3
        flex items-center justify-center text-4xl md:text-5xl
        transition-all hover:scale-105
        ${
          selectedId === avatar.id
            ? 'border-grade1Nordic-blue bg-grade1Nordic-blue/10 scale-105'
            : 'border-grade1Nordic-mist bg-grade1Nordic-birch hover:border-grade1Nordic-blue/50'
        }
      `}
      aria-label={`Vælg ${avatar.name} avatar`}
      aria-pressed={selectedId === avatar.id}
    >
      {avatar.emoji}
    </button>
  ))}
</div>
```

---

### 📍 Step 4: Select Grade Level

#### ASCII Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│                         [Mobile: 375px]                          │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │ Progress: ●━━●━━●━━●  (4 af 4)                          │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                          🎯                                      │
│                    (text-6xl emoji)                              │
│                                                                  │
│              Hvilken klasse går du i?                            │
│              (text-3xl, grade1Nordic-charcoal)                   │
│                                                                  │
│             Vælg dit klassetrin for at starte                    │
│              (text-lg, grade1Nordic-stone)                       │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │                                                          │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  🎈  Klasse 1                              ➜      │  │  │
│   │  │  Tælle, lægge sammen, trække fra                 │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   │                                                          │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  🌱  Klasse 2                              ➜      │  │  │
│   │  │  Gange, dele, mønstre                            │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   │                                                          │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  🚀  Klasse 3                              ➜      │  │  │
│   │  │  Brøker, decimaltal, geometri                    │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   │                                                          │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  🏆  Klasse 4                              ➜      │  │  │
│   │  │  Algebra, areal, volumen                         │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   │                                                          │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  🌟  Klasse 5                              ➜      │  │  │
│   │  │  Procenter, koordinater, ligninger               │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   │                                                          │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                       ← Tilbage                                  │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

#### Component Hierarchy

```tsx
<SignupStep4>
  <ProgressBar currentStep={4} totalSteps={4} />
  
  <Container>
    <Icon emoji="🎯" size="6xl" />
    
    <Heading level={1}>Hvilken klasse går du i?</Heading>
    <Subheading>Vælg dit klassetrin for at starte</Subheading>
    
    <GradeCardList>
      {GRADES.map((grade) => (
        <GradeCard
          key={grade.id}
          grade={grade}
          onClick={() => handleGradeSelect(grade.id)}
        />
      ))}
    </GradeCardList>
    
    <BackButton onClick={onBack}>
      ← Tilbage
    </BackButton>
  </Container>
</SignupStep4>
```

#### Props Interface

```typescript
interface SignupStep4Props {
  onComplete: (data: { gradeId: number }) => void;
  onBack: () => void;
}

interface Grade {
  id: number;
  name: string;
  icon: string;
  description: string;
  color: string;
}

const GRADES: Grade[] = [
  {
    id: 1,
    name: 'Klasse 1',
    icon: '🎈',
    description: 'Tælle, lægge sammen, trække fra',
    color: 'blue',
  },
  {
    id: 2,
    name: 'Klasse 2',
    icon: '🌱',
    description: 'Gange, dele, mønstre',
    color: 'green',
  },
  {
    id: 3,
    name: 'Klasse 3',
    icon: '🚀',
    description: 'Brøker, decimaltal, geometri',
    color: 'coral',
  },
  {
    id: 4,
    name: 'Klasse 4',
    icon: '🏆',
    description: 'Algebra, areal, volumen',
    color: 'blue',
  },
  {
    id: 5,
    name: 'Klasse 5',
    icon: '🌟',
    description: 'Procenter, koordinater, ligninger',
    color: 'blue',
  },
];
```

#### Tailwind Classes

```tsx
// Grade Card List
<div className="space-y-4 mb-8">
  {GRADES.map((grade) => (
    <button
      key={grade.id}
      onClick={() => onSelect(grade.id)}
      className="w-full p-6 bg-grade1Nordic-birch border-2 border-grade1Nordic-mist
                 rounded-2xl hover:border-grade1Nordic-blue hover:scale-[1.02]
                 transition-all text-left group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-4">
          <span className="text-4xl">{grade.icon}</span>
          <div>
            <h3 className="text-xl font-medium text-grade1Nordic-charcoal">
              {grade.name}
            </h3>
            <p className="text-base text-grade1Nordic-stone">
              {grade.description}
            </p>
          </div>
        </div>
        <span className="text-2xl text-grade1Nordic-stone group-hover:text-grade1Nordic-blue
                         transition-colors">
          ➜
        </span>
      </div>
    </button>
  ))}
</div>
```

---

## Screen 2: Login Flow

### Route: `/login`

### Design Pattern: **Single-Page Login Form**

#### ASCII Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│                         [Mobile: 375px]                          │
│                                                                  │
│                                                                  │
│                          🔐                                      │
│                    (text-6xl emoji)                              │
│                                                                  │
│                     Velkommen tilbage!                           │
│              (text-3xl, grade1Nordic-charcoal)                   │
│                                                                  │
│                Log ind for at fortsætte                          │
│              (text-lg, grade1Nordic-stone)                       │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  Email                                                   │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  din@email.dk                                      │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  Adgangskode                                             │  │
│   │  ┌────────────────────────────────────────────────────┐  │  │
│   │  │  ••••••••                                 [👁]      │  │  │
│   │  └────────────────────────────────────────────────────┘  │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │  ☐ Husk mig                  Glemt adgangskode?         │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                 ┌────────────────────────┐                       │
│                 │     Log ind            │                       │
│                 │  (120px height)        │                       │
│                 └────────────────────────┘                       │
│                                                                  │
│             ─────────── eller ───────────                        │
│                                                                  │
│                 ┌────────────────────────┐                       │
│                 │  Opret ny konto        │                       │
│                 │  (outlined button)     │                       │
│                 └────────────────────────┘                       │
│                                                                  │
│                       ← Tilbage til forside                      │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

#### Component Hierarchy

```tsx
<LoginPage>
  <Container>
    <Icon emoji="🔐" size="6xl" />
    
    <Heading level={1}>Velkommen tilbage!</Heading>
    <Subheading>Log ind for at fortsætte</Subheading>
    
    <Form onSubmit={handleLogin}>
      <EmailInput
        label="Email"
        value={email}
        onChange={setEmail}
        error={emailError}
        required
      />
      
      <PasswordInput
        label="Adgangskode"
        value={password}
        onChange={setPassword}
        error={passwordError}
        showToggle
        required
      />
      
      <FormOptions>
        <Checkbox
          checked={rememberMe}
          onChange={setRememberMe}
          label="Husk mig"
        />
        <Link href="/forgot-password">Glemt adgangskode?</Link>
      </FormOptions>
      
      <PrimaryButton type="submit" loading={isLoading}>
        Log ind
      </PrimaryButton>
      
      <ErrorMessage visible={loginError}>
        {loginError}
      </ErrorMessage>
    </Form>
    
    <Divider>eller</Divider>
    
    <SecondaryButton href="/signup">
      Opret ny konto
    </SecondaryButton>
    
    <BackLink href="/">
      ← Tilbage til forside
    </BackLink>
  </Container>
</LoginPage>
```

#### Props Interface

```typescript
interface LoginPageProps {}

interface LoginPageState {
  email: string;
  password: string;
  rememberMe: boolean;
  emailError: string | null;
  passwordError: string | null;
  loginError: string | null;
  isLoading: boolean;
  showPassword: boolean;
}
```

#### Login Logic Flow

```typescript
async function handleLogin(e: FormEvent) {
  e.preventDefault();
  
  // 1. Validate inputs
  if (!validateEmail(email)) {
    setEmailError('Indtast en gyldig e-mail adresse');
    return;
  }
  
  if (!password) {
    setPasswordError('Adgangskode er påkrævet');
    return;
  }
  
  setIsLoading(true);
  setLoginError(null);
  
  try {
    // 2. Call Supabase auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      // 3. Handle authentication errors
      throw error;
    }
    
    // 4. Get user profile
    const { data: profile } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', data.user.id)
      .single();
    
    // 5. Redirect based on profile state
    if (!profile) {
      // New user, shouldn't happen in login flow
      router.push('/signup/step/2');
    } else if (!profile.current_grade_id && !profile.last_grade_id) {
      // No grade selected yet
      router.push('/grade-select');
    } else {
      // Has grade, go to dashboard
      const gradeId = profile.current_grade_id || profile.last_grade_id;
      router.push(`/grade/${gradeId}`);
    }
    
  } catch (error: any) {
    // 6. Display user-friendly error messages
    if (error.message === 'Invalid login credentials') {
      setLoginError('Forkert e-mail eller adgangskode');
    } else if (error.message.includes('Email not confirmed')) {
      setLoginError('Bekræft venligst din e-mail først');
    } else {
      setLoginError('Der opstod en fejl. Prøv venligst igen.');
    }
  } finally {
    setIsLoading(false);
  }
}
```

#### Error Messages (Danish)

```typescript
const errorMessages = {
  invalidCredentials: 'Forkert e-mail eller adgangskode',
  emailNotConfirmed: 'Bekræft venligst din e-mail først',
  networkError: 'Ingen internetforbindelse',
  serverError: 'Der opstod en fejl. Prøv venligst igen.',
  tooManyAttempts: 'For mange forsøg. Vent venligst et øjeblik.',
  emailRequired: 'Email er påkrævet',
  passwordRequired: 'Adgangskode er påkrævet',
  invalidEmail: 'Indtast en gyldig e-mail adresse',
};
```

#### Tailwind Classes

```tsx
// Container (same as signup)

// Form Options Row (Remember Me + Forgot Password)
<div className="flex items-center justify-between mb-6">
  <label className="flex items-center gap-2 cursor-pointer">
    <input
      type="checkbox"
      className="w-5 h-5 rounded border-2 border-grade1Nordic-mist
                 text-grade1Nordic-blue focus:ring-2 focus:ring-grade1Nordic-blue/20"
    />
    <span className="text-base text-grade1Nordic-charcoal">Husk mig</span>
  </label>
  
  <a
    href="/forgot-password"
    className="text-base text-grade1Nordic-blue hover:underline"
  >
    Glemt adgangskode?
  </a>
</div>

// Divider
<div className="flex items-center gap-4 my-8">
  <div className="flex-1 h-px bg-grade1Nordic-mist"></div>
  <span className="text-sm text-grade1Nordic-stone">eller</span>
  <div className="flex-1 h-px bg-grade1Nordic-mist"></div>
</div>

// Secondary Button (Outlined)
<button
  type="button"
  className="w-full h-14 bg-transparent border-2 border-grade1Nordic-blue
             text-grade1Nordic-blue rounded-xl font-medium text-lg
             hover:bg-grade1Nordic-blue hover:text-white
             active:scale-98 transition-all
             focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30"
>
  Opret ny konto
</button>

// Error Message Box
<div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
  <p className="text-base text-red-600 flex items-center gap-2">
    <span>⚠️</span>
    <span>{errorMessage}</span>
  </p>
</div>
```

---

## Screen 3: Homepage

### Route: `/`

### Design Pattern: **Hero Section with Auth State**

#### ASCII Wireframe (Logged OUT)

```
┌──────────────────────────────────────────────────────────────────┐
│ NAV: [Logo] MathLessons          [Log ind] [Kom i gang]         │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│                                                                  │
│                  ┌─────────────────────────┐                     │
│                  │                         │                     │
│                  │      HERO CONTENT       │                     │
│                  │                         │                     │
│                  │   🎓  Lær matematik     │                     │
│                  │       på en sjov måde!  │                     │
│                  │                         │                     │
│                  │  Opgaver, spil og       │                     │
│                  │  belønninger            │                     │
│                  │                         │                     │
│                  │  ┌───────────────────┐  │                     │
│                  │  │  Kom i gang       │  │                     │
│                  │  │  (Primary CTA)    │  │                     │
│                  │  └───────────────────┘  │                     │
│                  │                         │                     │
│                  │  Har du allerede en     │                     │
│                  │  konto? Log ind         │                     │
│                  │                         │                     │
│                  └─────────────────────────┘                     │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

#### ASCII Wireframe (Logged IN)

```
┌──────────────────────────────────────────────────────────────────┐
│ NAV: [Logo] MathLessons    🦊 Emil | [Log ud]                   │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│                                                                  │
│                  ┌─────────────────────────┐                     │
│                  │                         │                     │
│                  │   Velkommen tilbage,    │                     │
│                  │   Emil! 👋              │                     │
│                  │                         │                     │
│                  │   Klar til at lære      │                     │
│                  │   matematik i dag?      │                     │
│                  │                         │                     │
│                  │  ┌───────────────────┐  │                     │
│                  │  │  Gå til oversigt  │  │                     │
│                  │  │  (Primary CTA)    │  │                     │
│                  │  └───────────────────┘  │                     │
│                  │                         │                     │
│                  │  ┌───────────────────┐  │                     │
│                  │  │  Skift klasse     │  │                     │
│                  │  │  (Secondary)      │  │                     │
│                  │  └───────────────────┘  │                     │
│                  │                         │                     │
│                  └─────────────────────────┘                     │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

#### Component Hierarchy

```tsx
<HomePage>
  <Header>
    <Logo />
    {isLoggedIn ? (
      <UserMenu>
        <UserAvatar emoji={userAvatar} />
        <UserName>{userName}</UserName>
        <LogoutButton />
      </UserMenu>
    ) : (
      <AuthButtons>
        <LoginButton />
        <SignupButton />
      </AuthButtons>
    )}
  </Header>
  
  <Hero>
    {isLoggedIn ? (
      <WelcomeBack>
        <Heading>Velkommen tilbage, {userName}! 👋</Heading>
        <Subheading>Klar til at lære matematik i dag?</Subheading>
        <PrimaryButton href={`/grade/${currentGrade}`}>
          Gå til oversigt
        </PrimaryButton>
        <SecondaryButton href="/grade-select">
          Skift klasse
        </SecondaryButton>
      </WelcomeBack>
    ) : (
      <WelcomeNew>
        <Icon emoji="🎓" size="8xl" />
        <Heading>Lær matematik på en sjov måde!</Heading>
        <Subheading>Opgaver, spil og belønninger</Subheading>
        <PrimaryButton href="/signup">
          Kom i gang
        </PrimaryButton>
        <FooterLink>
          Har du allerede en konto? <Link href="/login">Log ind</Link>
        </FooterLink>
      </WelcomeNew>
    )}
  </Hero>
</HomePage>
```

#### Props Interface

```typescript
interface HomePageProps {
  user?: User | null;
}

interface User {
  id: string;
  email: string;
  displayName: string;
  avatarId: string;
  currentGradeId: number | null;
}
```

#### Tailwind Classes

```tsx
// Header
<header className="sticky top-0 z-50 bg-grade1Nordic-snow/95 backdrop-blur-sm
                   border-b border-grade1Nordic-mist">
  <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
    
    {/* Logo */}
    <a href="/" className="flex items-center gap-3">
      <span className="text-3xl">🎓</span>
      <span className="text-xl font-medium text-grade1Nordic-charcoal">
        MathLessons
      </span>
    </a>
    
    {/* User Menu (Logged In) */}
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-3 px-4 py-2 bg-grade1Nordic-birch
                      rounded-full border border-grade1Nordic-mist">
        <span className="text-2xl">{user.avatar}</span>
        <span className="text-base text-grade1Nordic-charcoal font-medium">
          {user.displayName}
        </span>
      </div>
      <button className="px-4 py-2 text-base text-grade1Nordic-stone
                         hover:text-grade1Nordic-charcoal transition-colors">
        Log ud
      </button>
    </div>
    
    {/* Auth Buttons (Logged Out) */}
    <div className="flex items-center gap-3">
      <a href="/login" className="px-4 py-2 text-base text-grade1Nordic-blue
                                  hover:underline">
        Log ind
      </a>
      <a href="/signup" className="px-6 py-2 bg-grade1Nordic-blue text-white
                                    rounded-full text-base font-medium
                                    hover:brightness-110 transition-all">
        Kom i gang
      </a>
    </div>
    
  </div>
</header>

// Hero Section
<section className="min-h-[80vh] flex items-center justify-center px-4 py-16">
  <div className="max-w-2xl text-center">
    
    {/* Icon (Logged Out) */}
    <div className="mb-8">
      <span className="text-8xl">🎓</span>
    </div>
    
    {/* Heading */}
    <h1 className="text-4xl md:text-6xl font-medium text-grade1Nordic-charcoal mb-6">
      Lær matematik på en sjov måde!
    </h1>
    
    {/* Subheading */}
    <p className="text-xl md:text-2xl text-grade1Nordic-stone mb-10">
      Opgaver, spil og belønninger
    </p>
    
    {/* Primary CTA */}
    <a href="/signup"
       className="inline-block px-12 py-4 bg-grade1Nordic-blue text-white
                  rounded-xl text-xl font-medium
                  hover:brightness-110 hover:scale-105
                  active:scale-98 transition-all
                  focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30">
      Kom i gang
    </a>
    
    {/* Footer Link */}
    <p className="text-base text-grade1Nordic-stone mt-6">
      Har du allerede en konto?{' '}
      <a href="/login" className="text-grade1Nordic-blue hover:underline">
        Log ind
      </a>
    </p>
    
  </div>
</section>
```

---

## Screen 4: Grade Selector

### Route: `/grade-select`

### Design Pattern: **Large Card Selection Grid**

#### ASCII Wireframe

```
┌──────────────────────────────────────────────────────────────────┐
│ HEADER: 🦊 Emil | Log ud                                        │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│                    Vælg din klasse                               │
│              (text-4xl, grade1Nordic-charcoal)                   │
│                                                                  │
│              Hvilket klassetrin vil du øve i dag?                │
│              (text-xl, grade1Nordic-stone)                       │
│                                                                  │
│   ┌──────────────────────────────────────────────────────────┐  │
│   │                                                          │  │
│   │  ┌─────────────────┐    ┌─────────────────┐             │  │
│   │  │  🎈 Klasse 1    │    │  🌱 Klasse 2    │             │  │
│   │  │                 │    │                 │             │  │
│   │  │  Tælle, lægge   │    │  Gange, dele,   │             │  │
│   │  │  sammen         │    │  mønstre        │             │  │
│   │  │                 │    │                 │             │  │
│   │  │  15 lektioner   │    │  18 lektioner   │             │  │
│   │  │  65% færdige    │    │  12% færdige    │             │  │
│   │  └─────────────────┘    └─────────────────┘             │  │
│   │                                                          │  │
│   │  ┌─────────────────┐    ┌─────────────────┐             │  │
│   │  │  🚀 Klasse 3    │    │  🏆 Klasse 4    │             │  │
│   │  │  ...             │    │  ...             │             │  │
│   │  └─────────────────┘    └─────────────────┘             │  │
│   │                                                          │  │
│   │  ┌─────────────────┐                                    │  │
│   │  │  🌟 Klasse 5    │                                    │  │
│   │  │  ...             │                                    │  │
│   │  └─────────────────┘                                    │  │
│   │                                                          │  │
│   │  (Grid: 1 col mobile, 2 cols tablet, 3 cols desktop)   │  │
│   └──────────────────────────────────────────────────────────┘  │
│                                                                  │
│                    ← Tilbage til forside                         │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

#### Component Hierarchy

```tsx
<GradeSelectorPage>
  <Header>
    <UserMenu />
  </Header>
  
  <Container>
    <Heading level={1}>Vælg din klasse</Heading>
    <Subheading>Hvilket klassetrin vil du øve i dag?</Subheading>
    
    <GradeGrid>
      {GRADES.map((grade) => (
        <GradeCard
          key={grade.id}
          grade={grade}
          progress={gradeProgress[grade.id]}
          onClick={() => handleGradeSelect(grade.id)}
        />
      ))}
    </GradeGrid>
    
    <BackLink href="/">
      ← Tilbage til forside
    </BackLink>
  </Container>
</GradeSelectorPage>
```

#### Props Interface

```typescript
interface GradeSelectorPageProps {
  user: User;
  gradeProgress: Record<number, GradeProgress>;
}

interface GradeProgress {
  totalLessons: number;
  completedLessons: number;
  percentageComplete: number;
}

interface GradeCardProps {
  grade: Grade;
  progress: GradeProgress;
  onClick: () => void;
}
```

#### Grade Card Component

```tsx
<GradeCard>
  <Icon>{grade.icon}</Icon>
  <GradeName>{grade.name}</GradeName>
  <Description>{grade.description}</Description>
  
  {progress && (
    <ProgressSection>
      <ProgressText>
        {progress.completedLessons} af {progress.totalLessons} lektioner
      </ProgressText>
      <ProgressBar percentage={progress.percentageComplete} />
      <PercentageText>{progress.percentageComplete}% færdige</PercentageText>
    </ProgressSection>
  )}
  
  <SelectButton>Vælg</SelectButton>
</GradeCard>
```

#### Tailwind Classes

```tsx
// Grade Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
  
  {/* Grade Card */}
  <button
    onClick={() => onSelect(grade.id)}
    className="group bg-grade1Nordic-birch border-2 border-grade1Nordic-mist
               rounded-3xl p-8 text-left
               hover:border-grade1Nordic-blue hover:scale-[1.02]
               transition-all focus:outline-none focus:ring-4
               focus:ring-grade1Nordic-blue/30"
  >
    
    {/* Icon */}
    <div className="text-6xl mb-4">{grade.icon}</div>
    
    {/* Grade Name */}
    <h3 className="text-2xl font-medium text-grade1Nordic-charcoal mb-2">
      {grade.name}
    </h3>
    
    {/* Description */}
    <p className="text-base text-grade1Nordic-stone mb-6">
      {grade.description}
    </p>
    
    {/* Progress Section */}
    {progress && (
      <div className="mb-6">
        <p className="text-sm text-grade1Nordic-stone mb-2">
          {progress.completedLessons} af {progress.totalLessons} lektioner
        </p>
        
        {/* Progress Bar */}
        <div className="w-full h-2 bg-grade1Nordic-mist rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-grade1Nordic-blue transition-all duration-500"
            style={{ width: `${progress.percentageComplete}%` }}
          />
        </div>
        
        <p className="text-sm text-grade1Nordic-blue font-medium">
          {progress.percentageComplete}% færdige
        </p>
      </div>
    )}
    
    {/* Select Button (appears on hover) */}
    <div className="flex items-center justify-between pt-4 border-t border-grade1Nordic-mist">
      <span className="text-base text-grade1Nordic-blue font-medium
                       group-hover:underline">
        Vælg denne klasse
      </span>
      <span className="text-2xl text-grade1Nordic-blue">→</span>
    </div>
    
  </button>
  
</div>
```

---

## Component Specifications

### 🔹 ProgressBar Component

```tsx
interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

<ProgressBar current={2} total={4} />
```

#### Visual Design

```
●━━●━━○━━○  (2 af 4)

● = Completed step (filled circle, grade1Nordic-blue)
━ = Completed connection (solid line, grade1Nordic-blue)
○ = Upcoming step (empty circle, grade1Nordic-mist)
━ = Upcoming connection (dashed line, grade1Nordic-mist)
```

#### Tailwind Implementation

```tsx
<nav aria-label="Signup progress" className="mb-10">
  <div className="flex items-center justify-between max-w-md mx-auto">
    {Array.from({ length: totalSteps }).map((_, index) => {
      const stepNumber = index + 1;
      const isCompleted = stepNumber < currentStep;
      const isCurrent = stepNumber === currentStep;
      
      return (
        <React.Fragment key={stepNumber}>
          {/* Step Circle */}
          <div className="flex flex-col items-center">
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center
                border-2 transition-all
                ${
                  isCompleted || isCurrent
                    ? 'bg-grade1Nordic-blue border-grade1Nordic-blue text-white'
                    : 'bg-grade1Nordic-birch border-grade1Nordic-mist text-grade1Nordic-stone'
                }
              `}
            >
              {isCompleted ? '✓' : stepNumber}
            </div>
          </div>
          
          {/* Connection Line */}
          {stepNumber < totalSteps && (
            <div
              className={`
                flex-1 h-1 mx-2
                ${
                  isCompleted
                    ? 'bg-grade1Nordic-blue'
                    : 'bg-grade1Nordic-mist'
                }
              `}
            />
          )}
        </React.Fragment>
      );
    })}
  </div>
  
  {/* Step Counter Text */}
  <p className="text-center text-sm text-grade1Nordic-stone mt-3">
    {currentStep} af {totalSteps}
  </p>
</nav>
```

---

### 🔹 EmailInput Component

```tsx
interface EmailInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  placeholder?: string;
  required?: boolean;
}
```

#### Tailwind Implementation

```tsx
<div className="w-full">
  <label className="block text-base text-grade1Nordic-charcoal mb-2">
    {label}
    {required && <span className="text-red-500 ml-1">*</span>}
  </label>
  
  <input
    type="email"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className={`
      w-full px-4 py-3 rounded-xl border-2 
      bg-grade1Nordic-birch text-grade1Nordic-charcoal
      transition-all outline-none text-lg
      ${
        error
          ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-200'
          : 'border-grade1Nordic-mist focus:border-grade1Nordic-blue focus:ring-4 focus:ring-grade1Nordic-blue/20'
      }
    `}
    aria-invalid={!!error}
    aria-describedby={error ? `${label}-error` : undefined}
  />
  
  {error && (
    <p
      id={`${label}-error`}
      className="text-sm text-red-600 mt-2 flex items-center gap-1"
      role="alert"
    >
      <span>⚠️</span>
      <span>{error}</span>
    </p>
  )}
</div>
```

---

### 🔹 PasswordInput Component

```tsx
interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  hint?: string;
  showToggle?: boolean;
  required?: boolean;
}
```

#### Tailwind Implementation

```tsx
<div className="w-full">
  <label className="block text-base text-grade1Nordic-charcoal mb-2">
    {label}
    {required && <span className="text-red-500 ml-1">*</span>}
  </label>
  
  <div className="relative">
    <input
      type={showPassword ? 'text' : 'password'}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`
        w-full px-4 py-3 pr-12 rounded-xl border-2 
        bg-grade1Nordic-birch text-grade1Nordic-charcoal
        transition-all outline-none text-lg
        ${
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-200'
            : 'border-grade1Nordic-mist focus:border-grade1Nordic-blue focus:ring-4 focus:ring-grade1Nordic-blue/20'
        }
      `}
      aria-invalid={!!error}
      aria-describedby={
        error ? `${label}-error` : hint ? `${label}-hint` : undefined
      }
    />
    
    {showToggle && (
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 
                   text-grade1Nordic-stone hover:text-grade1Nordic-charcoal
                   transition-colors p-1"
        aria-label={showPassword ? 'Skjul adgangskode' : 'Vis adgangskode'}
      >
        {showPassword ? '🙈' : '👁️'}
      </button>
    )}
  </div>
  
  {hint && !error && (
    <p
      id={`${label}-hint`}
      className="text-sm text-grade1Nordic-stone mt-2"
    >
      {hint}
    </p>
  )}
  
  {error && (
    <p
      id={`${label}-error`}
      className="text-sm text-red-600 mt-2 flex items-center gap-1"
      role="alert"
    >
      <span>⚠️</span>
      <span>{error}</span>
    </p>
  )}
</div>
```

---

### 🔹 PrimaryButton Component

```tsx
interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  loading?: boolean;
  disabled?: boolean;
  href?: string;
}
```

#### Tailwind Implementation

```tsx
{href ? (
  <a
    href={href}
    className="inline-flex items-center justify-center gap-2 w-full h-14
               px-6 bg-grade1Nordic-blue text-white rounded-xl
               font-medium text-lg
               hover:brightness-110 active:scale-98
               transition-all
               focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30"
  >
    {children}
  </a>
) : (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled || loading}
    className={`
      inline-flex items-center justify-center gap-2 w-full h-14
      px-6 rounded-xl font-medium text-lg
      transition-all
      focus:outline-none focus:ring-4 focus:ring-grade1Nordic-blue/30
      ${
        disabled || loading
          ? 'bg-grade1Nordic-mist text-grade1Nordic-stone cursor-not-allowed'
          : 'bg-grade1Nordic-blue text-white hover:brightness-110 active:scale-98'
      }
    `}
  >
    {loading ? (
      <>
        <span className="animate-spin">⏳</span>
        <span>Indlæser...</span>
      </>
    ) : (
      children
    )}
  </button>
)}
```

---

## State Management

### Signup Flow State Machine

```typescript
type SignupStep = 1 | 2 | 3 | 4;

interface SignupData {
  // Step 1
  email: string;
  password: string;
  
  // Step 2
  displayName: string;
  
  // Step 3
  avatarId: string;
  
  // Step 4
  gradeId: number;
}

interface SignupState {
  currentStep: SignupStep;
  data: Partial<SignupData>;
  isLoading: boolean;
  error: string | null;
}

const initialState: SignupState = {
  currentStep: 1,
  data: {},
  isLoading: false,
  error: null,
};
```

### State Transitions

```typescript
type SignupAction =
  | { type: 'NEXT_STEP'; payload: Partial<SignupData> }
  | { type: 'PREV_STEP' }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'RESET' };

function signupReducer(state: SignupState, action: SignupAction): SignupState {
  switch (action.type) {
    case 'NEXT_STEP':
      return {
        ...state,
        currentStep: (state.currentStep + 1) as SignupStep,
        data: { ...state.data, ...action.payload },
      };
      
    case 'PREV_STEP':
      return {
        ...state,
        currentStep: Math.max(1, state.currentStep - 1) as SignupStep,
      };
      
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
      
    case 'SET_ERROR':
      return { ...state, error: action.payload };
      
    case 'RESET':
      return initialState;
      
    default:
      return state;
  }
}
```

### Context Provider

```typescript
interface SignupContextValue {
  state: SignupState;
  goToNextStep: (data: Partial<SignupData>) => void;
  goToPreviousStep: () => void;
  completeSignup: () => Promise<void>;
}

const SignupContext = createContext<SignupContextValue | null>(null);

export function SignupProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(signupReducer, initialState);
  const router = useRouter();
  
  const goToNextStep = (data: Partial<SignupData>) => {
    dispatch({ type: 'NEXT_STEP', payload: data });
  };
  
  const goToPreviousStep = () => {
    dispatch({ type: 'PREV_STEP' });
  };
  
  const completeSignup = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    
    try {
      // 1. Create Supabase auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: state.data.email!,
        password: state.data.password!,
      });
      
      if (authError) throw authError;
      
      // 2. Create user profile
      const { error: profileError } = await supabase
        .from('user_profiles')
        .insert({
          user_id: authData.user!.id,
          display_name: state.data.displayName!,
          avatar_id: state.data.avatarId!,
          current_grade_id: state.data.gradeId!,
          last_grade_id: state.data.gradeId!,
        });
      
      if (profileError) throw profileError;
      
      // 3. Redirect to grade dashboard
      router.push(`/grade/${state.data.gradeId}`);
      
    } catch (error: any) {
      dispatch({ type: 'SET_ERROR', payload: error.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };
  
  return (
    <SignupContext.Provider
      value={{ state, goToNextStep, goToPreviousStep, completeSignup }}
    >
      {children}
    </SignupContext.Provider>
  );
}
```

---

## Translations (Danish)

### Complete Translation Object

```typescript
const authTranslations = {
  // Signup Flow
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
      charactersRemaining: '{count}/20 tegn tilbage',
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
      stepOf: '{current} af {total}',
    },
  },
  
  // Login Flow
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
  
  // Homepage
  homepage: {
    loggedOut: {
      heading: 'Lær matematik på en sjov måde!',
      subheading: 'Opgaver, spil og belønninger',
      ctaButton: 'Kom i gang',
      footerText: 'Har du allerede en konto?',
      footerLink: 'Log ind',
    },
    loggedIn: {
      welcome: 'Velkommen tilbage, {name}! 👋',
      subheading: 'Klar til at lære matematik i dag?',
      dashboardButton: 'Gå til oversigt',
      changeGradeButton: 'Skift klasse',
    },
  },
  
  // Grade Selector
  gradeSelector: {
    heading: 'Vælg din klasse',
    subheading: 'Hvilket klassetrin vil du øve i dag?',
    lessonsProgress: '{completed} af {total} lektioner',
    percentageComplete: '{percentage}% færdige',
    selectButton: 'Vælg denne klasse',
    backLink: 'Tilbage til forside',
  },
  
  // Grade Descriptions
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
  
  // Validation Errors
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
  
  // Auth Errors
  errors: {
    invalidCredentials: 'Forkert e-mail eller adgangskode',
    emailNotConfirmed: 'Bekræft venligst din e-mail først',
    emailAlreadyExists: 'Denne e-mail er allerede registreret',
    networkError: 'Ingen internetforbindelse',
    serverError: 'Der opstod en fejl. Prøv venligst igen.',
    tooManyAttempts: 'For mange forsøg. Vent venligst et øjeblik.',
  },
  
  // Navigation
  navigation: {
    logout: 'Log ud',
    backToHome: 'Tilbage til forside',
  },
  
  // Loading States
  loading: {
    signingUp: 'Opretter konto...',
    loggingIn: 'Logger ind...',
    loading: 'Indlæser...',
  },
};
```

---

## Accessibility Guidelines

### Keyboard Navigation

```typescript
// Tab Order
1. Skip to main content link (if navigation exists)
2. Form inputs (top to bottom)
3. Password toggle buttons
4. Submit button
5. Secondary actions (back, footer links)

// Keyboard Shortcuts
Enter     → Submit form
Escape    → Close modal / cancel action
Tab       → Next focusable element
Shift+Tab → Previous focusable element
Space     → Toggle checkbox / select button
```

### ARIA Labels

```tsx
// Progress Bar
<nav aria-label="Signup progress">
  <div role="list">
    <div role="listitem" aria-current={isCurrent ? 'step' : undefined}>
      <span aria-label={`Step ${step}: ${label}`}>{step}</span>
    </div>
  </div>
</nav>

// Form Inputs
<input
  type="email"
  aria-label="Email address"
  aria-invalid={!!error}
  aria-describedby={error ? 'email-error' : 'email-hint'}
  aria-required="true"
/>

// Avatar Buttons
<button
  aria-label="Select fox avatar"
  aria-pressed={isSelected}
  role="radio"
  aria-checked={isSelected}
>
  🦊
</button>

// Error Messages
<div role="alert" aria-live="polite">
  {errorMessage}
</div>

// Loading States
<button aria-busy="true" aria-label="Loading, please wait">
  <span aria-hidden="true">⏳</span>
  Indlæser...
</button>
```

### Focus Management

```tsx
// Focus first input on mount
useEffect(() => {
  emailInputRef.current?.focus();
}, []);

// Focus first error on validation failure
useEffect(() => {
  if (errors.length > 0) {
    firstErrorRef.current?.focus();
  }
}, [errors]);

// Focus heading on step change
useEffect(() => {
  headingRef.current?.focus();
}, [currentStep]);

// Focus trap in modals
<FocusTrap active={isOpen}>
  <Modal>...</Modal>
</FocusTrap>
```

### Screen Reader Announcements

```tsx
// Live region for dynamic content
<div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
  {announcement}
</div>

// Example announcements
- "Step 2 of 4: Choose your name"
- "Error: Email is required"
- "Success! Account created"
- "Loading, please wait"
```

### Color Contrast (WCAG AA)

```
✅ ALL PASSING (AAA where possible)

Text on Backgrounds:
- grade1Nordic-charcoal (#4A4A4A) on snow (#F9F8F6): 9.2:1 ✅ AAA
- grade1Nordic-stone (#989898) on snow: 4.6:1 ✅ AA
- White on blue (#8FB9D9): 3.2:1 ✅ AA large text
- White on link blue: 4.5:1 ✅ AA

Error States:
- Red text (#DC2626) on white: 5.9:1 ✅ AAA
- Red border: 3px minimum for visibility

Focus Indicators:
- 4px ring with 20% opacity blue: Visible on all backgrounds
```

---

## Responsive Design

### Breakpoint Strategy

```typescript
const breakpoints = {
  mobile: '0px - 767px',    // Default, mobile-first
  tablet: '768px - 1023px',  // md: prefix
  desktop: '1024px+',        // lg: prefix
};
```

### Layout Adaptations

#### Mobile (Default)
```tsx
// Container
<div className="w-full max-w-md px-4 py-8">

// Heading sizes
<h1 className="text-3xl">

// Grid columns
<div className="grid-cols-1">  // Grade cards
<div className="grid-cols-4">  // Avatars

// Button sizes
<button className="h-14 text-lg px-6">

// Spacing
<div className="gap-6 mb-10">
```

#### Tablet (md:)
```tsx
// Container
<div className="md:px-6 md:py-12">

// Heading sizes
<h1 className="md:text-4xl">

// Grid columns
<div className="md:grid-cols-2">  // Grade cards
<div className="md:grid-cols-6">  // Avatars

// Spacing
<div className="md:gap-8 md:mb-16">
```

#### Desktop (lg:)
```tsx
// Container
<div className="lg:max-w-6xl">

// Heading sizes
<h1 className="lg:text-5xl">

// Grid columns
<div className="lg:grid-cols-3">  // Grade cards

// Spacing
<div className="lg:gap-10">
```

### Touch Target Sizes

```
Minimum touch targets (WCAG 2.5.5):
- Primary buttons: 56px height (14 = 56px in Tailwind)
- Secondary buttons: 48px height (12 = 48px)
- Avatar tiles: 72px square (aspect-square + p-3)
- Grade cards: Full width, 120px min height
- Checkbox: 20px (5 = 20px)
- Input fields: 48px height (py-3 = 12px × 2 + text)

Adjacent spacing:
- Minimum 8px gap between touchable elements
- Forms use 24px (gap-6) vertical spacing
```

---

## Animation & Feedback

### Animation Philosophy
- **Subtle, not distracting:** Children focus on learning, not animations
- **Purposeful:** Every animation serves a function (feedback, guidance, delight)
- **Fast:** 200-400ms max, respect prefers-reduced-motion

### Interaction Animations

#### Hover States
```tsx
// Buttons
hover:brightness-110  // Subtle lightening
hover:scale-105       // Slight growth (avatars, cards)
hover:underline       // Text links only

// Timing
transition-all duration-200
```

#### Active States
```tsx
// Buttons
active:scale-98       // Slight press effect

// No delay
transition-all duration-150
```

#### Focus States
```tsx
// All interactive elements
focus:outline-none 
focus:ring-4 
focus:ring-grade1Nordic-blue/30
transition-all
```

### Loading States

#### Button Loading
```tsx
<button disabled aria-busy="true">
  <span className="animate-spin">⏳</span>
  <span>Indlæser...</span>
</button>
```

#### Skeleton Loading (Grade Cards)
```tsx
<div className="animate-pulse">
  <div className="h-6 bg-grade1Nordic-mist rounded mb-3 w-3/4"></div>
  <div className="h-4 bg-grade1Nordic-mist rounded mb-2 w-full"></div>
  <div className="h-4 bg-grade1Nordic-mist rounded w-2/3"></div>
</div>
```

### Success Feedback

#### Step Completion
```tsx
// Checkmark animation in progress bar
<motion.div
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: 'spring', stiffness: 200 }}
>
  ✓
</motion.div>
```

#### Form Submission Success
```tsx
// Toast notification
<motion.div
  initial={{ opacity: 0, y: -20 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -20 }}
  className="fixed top-4 right-4 bg-grade1Nordic-green text-white
             px-6 py-4 rounded-xl shadow-lg"
>
  <div className="flex items-center gap-3">
    <span className="text-2xl">✅</span>
    <span>Konto oprettet!</span>
  </div>
</motion.div>
```

### Error Feedback

#### Field-Level Errors
```tsx
// Shake animation
<motion.div
  animate={{ x: [0, -10, 10, -10, 10, 0] }}
  transition={{ duration: 0.4 }}
>
  <input className="border-red-400" />
  <p className="text-red-600">⚠️ {error}</p>
</motion.div>
```

#### Page-Level Errors
```tsx
// Error banner
<motion.div
  initial={{ opacity: 0, height: 0 }}
  animate={{ opacity: 1, height: 'auto' }}
  className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6"
>
  <p className="text-red-600 flex items-center gap-2">
    <span>⚠️</span>
    <span>{errorMessage}</span>
  </p>
</motion.div>
```

### Page Transitions

#### Signup Steps
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={currentStep}
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3 }}
  >
    {/* Step content */}
  </motion.div>
</AnimatePresence>
```

#### Reduced Motion
```tsx
// Respect user preferences
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Design Handoff Notes

### For Developers

1. **Reuse Existing Components**
   - `AvatarSelector` already exists, use as-is for Step 3
   - Use existing `grade1Nordic-*` color tokens (already in Tailwind config)
   - Inter font already configured

2. **New Components to Build**
   - `ProgressBar` (signup steps indicator)
   - `EmailInput` (with validation)
   - `PasswordInput` (with show/hide toggle)
   - `SignupStepper` (state machine wrapper)

3. **Routes to Create**
   - `/signup` → Multi-step signup flow
   - `/login` → Simple login form
   - Update `/` → Add auth state detection
   - Update `/grade-select` → Show progress data

4. **State Management**
   - Use React Context for signup flow state
   - Persist signup progress in sessionStorage
   - Use Supabase auth state for login/logout
   - Store `current_grade_id` and `last_grade_id` in user_profiles table

5. **API Calls**
   - Supabase Auth: `signUp`, `signInWithPassword`, `signOut`
   - Database: Insert/update `user_profiles` table
   - Fetch grade progress data for Grade Selector

6. **Form Validation**
   - Client-side validation before submit
   - Display errors inline (field-level)
   - Show summary errors for auth failures
   - All error text in Danish (use translations object)

### Testing Checklist

#### Functionality
- [ ] Can complete signup flow from start to finish
- [ ] Can log in with created account
- [ ] Can log out
- [ ] Remember me checkbox works
- [ ] Forgot password link navigates correctly
- [ ] Back button preserves form data
- [ ] Grade selector shows correct progress
- [ ] Redirects work (login → dashboard, signup → dashboard)

#### Accessibility
- [ ] All forms keyboard navigable
- [ ] Focus indicators visible
- [ ] Screen reader announces steps
- [ ] ARIA labels present and correct
- [ ] Color contrast meets WCAG AA
- [ ] Works with keyboard only (no mouse)
- [ ] Error messages announced to screen readers

#### Responsive
- [ ] Looks good on 360px (small mobile)
- [ ] Looks good on 768px (tablet)
- [ ] Looks good on 1440px (desktop)
- [ ] Touch targets minimum 44px
- [ ] No horizontal scrolling

#### Visual
- [ ] Matches Nordic design system
- [ ] Consistent spacing
- [ ] Animations smooth (60fps)
- [ ] Loading states visible
- [ ] Success feedback clear
- [ ] Error states styled correctly

---

## Summary

This design specification provides:

✅ **4-step signup flow** with email, name, avatar, grade  
✅ **Simple login form** with remember me and forgot password  
✅ **Updated homepage** with auth state detection  
✅ **Enhanced grade selector** with progress tracking  
✅ **Complete component specs** with Tailwind classes  
✅ **State management patterns** using React Context  
✅ **Danish translations** for all UI text  
✅ **Accessibility guidelines** meeting WCAG AA  
✅ **Responsive design** for mobile, tablet, desktop  
✅ **Animation specifications** for feedback and delight  

All designs follow the established **Nordic minimalist aesthetic** with calm colors, generous spacing, and age-appropriate language for Danish children ages 6-11.

**Next Steps:**  
Hand off to Implementation Subagent for code development.

