/**
 * Danish Translations for MathLessons
 * 
 * Complete UI translation library
 */

export const da = {
  // Common
  common: {
    loading: 'Indlæser...',
    error: 'Fejl',
    retry: 'Prøv igen',
    close: 'Luk',
    cancel: 'Annuller',
    save: 'Gem',
    continue: 'Fortsæt',
    back: 'Tilbage',
    next: 'Næste',
    finish: 'Færdig',
    submit: 'Indsend',
  },

  // Navigation
  nav: {
    home: 'Hjem',
    lessons: 'Lektioner',
    progress: 'Fremskridt',
    achievements: 'Præstationer',
    profile: 'Profil',
    logout: 'Log ud',
  },

  // Dashboard
  dashboard: {
    welcome: 'Velkommen',
    welcomeBack: 'Velkommen tilbage',
    points: 'Point',
    streak: 'Stribe',
    days: 'dage',
    lessonsCompleted: 'Færdige lektioner',
    stars: 'Stjerner',
    startLesson: 'Start lektion',
    continueLesson: 'Fortsæt lektion',
    reviewLesson: 'Gennemse lektion',
    locked: 'Låst',
    unlockBy: 'Lås op ved at fuldføre',
    minutes: 'minutter',
    exercises: 'øvelser',
    easy: 'Let',
    medium: 'Mellem',
    hard: 'Svær',
  },

  // Exercise Session
  exercise: {
    exercise: 'Øvelse',
    of: 'af',
    checkAnswer: 'Tjek svar',
    nextExercise: 'Næste øvelse',
    showHint: 'Vis tip',
    hideHint: 'Skjul tip',
    hint: 'Tip',
    correct: 'Rigtigt!',
    incorrect: 'Prøv igen!',
    wellDone: 'Godt klaret!',
    tryAgain: 'Prøv en gang til',
    almostThere: 'Næsten der!',
    keepGoing: 'Bliv ved!',
    excellent: 'Fremragende!',
    amazing: 'Fantastisk!',
    goodJob: 'Godt arbejde!',
    typeYourAnswer: 'Indtast dit svar',
    selectAnAnswer: 'Vælg et svar',
    dragAndDrop: 'Træk og slip',
    placeholder: 'Dit svar',
  },

  // Completion
  completion: {
    lessonComplete: 'Lektion fuldført!',
    congratulations: 'Tillykke!',
    youScored: 'Du scorede',
    youEarned: 'Du fik',
    pointsEarned: 'point optjent',
    starsEarned: 'stjerner optjent',
    perfectScore: 'Perfekt score!',
    greatWork: 'Flot arbejde!',
    goodEffort: 'Godt forsøg!',
    keepPracticing: 'Bliv ved med at øve!',
    backToDashboard: 'Tilbage til oversigt',
    tryAgainForMoreStars: 'Prøv igen for flere stjerner',
    nextLesson: 'Næste lektion',
  },

  // Feedback Messages
  feedback: {
    correct: [
      'Rigtig!',
      'Godt klaret!',
      'Perfekt!',
      'Fremragende!',
      'Du er god!',
      'Sådan!',
      'Super!',
      'Wow!',
    ],
    incorrect: [
      'Prøv igen!',
      'Ikke helt!',
      'Næsten!',
      'Tæt på!',
      'Fortsæt med at prøve!',
    ],
  },

  // Auth
  auth: {
    login: 'Log ind',
    signup: 'Tilmeld',
    logout: 'Log ud',
    email: 'Email',
    password: 'Adgangskode',
    displayName: 'Navn',
    username: 'Brugernavn',
    gradeLevel: 'Klassetrin',
    selectGrade: 'Vælg klassetrin',
    grade1: '1. klasse',
    grade2: '2. klasse',
    grade3: '3. klasse',
    grade4: '4. klasse',
    grade5: '5. klasse',
    forgotPassword: 'Glemt adgangskode?',
    noAccount: 'Har du ikke en konto?',
    hasAccount: 'Har du allerede en konto?',
    signInWithGoogle: 'Log ind med Google',
    signInWithEmail: 'Log ind med email',
  },

  // Errors
  errors: {
    generic: 'Noget gik galt. Prøv igen.',
    network: 'Netværksfejl. Tjek din forbindelse.',
    notFound: 'Ikke fundet',
    unauthorized: 'Du skal være logget ind',
    validation: 'Ugyldige data',
    timeout: 'Anmodningen tog for lang tid',
  },

  // Achievements
  achievements: {
    unlocked: 'Låst op!',
    newAchievement: 'Ny præstation!',
    viewAll: 'Se alle præstationer',
    locked: 'Låst',
    progress: 'Fremskridt',
  },

  // Parent Dashboard
  parent: {
    parentDashboard: 'For forældre',
    childProgress: 'Dit barns fremskridt',
    weeklyActivity: 'Ugentlig aktivitet',
    strengths: 'Styrker',
    areasToImprove: 'Områder at forbedre',
    recentActivity: 'Seneste aktivitet',
    viewDetails: 'Se detaljer',
  },

  // Topics
  topics: {
    counting: 'Tælling',
    addition: 'Addition',
    subtraction: 'Subtraktion',
    multiplication: 'Multiplikation',
    division: 'Division',
    shapes: 'Former',
    fractions: 'Brøker',
    measurement: 'Måling',
    time: 'Tid',
    money: 'Penge',
    patterns: 'Mønstre',
    geometry: 'Geometri',
  },

  // Time
  time: {
    now: 'Nu',
    today: 'I dag',
    yesterday: 'I går',
    thisWeek: 'Denne uge',
    lastWeek: 'Sidste uge',
    thisMonth: 'Denne måned',
    ago: 'siden',
    minutesAgo: 'minutter siden',
    hoursAgo: 'timer siden',
    daysAgo: 'dage siden',
  },
} as const;

export type Translation = typeof da;

// Helper function to get nested translation
export function t(key: string, replacements?: Record<string, string | number>): string {
  const keys = key.split('.');
  let value: any = da;

  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) {
      console.warn(`Translation key not found: ${key}`);
      return key;
    }
  }

  if (typeof value !== 'string') {
    console.warn(`Translation value is not a string: ${key}`);
    return key;
  }

  // Replace placeholders like {{name}}
  if (replacements) {
    return value.replace(/\{\{(\w+)\}\}/g, (_, key) => {
      return replacements[key]?.toString() || '';
    });
  }

  return value;
}

// Get random feedback message
export function getRandomFeedback(type: 'correct' | 'incorrect'): string {
  const messages = da.feedback[type];
  return messages[Math.floor(Math.random() * messages.length)];
}
