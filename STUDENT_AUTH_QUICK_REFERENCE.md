# Student Auth UI - Quick Reference

**Fast lookup guide for developers implementing the student authentication system**

---

## 🎨 Color Palette (Nordic)

```typescript
// Use these Tailwind classes:
bg-grade1Nordic-snow      // #F9F8F6 - Page backgrounds
bg-grade1Nordic-birch     // #FDFCFB - Card backgrounds
bg-grade1Nordic-blue      // #8FB9D9 - Primary buttons, links
bg-grade1Nordic-green     // #A8C5A6 - Success states
bg-grade1Nordic-coral     // #E6A89C - Warm accents
bg-grade1Nordic-sand      // #E8DCC4 - Subtle accents

text-grade1Nordic-charcoal  // #4A4A4A - Primary text
text-grade1Nordic-stone     // #989898 - Secondary text
border-grade1Nordic-mist    // #D8D8D8 - Borders
```

---

## 🧩 Component Quick Copy

### Primary Button
```tsx
<button className="w-full h-14 bg-grade1Nordic-blue text-white rounded-xl
                   font-medium text-lg hover:brightness-110 active:scale-98
                   transition-all focus:outline-none focus:ring-4 
                   focus:ring-grade1Nordic-blue/30">
  Næste
</button>
```

### Input Field
```tsx
<input className="w-full px-4 py-3 rounded-xl border-2 border-grade1Nordic-mist 
                  bg-grade1Nordic-birch text-grade1Nordic-charcoal
                  focus:border-grade1Nordic-blue focus:ring-4 
                  focus:ring-grade1Nordic-blue/20 transition-all 
                  outline-none text-lg" />
```

### Card Container
```tsx
<div className="bg-grade1Nordic-birch border-2 border-grade1Nordic-mist
                rounded-3xl p-8 hover:border-grade1Nordic-blue 
                hover:scale-[1.02] transition-all" />
```

### Error Message
```tsx
<p className="text-sm text-red-600 mt-2 flex items-center gap-1">
  <span>⚠️</span>
  <span>Forkert e-mail eller adgangskode</span>
</p>
```

---

## 📱 Routes

```
/signup           → Step 1-4 signup flow
/login            → Login form
/                 → Homepage (auth state aware)
/grade-select     → Grade selector with progress
/grade/[id]       → Grade dashboard (redirect target)
/forgot-password  → Password reset flow
```

---

## 🔢 Avatar List

```typescript
const AVATARS = [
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

---

## 🎓 Grade Data

```typescript
const GRADES = [
  { id: 1, name: 'Klasse 1', icon: '🎈', description: 'Tælle, lægge sammen, trække fra' },
  { id: 2, name: 'Klasse 2', icon: '🌱', description: 'Gange, dele, mønstre' },
  { id: 3, name: 'Klasse 3', icon: '🚀', description: 'Brøker, decimaltal, geometri' },
  { id: 4, name: 'Klasse 4', icon: '🏆', description: 'Algebra, areal, volumen' },
  { id: 5, name: 'Klasse 5', icon: '🌟', description: 'Procenter, koordinater, ligninger' },
];
```

---

## ✅ Validation Rules

### Email
```typescript
pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
required: 'Email er påkrævet'
invalid: 'Indtast en gyldig e-mail adresse'
```

### Password
```typescript
minLength: 8
required: 'Adgangskode er påkrævet'
tooShort: 'Adgangskode skal være mindst 8 tegn'
noMatch: 'Adgangskoder matcher ikke'
```

### Display Name
```typescript
minLength: 2
maxLength: 20
pattern: /^[a-zA-ZæøåÆØÅ\s'-]+$/
required: 'Indtast dit navn'
invalid: 'Brug kun bogstaver, mellemrum og bindestreg'
```

---

## 🌐 Key Danish Phrases

```typescript
'Opret en konto'              // Create account
'Velkommen tilbage!'          // Welcome back!
'Hvad hedder du?'             // What's your name?
'Vælg din avatar'             // Choose your avatar
'Hvilken klasse går du i?'    // What grade are you in?
'Log ind'                     // Log in
'Kom i gang'                  // Get started
'Næste'                       // Next
'Tilbage'                     // Back
'Glemt adgangskode?'          // Forgot password?
'Husk mig'                    // Remember me
'Indlæser...'                 // Loading...
'Forkert e-mail eller adgangskode'  // Wrong email or password
```

---

## 🔐 Supabase Auth Flow

### Signup
```typescript
// 1. Create auth user
const { data, error } = await supabase.auth.signUp({
  email,
  password,
});

// 2. Create profile
await supabase.from('user_profiles').insert({
  user_id: data.user.id,
  display_name: displayName,
  avatar_id: avatarId,
  current_grade_id: gradeId,
  last_grade_id: gradeId,
});

// 3. Redirect
router.push(`/grade/${gradeId}`);
```

### Login
```typescript
// 1. Sign in
const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password,
});

// 2. Get profile
const { data: profile } = await supabase
  .from('user_profiles')
  .select('*')
  .eq('user_id', data.user.id)
  .single();

// 3. Redirect
if (profile.current_grade_id) {
  router.push(`/grade/${profile.current_grade_id}`);
} else {
  router.push('/grade-select');
}
```

### Logout
```typescript
await supabase.auth.signOut();
router.push('/');
```

---

## 📐 Spacing Scale

```
gap-3   →  12px  (avatar grid)
gap-4   →  16px  (form elements)
gap-6   →  24px  (form sections)
gap-8   →  32px  (page sections)
gap-10  →  40px  (major sections)

p-4     →  16px
p-6     →  24px  (cards)
p-8     →  32px  (grade cards)

mb-6    →  24px
mb-10   →  40px  (step sections)
mb-12   →  48px  (page sections)
```

---

## 🎯 Touch Targets

```
Primary button:   h-14  (56px) ✅
Secondary button: h-12  (48px) ✅
Input field:      py-3  (48px total) ✅
Avatar tile:      aspect-square + p-3 (72px) ✅
Checkbox:         w-5 h-5 (20px) ✅
Links:            min-h-11 (44px) ✅
```

---

## 🎬 Animation Timings

```typescript
// Buttons
hover:brightness-110
active:scale-98
transition-all duration-200

// Cards
hover:scale-[1.02]
transition-all duration-300

// Page transitions
initial={{ opacity: 0, x: 20 }}
animate={{ opacity: 1, x: 0 }}
exit={{ opacity: 0, x: -20 }}
transition={{ duration: 0.3 }}

// Loading spinner
<span className="animate-spin">⏳</span>
```

---

## 🧪 Error Messages (Danish)

```typescript
const errors = {
  invalidCredentials: 'Forkert e-mail eller adgangskode',
  emailNotConfirmed: 'Bekræft venligst din e-mail først',
  emailAlreadyExists: 'Denne e-mail er allerede registreret',
  networkError: 'Ingen internetforbindelse',
  serverError: 'Der opstod en fejl. Prøv venligst igen.',
  emailRequired: 'Email er påkrævet',
  passwordRequired: 'Adgangskode er påkrævet',
  nameRequired: 'Indtast dit navn',
  avatarRequired: 'Vælg en avatar',
};
```

---

## 📱 Responsive Breakpoints

```tsx
// Mobile (default)
<div className="px-4 text-3xl grid-cols-1" />

// Tablet (md: 768px+)
<div className="md:px-6 md:text-4xl md:grid-cols-2" />

// Desktop (lg: 1024px+)
<div className="lg:px-8 lg:text-5xl lg:grid-cols-3" />
```

---

## ♿ Accessibility Checklist

- [ ] All inputs have labels
- [ ] Error messages have `role="alert"`
- [ ] Focus indicators visible (ring-4)
- [ ] Keyboard navigation works
- [ ] ARIA labels on icon buttons
- [ ] Loading states have `aria-busy="true"`
- [ ] Form validation errors announce to screen readers
- [ ] Color contrast meets WCAG AA (4.5:1 minimum)

---

## 🚀 Implementation Order

1. Create `/signup` route with Step 1 (email/password)
2. Add Step 2 (display name)
3. Add Step 3 (avatar - reuse existing component)
4. Add Step 4 (grade selection)
5. Wire up signup completion → database insert
6. Create `/login` route
7. Update homepage with auth state detection
8. Update `/grade-select` to show progress
9. Add logout functionality to header
10. Test entire flow end-to-end

---

## 📦 Reusable Components

These already exist in the codebase:

✅ `AvatarSelector` - Use for Step 3  
✅ Grade colors in Tailwind config  
✅ Inter font configured  
✅ Danish translations in `src/translations/da.ts`  

These need to be created:

❌ `ProgressBar` (signup steps)  
❌ `EmailInput` (with validation)  
❌ `PasswordInput` (with show/hide)  
❌ `SignupStepper` (state machine)  

---

**For full details, see [STUDENT_AUTH_UI_DESIGN.md](STUDENT_AUTH_UI_DESIGN.md)**
