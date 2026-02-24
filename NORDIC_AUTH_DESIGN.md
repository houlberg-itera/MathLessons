# Nordic Authentication UI Design Specification

**Target Audience:** Parents and Danish children (grades 1-5, ages 6-11)  
**Design Philosophy:** Nordic Design Tradition  
**Language:** Danish  
**Date Created:** February 20, 2026

---

## Design Principles

### Nordic Authentication Values
- **Tryghed (Safety):** Clear, trustworthy authentication flows
- **Enkelhed (Simplicity):** Minimal steps, clear instructions
- **Tilgængelighed (Accessibility):** Large touch targets, high contrast
- **Varme (Warmth):** Welcoming, encouraging tone
- **Gennemsigtighed (Transparency):** Clear explanations for parents

### Parent vs. Child Interfaces
- **Parent Interfaces:** Email/password entry, account management
- **Child Interfaces:** Profile creation, avatar selection, display name
- **Hybrid Flow:** Parent creates account → Child personalizes profile

---

## Color Palette

Same Nordic palette from Grade 1 design:

```css
--nordic-blue: #8FB9D9;      /* Primary actions, trust */
--warm-sand: #E8DCC4;         /* Background warmth */
--forest-green: #A8C5A6;      /* Success states */
--soft-coral: #E6A89C;        /* Gentle warnings */
--snow-white: #F9F8F6;        /* Main background */
--charcoal: #4A4A4A;          /* Text */
--mist-gray: #D8D8D8;         /* Borders */
--stone-gray: #989898;        /* Secondary text */
--ice-blue: #D4E8F0;          /* Subtle highlights */
--birch-white: #FDFCFB;       /* Card backgrounds */
```

---

## 1. Login Page (Login)

### Layout Structure

```tsx
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
  <div className="w-full max-w-md">
    
    {/* Header */}
    <header className="text-center mb-10">
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        Mattelektioner
      </h1>
      <p className="text-base md:text-lg text-grade1Nordic-stone">
        Log ind for at fortsætte
      </p>
    </header>

    {/* Login Card */}
    <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
      {/* Form content */}
    </div>

    {/* Footer Links */}
    <div className="mt-8 text-center">
      <Link href="/" className="text-grade1Nordic-stone hover:text-grade1Nordic-charcoal transition-colors">
        ← Tilbage til forsiden
      </Link>
    </div>
  </div>
</div>
```

### Form Fields

```tsx
<form onSubmit={handleSubmit} className="space-y-6">
  
  {/* Email Field */}
  <div>
    <label 
      htmlFor="email" 
      className="block text-sm md:text-base font-normal text-grade1Nordic-charcoal mb-2"
    >
      E-mail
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
      placeholder="din@email.dk"
      disabled={loading}
      aria-required="true"
    />
  </div>

  {/* Password Field */}
  <div>
    <label 
      htmlFor="password" 
      className="block text-sm md:text-base font-normal text-grade1Nordic-charcoal mb-2"
    >
      Adgangskode
    </label>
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
      placeholder="••••••••"
      disabled={loading}
      aria-required="true"
    />
  </div>

  {/* Forgot Password Link */}
  <div className="text-right">
    <Link 
      href="/auth/reset-password" 
      className="text-sm text-grade1Nordic-blue hover:text-grade1Nordic-blue/80 transition-colors"
    >
      Glemt adgangskode?
    </Link>
  </div>

  {/* Error Message */}
  {error && (
    <div 
      className="bg-grade1Nordic-coral/10 border border-grade1Nordic-coral/30 
                 text-grade1Nordic-charcoal px-4 py-3 rounded-xl text-sm"
      role="alert"
    >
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
    {loading ? 'Logger ind...' : 'Log ind'}
  </button>

  {/* Signup Link */}
  <div className="text-center pt-4">
    <p className="text-grade1Nordic-stone text-sm">
      Har du ikke en konto?{' '}
      <Link 
        href="/signup" 
        className="text-grade1Nordic-blue hover:text-grade1Nordic-blue/80 font-normal transition-colors"
      >
        Opret konto
      </Link>
    </p>
  </div>
</form>
```

### Danish UI Text

```typescript
loginPage: {
  title: 'Mattelektioner',
  subtitle: 'Log ind for at fortsætte',
  emailLabel: 'E-mail',
  emailPlaceholder: 'din@email.dk',
  passwordLabel: 'Adgangskode',
  passwordPlaceholder: '••••••••',
  forgotPassword: 'Glemt adgangskode?',
  loginButton: 'Log ind',
  loggingIn: 'Logger ind...',
  noAccount: 'Har du ikke en konto?',
  createAccount: 'Opret konto',
  backToHome: '← Tilbage til forsiden',
  errorRequired: 'Venligst udfyld alle felter',
  errorInvalidCredentials: 'Ugyldig e-mail eller adgangskode',
},
```

### Design Notes
- **No gradients:** Solid Nordic Blue for primary button
- **Minimal borders:** 1px, muted gray (#D8D8D8)
- **Generous spacing:** space-y-6 between form fields
- **Large touch targets:** py-3 md:py-4 (48px minimum)
- **Focus states:** Blue ring with reduced opacity
- **Disabled state:** 50% opacity, no hover effects
- **Error messages:** Soft coral background, not harsh red

---

## 2. Signup Page (Tilmelding)

### Two-Step Flow

**Step 1: Parent Information** (Email & Password)  
**Step 2: Child Profile** (Username, Display Name, Grade, Avatar)

### Step 1: Parent Account Creation

```tsx
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
  <div className="w-full max-w-md">
    
    {/* Progress Indicator */}
    <div className="mb-8">
      <div className="flex items-center justify-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-grade1Nordic-blue text-white 
                          flex items-center justify-center text-sm font-medium">
            1
          </div>
          <span className="text-sm text-grade1Nordic-charcoal">Forælder</span>
        </div>
        <div className="w-12 h-0.5 bg-grade1Nordic-mist"></div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-grade1Nordic-mist text-grade1Nordic-stone 
                          flex items-center justify-center text-sm font-medium">
            2
          </div>
          <span className="text-sm text-grade1Nordic-stone">Barn</span>
        </div>
      </div>
    </div>

    {/* Header */}
    <header className="text-center mb-10">
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        Opret konto
      </h1>
      <p className="text-base md:text-lg text-grade1Nordic-stone">
        Vi starter med dine oplysninger
      </p>
    </header>

    {/* Form Card */}
    <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
      <form onSubmit={handleParentSubmit} className="space-y-6">
        
        {/* Parent Email */}
        <div>
          <label htmlFor="parentEmail" className="block text-sm md:text-base font-normal text-grade1Nordic-charcoal mb-2">
            Din e-mail (forælder)
          </label>
          <input
            id="parentEmail"
            type="email"
            value={parentEmail}
            onChange={(e) => setParentEmail(e.target.value)}
            className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                       bg-grade1Nordic-snow text-grade1Nordic-charcoal
                       focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                       focus:ring-grade1Nordic-blue/20 transition-all
                       placeholder:text-grade1Nordic-stone"
            placeholder="forælder@email.dk"
            aria-required="true"
          />
          <p className="mt-2 text-xs text-grade1Nordic-stone">
            Vi bruger din e-mail til at sende opdateringer om barnets fremgang
          </p>
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm md:text-base font-normal text-grade1Nordic-charcoal mb-2">
            Adgangskode
          </label>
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
            placeholder="Mindst 6 tegn"
            aria-required="true"
            aria-describedby="password-requirements"
          />
          <p id="password-requirements" className="mt-2 text-xs text-grade1Nordic-stone">
            Mindst 6 tegn
          </p>
        </div>

        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm md:text-base font-normal text-grade1Nordic-charcoal mb-2">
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
            aria-required="true"
          />
        </div>

        {/* Error Message */}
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
                     transition-colors disabled:opacity-50
                     focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue 
                     focus:ring-offset-2"
        >
          {loading ? 'Opretter...' : 'Fortsæt til barnets profil →'}
        </button>
      </form>
    </div>

    {/* Login Link */}
    <div className="mt-8 text-center">
      <p className="text-grade1Nordic-stone text-sm">
        Har du allerede en konto?{' '}
        <Link href="/login" className="text-grade1Nordic-blue hover:text-grade1Nordic-blue/80 transition-colors">
          Log ind
        </Link>
      </p>
    </div>
  </div>
</div>
```

### Step 2: Child Profile Creation

```tsx
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
  <div className="w-full max-w-2xl">
    
    {/* Progress Indicator */}
    <div className="mb-8">
      <div className="flex items-center justify-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-grade1Nordic-green text-white 
                          flex items-center justify-center text-sm">
            ✓
          </div>
          <span className="text-sm text-grade1Nordic-stone">Forælder</span>
        </div>
        <div className="w-12 h-0.5 bg-grade1Nordic-blue"></div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-grade1Nordic-blue text-white 
                          flex items-center justify-center text-sm font-medium">
            2
          </div>
          <span className="text-sm text-grade1Nordic-charcoal">Barn</span>
        </div>
      </div>
    </div>

    {/* Header */}
    <header className="text-center mb-10">
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        Nu skal dit barn oprette sin profil!
      </h1>
      <p className="text-base md:text-lg text-grade1Nordic-stone">
        Lad dit barn vælge navn og avatar
      </p>
    </header>

    {/* Profile Card */}
    <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
      <form onSubmit={handleChildSubmit} className="space-y-8">
        
        {/* Avatar Selection */}
        <div>
          <label className="block text-base md:text-lg font-normal text-grade1Nordic-charcoal mb-4">
            Vælg din avatar
          </label>
          <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {avatars.map((avatar) => (
              <button
                key={avatar.id}
                type="button"
                onClick={() => setSelectedAvatar(avatar.id)}
                className={`
                  w-full aspect-square rounded-2xl border-2 p-3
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
            aria-required="true"
          />
          <p className="mt-2 text-xs text-grade1Nordic-stone">
            Dette er navnet, der vises på dit dashboard
          </p>
        </div>

        {/* Username */}
        <div>
          <label htmlFor="username" className="block text-base md:text-lg font-normal text-grade1Nordic-charcoal mb-3">
            Vælg et brugernavn
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
            className="w-full px-4 py-3 md:py-4 text-base md:text-lg border border-grade1Nordic-mist rounded-xl 
                       bg-grade1Nordic-snow text-grade1Nordic-charcoal
                       focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                       focus:ring-grade1Nordic-blue/20 transition-all
                       placeholder:text-grade1Nordic-stone"
            placeholder="F.eks. emma123"
            maxLength={15}
            pattern="[a-z0-9]+"
            aria-required="true"
          />
          <p className="mt-2 text-xs text-grade1Nordic-stone">
            Kun småt bogstaver og tal, ingen mellemrum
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
                  px-6 py-4 rounded-xl border-2 transition-all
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

        {/* Error Message */}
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
          disabled={loading || !selectedAvatar || !displayName || !username || !gradeLevel}
          className="w-full px-6 py-4 bg-grade1Nordic-green text-white text-base md:text-lg
                     font-normal rounded-xl hover:bg-grade1Nordic-green/90 
                     transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                     focus:outline-none focus:ring-2 focus:ring-grade1Nordic-green 
                     focus:ring-offset-2"
        >
          {loading ? 'Opretter profil...' : 'Start min matematikrejse! 🚀'}
        </button>
      </form>
    </div>
  </div>
</div>
```

### Avatar Options

```typescript
const avatars = [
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

### Danish UI Text

```typescript
signupPage: {
  // Step 1: Parent
  step1Title: 'Opret konto',
  step1Subtitle: 'Vi starter med dine oplysninger',
  parentEmailLabel: 'Din e-mail (forælder)',
  parentEmailPlaceholder: 'forælder@email.dk',
  parentEmailHelp: 'Vi bruger din e-mail til at sende opdateringer om barnets fremgang',
  passwordLabel: 'Adgangskode',
  passwordPlaceholder: 'Mindst 6 tegn',
  passwordHelp: 'Mindst 6 tegn',
  confirmPasswordLabel: 'Bekræft adgangskode',
  confirmPasswordPlaceholder: 'Gentag adgangskode',
  continueButton: 'Fortsæt til barnets profil →',
  
  // Step 2: Child
  step2Title: 'Nu skal dit barn oprette sin profil!',
  step2Subtitle: 'Lad dit barn vælge navn og avatar',
  chooseAvatar: 'Vælg din avatar',
  displayNameLabel: 'Hvad vil du hedde?',
  displayNamePlaceholder: 'F.eks. Emma',
  displayNameHelp: 'Dette er navnet, der vises på dit dashboard',
  usernameLabel: 'Vælg et brugernavn',
  usernamePlaceholder: 'F.eks. emma123',
  usernameHelp: 'Kun små bogstaver og tal, ingen mellemrum',
  gradeLevelLabel: 'Hvilken klasse går du i?',
  finishButton: 'Start min matematikrejse! 🚀',
  
  // Progress stepper
  stepParent: 'Forælder',
  stepChild: 'Barn',
  
  // Errors
  errorAllFields: 'Venligst udfyld alle felter',
  errorPasswordMismatch: 'Adgangskoderne stemmer ikke overens',
  errorPasswordShort: 'Adgangskoden skal være mindst 6 tegn',
  errorUsernameShort: 'Brugernavnet skal være mindst 3 tegn',
  errorUsernameInvalid: 'Kun små bogstaver og tal tilladt',
  errorEmailInUse: 'Denne e-mail er allerede i brug',
},
```

---

## 3. Password Reset Flow

### Step 1: Request Reset

```tsx
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
  <div className="w-full max-w-md">
    
    {/* Header */}
    <header className="text-center mb-10">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-grade1Nordic-blue/10 
                      flex items-center justify-center">
        <Mail className="w-8 h-8 text-grade1Nordic-blue" strokeWidth={1.5} />
      </div>
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        Glemt adgangskode?
      </h1>
      <p className="text-base md:text-lg text-grade1Nordic-stone">
        Ingen problem! Vi sender dig et link til at nulstille den
      </p>
    </header>

    {/* Reset Card */}
    <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
      <form onSubmit={handleResetRequest} className="space-y-6">
        
        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-sm md:text-base font-normal text-grade1Nordic-charcoal mb-2">
            Din e-mail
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
            placeholder="din@email.dk"
            aria-required="true"
          />
        </div>

        {/* Success Message */}
        {sent && (
          <div className="bg-grade1Nordic-green/10 border border-grade1Nordic-green/30 
                          text-grade1Nordic-charcoal px-4 py-3 rounded-xl text-sm"
               role="status">
            📧 Vi har sendt et link til din e-mail. Tjek din indbakke!
          </div>
        )}

        {/* Error Message */}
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
          disabled={loading || sent}
          className="w-full px-6 py-3 md:py-4 bg-grade1Nordic-blue text-white text-base 
                     font-normal rounded-xl hover:bg-grade1Nordic-blue/90 
                     transition-colors disabled:opacity-50
                     focus:outline-none focus:ring-2 focus:ring-grade1Nordic-blue 
                     focus:ring-offset-2"
        >
          {loading ? 'Sender...' : sent ? 'Link sendt!' : 'Send nulstillingslink'}
        </button>
      </form>
    </div>

    {/* Back to Login */}
    <div className="mt-8 text-center">
      <Link href="/login" className="text-grade1Nordic-stone hover:text-grade1Nordic-charcoal transition-colors">
        ← Tilbage til login
      </Link>
    </div>
  </div>
</div>
```

### Step 2: New Password Entry

```tsx
<div className="min-h-screen bg-grade1Nordic-snow flex items-center justify-center px-4 py-12">
  <div className="w-full max-w-md">
    
    {/* Header */}
    <header className="text-center mb-10">
      <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-grade1Nordic-green/10 
                      flex items-center justify-center">
        <Lock className="w-8 h-8 text-grade1Nordic-green" strokeWidth={1.5} />
      </div>
      <h1 className="text-3xl md:text-4xl font-medium text-grade1Nordic-charcoal mb-3">
        Ny adgangskode
      </h1>
      <p className="text-base md:text-lg text-grade1Nordic-stone">
        Vælg en ny adgangskode til din konto
      </p>
    </header>

    {/* New Password Card */}
    <div className="bg-grade1Nordic-birch rounded-2xl p-8 md:p-10 border border-grade1Nordic-mist">
      <form onSubmit={handleNewPassword} className="space-y-6">
        
        {/* New Password */}
        <div>
          <label htmlFor="newPassword" className="block text-sm md:text-base font-normal text-grade1Nordic-charcoal mb-2">
            Ny adgangskode
          </label>
          <input
            id="newPassword"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                       bg-grade1Nordic-snow text-grade1Nordic-charcoal
                       focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                       focus:ring-grade1Nordic-blue/20 transition-all
                       placeholder:text-grade1Nordic-stone"
            placeholder="Mindst 6 tegn"
            aria-required="true"
          />
        </div>

        {/* Confirm New Password */}
        <div>
          <label htmlFor="confirmNewPassword" className="block text-sm md:text-base font-normal text-grade1Nordic-charcoal mb-2">
            Bekræft ny adgangskode
          </label>
          <input
            id="confirmNewPassword"
            type="password"
            value={confirmNewPassword}
            onChange={(e) => setConfirmNewPassword(e.target.value)}
            className="w-full px-4 py-3 md:py-4 text-base border border-grade1Nordic-mist rounded-xl 
                       bg-grade1Nordic-snow text-grade1Nordic-charcoal
                       focus:outline-none focus:border-grade1Nordic-blue focus:ring-2 
                       focus:ring-grade1Nordic-blue/20 transition-all
                       placeholder:text-grade1Nordic-stone"
            placeholder="Gentag adgangskode"
            aria-required="true"
          />
        </div>

        {/* Error Message */}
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
          className="w-full px-6 py-3 md:py-4 bg-grade1Nordic-green text-white text-base 
                     font-normal rounded-xl hover:bg-grade1Nordic-green/90 
                     transition-colors disabled:opacity-50
                     focus:outline-none focus:ring-2 focus:ring-grade1Nordic-green 
                     focus:ring-offset-2"
        >
          {loading ? 'Gemmer...' : 'Gem ny adgangskode'}
        </button>
      </form>
    </div>
  </div>
</div>
```

### Danish UI Text

```typescript
passwordReset: {
  // Request reset
  requestTitle: 'Glemt adgangskode?',
  requestSubtitle: 'Ingen problem! Vi sender dig et link til at nulstille den',
  emailLabel: 'Din e-mail',
  emailPlaceholder: 'din@email.dk',
  sendLinkButton: 'Send nulstillingslink',
  sendingLink: 'Sender...',
  linkSent: 'Link sendt!',
  linkSentMessage: '📧 Vi har sendt et link til din e-mail. Tjek din indbakke!',
  backToLogin: '← Tilbage til login',
  
  // New password
  newPasswordTitle: 'Ny adgangskode',
  newPasswordSubtitle: 'Vælg en ny adgangskode til din konto',
  newPasswordLabel: 'Ny adgangskode',
  newPasswordPlaceholder: 'Mindst 6 tegn',
  confirmNewPasswordLabel: 'Bekræft ny adgangskode',
  confirmNewPasswordPlaceholder: 'Gentag adgangskode',
  savePasswordButton: 'Gem ny adgangskode',
  savingPassword: 'Gemmer...',
  passwordUpdated: '✓ Adgangskode opdateret!',
  
  // Errors
  errorEmailRequired: 'E-mail er påkrævet',
  errorEmailNotFound: 'E-mail ikke fundet',
  errorPasswordMismatch: 'Adgangskoderne stemmer ikke overens',
  errorPasswordShort: 'Adgangskoden skal være mindst 6 tegn',
  errorInvalidToken: 'Link er udløbet. Anmod om et nyt',
},
```

---

## Design Guidelines

### Interactive States

#### Input Fields
- **Default:** `border-grade1Nordic-mist bg-grade1Nordic-snow`
- **Focus:** `border-grade1Nordic-blue ring-2 ring-grade1Nordic-blue/20`
- **Error:** `border-grade1Nordic-coral ring-2 ring-grade1Nordic-coral/20`
- **Disabled:** `opacity-50 cursor-not-allowed`

#### Buttons
- **Primary (Blue):** `bg-grade1Nordic-blue hover:bg-grade1Nordic-blue/90`
- **Success (Green):** `bg-grade1Nordic-green hover:bg-grade1Nordic-green/90`
- **Disabled:** `opacity-50 cursor-not-allowed` (no hover)
- **Focus:** `ring-2 ring-[color] ring-offset-2`

#### Avatar Selection
- **Unselected:** `border-grade1Nordic-mist bg-grade1Nordic-snow`
- **Hover:** `border-grade1Nordic-blue/50 scale-102`
- **Selected:** `border-grade1Nordic-blue bg-grade1Nordic-blue/10 scale-105`

#### Grade Selection
- **Unselected:** `border-grade1Nordic-mist bg-grade1Nordic-snow text-grade1Nordic-charcoal`
- **Hover:** `border-grade1Nordic-blue/50`
- **Selected:** `border-grade1Nordic-blue bg-grade1Nordic-blue text-white`

### Accessibility Requirements

- **ARIA labels:** All form fields must have associated labels
- **ARIA required:** Use `aria-required="true"` on required fields
- **ARIA invalid:** Use `aria-invalid="true"` on fields with errors
- **ARIA describedby:** Link help text to inputs with `aria-describedby`
- **Focus visible:** Clear focus rings on all interactive elements
- **Keyboard navigation:** Tab order follows visual order
- **Screen readers:** Error messages in `role="alert"`, success in `role="status"`
- **Touch targets:** Minimum 44x44px (py-3 = 48px with text)

### Animation Guidelines

- **Transitions:** `transition-colors` (200ms) for color changes
- **Hover scale:** `hover:scale-105` for avatars only (subtle)
- **No entrance animations:** Content appears immediately
- **Loading states:** Text changes only (no spinners)
- **Success states:** Checkmark icon, green background

### Mobile Responsiveness

- **Breakpoints:** Mobile-first, then `md:` (768px+)
- **Padding:** `px-4` mobile, `px-10` desktop
- **Font sizes:** `text-base` mobile, `text-lg` desktop for body
- **Touch targets:** Always 44px minimum (use `py-3` or `py-4`)
- **Grid columns:** `grid-cols-4 md:grid-cols-6` for avatars
- **Form width:** `max-w-md` for forms, `max-w-2xl` for profile creation

---

## Component Props

### LoginForm Component

```typescript
interface LoginFormProps {
  onSuccess?: (user: User) => void;
  redirectTo?: string;
  initialEmail?: string;
}
```

### SignupForm Component

```typescript
interface SignupFormProps {
  onSuccess?: (user: User) => void;
  redirectTo?: string;
  step?: 1 | 2; // Parent or Child
}

interface Avatar {
  id: string;
  emoji: string;
  name: string;
}
```

### PasswordResetForm Component

```typescript
interface PasswordResetFormProps {
  mode: 'request' | 'reset';
  token?: string; // For reset mode
  onSuccess?: () => void;
}
```

---

## Implementation Checklist

### Phase 1: Login Page
- [ ] Create Nordic login form with Danish text
- [ ] Remove gradients, use solid Nordic Blue
- [ ] Update focus states to Nordic Blue rings
- [ ] Add ARIA labels and accessibility
- [ ] Test keyboard navigation
- [ ] Verify mobile responsiveness

### Phase 2: Signup Flow
- [ ] Implement two-step signup (parent → child)
- [ ] Create avatar selection grid
- [ ] Add grade level selection buttons
- [ ] Implement form validation with Danish errors
- [ ] Add progress indicator between steps
- [ ] Test complete signup flow

### Phase 3: Password Reset
- [ ] Create password reset request page
- [ ] Create new password entry page
- [ ] Add email sending confirmation
- [ ] Implement token validation
- [ ] Add success/error messages in Danish

### Phase 4: Testing
- [ ] Test all forms on mobile devices
- [ ] Verify WCAG AA compliance
- [ ] Test with screen reader (Danish)
- [ ] Validate all error messages display correctly
- [ ] Test signup flow with real child users

---

**Document Version:** 1.0  
**Last Updated:** February 20, 2026  
**Target Issues:** #3 (Authentication UI)  
**Ready for Implementation:** Yes
