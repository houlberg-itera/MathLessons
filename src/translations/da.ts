/**
 * Danish (da) Translation File
 * Target: Danish children ages 6-11 (grades 1-5)
 * Language style: Informal "du" (not formal "De")
 */

const da = {
  common: {
    // General UI
    welcome: 'Velkommen',
    hello: 'Hej',
    goodbye: 'Farvel',
    yes: 'Ja',
    no: 'Nej',
    ok: 'OK',
    cancel: 'Annuller',
    save: 'Gem',
    delete: 'Slet',
    edit: 'Rediger',
    close: 'Luk',
    back: 'Tilbage',
    next: 'Næste',
    previous: 'Forrige',
    continue: 'Fortsæt',
    start: 'Start',
    finish: 'Afslut',
    loading: 'Indlæser...',
    error: 'Fejl',
    success: 'Succes',
    
    // Time-based greetings
    goodMorning: 'God morgen',
    goodAfternoon: 'God eftermiddag',
    goodEvening: 'God aften',
    goodNight: 'God nat',
    
    // Common phrases
    readyToLearn: 'Klar til at lære matematik i dag?',
    letsGo: 'Lad os komme i gang',
    tryAgain: 'Prøv igen',
    wellDone: 'Godt klaret',
    excellent: 'Fremragende',
    amazing: 'Fantastisk',
    keepGoing: 'Fortsæt',
    youreDoingGreat: 'Du klarer det godt',
    almostThere: 'Næsten der',
    
    // Numbers and units
    point: 'Point',
    points: 'Point',
    star: 'Stjerne',
    stars: 'Stjerner',
    badge: 'Præmie',
    badges: 'Præmier',
    day: 'Dag',
    days: 'Dage',
    week: 'Uge',
    weeks: 'Uger',
    month: 'Måned',
    months: 'Måneder',
  },

  navigation: {
    home: 'Hjem',
    dashboard: 'Oversigt',
    lessons: 'Lektioner',
    profile: 'Profil',
    settings: 'Indstillinger',
    logout: 'Log ud',
    login: 'Log ind',
    signup: 'Tilmeld',
    
    // Breadcrumbs
    gradeSelect: 'Klassevalg',
    backToGradeSelect: 'Tilbage til klassevalg',
    backToDashboard: 'Tilbage til oversigt',
    backToLessons: 'Tilbage til lektioner',
    
    // Menu items
    myProgress: 'Min fremgang',
    myAchievements: 'Mine præmier',
    myStats: 'Min statistik',
  },

  dashboard: {
    // Header
    welcomeBack: 'Velkommen tilbage',
    welcomeName: 'Velkommen, {name}!',
    
    // Stats
    yourProgress: 'Din fremgang',
    quickStats: 'Hurtig statistik',
    lessonsCompleted: 'Fuldførte lektioner',
    totalPoints: 'Samlede point',
    currentStreak: 'Nuværende stribe',
    longestStreak: 'Længste stribe',
    dayStreak: 'Dagens stribe',
    averageScore: 'Gennemsnitlig score',
    
    // Learning Days (Issue #35)
    learningDays: 'Læringsdage',
    learningDaysLabel: 'dage hvor du har lært',
    learningDaysSingular: 'læringsdag',
    learningDaysPlural: 'læringsdage',
    learningDaysTooltip: 'Det samlede antal dage hvor du har lært noget nyt',
    
    // Progress
    progress: 'Fremgang',
    completionRate: 'Fuldførelsesrate',
    accuracy: 'Nøjagtighed',
    timeSpent: 'Tid brugt',
    
    // Sections
    recentLessons: 'Seneste lektioner',
    recommendedLessons: 'Anbefalede lektioner',
    continueLearning: 'Fortsæt med at lære',
  },

  lessons: {
    // General
    lesson: 'Lektion',
    lessons: 'Lektioner',
    startLesson: 'Start lektion',
    continueLesson: 'Fortsæt lektion',
    repeatLesson: 'Gentag lektion',
    completeLesson: 'Fuldfør lektion',
    
    // Status
    locked: 'Låst',
    unlocked: 'Ulåst',
    completed: 'Fuldført',
    inProgress: 'I gang',
    notStarted: 'Ikke startet',
    
    // Progress
    progress: 'Fremgang',
    stars: 'Stjerner',
    starsEarned: 'Stjerner optjent',
    pointsEarned: 'Point optjent',
    exercisesCompleted: 'Øvelser fuldført',
    timeRemaining: 'Tid tilbage',
    
    // Lesson types (Grade 1 specific)
    counting: 'Tælling',
    addition: 'Addition',
    subtraction: 'Subtraktion',
    shapes: 'Former',
    numbers: 'Tal',
    patterns: 'Mønstre',
    comparison: 'Sammenligning',
    measurement: 'Måling',
    
    // Difficulty
    easy: 'Let',
    medium: 'Medium',
    hard: 'Svær',
    
    // Instructions
    instructionsTitle: 'Sådan gør du',
    instructionsRead: 'Læs instruktionerne',
    allInstructions: 'Alle instruktioner',
  },

  feedback: {
    // Success messages
    correct: 'Rigtigt!',
    correctAnswer: 'Korrekt svar!',
    wellDone: 'Godt klaret!',
    excellent: 'Fremragende!',
    amazing: 'Fantastisk!',
    perfect: 'Perfekt!',
    greatJob: 'Godt arbejde!',
    keepItUp: 'Fortsæt det gode arbejde!',
    youreOnFire: 'Du er i flot form!',
    superb: 'Fantastisk!',
    wonderful: 'Vidunderligt!',
    
    // Encouragement (no harsh "wrong")
    tryAgain: 'Prøv igen',
    almostThere: 'Næsten!',
    keepTrying: 'Bliv ved med at prøve',
    thinkAgain: 'Tænk igen',
    notQuite: 'Ikke helt',
    closeButNotQuite: 'Tæt på, men ikke helt',
    giveitAnotherGo: 'Prøv én gang til',
    
    // Milestone messages
    firstLesson: 'Din første lektion fuldført!',
    firstStar: 'Din første stjerne!',
    tenlessons: '10 lektioner fuldført!',
    hundredPoints: '100 point optjent!',
    weekStreak: '1 uge i træk!',
    
    // Error messages (child-friendly)
    oops: 'Ups!',
    somethingWentWrong: 'Noget gik galt',
    tryAgainLater: 'Prøv igen senere',
    cannotLoadLesson: 'Kan ikke indlæse lektion',
    checkConnection: 'Tjek din internetforbindelse',
  },

  auth: {
    // Login
    login: 'Log ind',
    loginTitle: 'Log ind på din konto',
    loginSubtitle: 'Log ind for at fortsætte',
    email: 'E-mail',
    emailPlaceholder: 'din@email.dk',
    password: 'Adgangskode',
    passwordPlaceholder: '••••••••',
    forgotPassword: 'Glemt adgangskode?',
    rememberMe: 'Husk mig',
    loginButton: 'Log ind',
    loggingIn: 'Logger ind...',
    noAccount: 'Har du ikke en konto?',
    backToHome: '← Tilbage til forsiden',
    
    // Signup - Step 1 (Parent)
    signup: 'Tilmeld',
    signupTitle: 'Opret konto',
    signupSubtitle: 'Begynd din matematikrejse i dag!',
    step1Title: 'Opret konto',
    step1Subtitle: 'Vi starter med dine oplysninger',
    stepParent: 'Forælder',
    stepChild: 'Barn',
    parentEmailLabel: 'Din e-mail (forælder)',
    parentEmailPlaceholder: 'forælder@email.dk',
    parentEmailHelp: 'Vi bruger din e-mail til at sende opdateringer om barnets fremgang',
    passwordLabel: 'Adgangskode',
    passwordHelp: 'Mindst 6 tegn',
    confirmPassword: 'Bekræft adgangskode',
    confirmPasswordPlaceholder: 'Gentag adgangskode',
    continueToChild: 'Fortsæt til barnets profil →',
    creating: 'Opretter...',
    haveAccount: 'Har du allerede en konto?',
    
    // Signup - Step 2 (Child)
    step2Title: 'Nu skal dit barn oprette sin profil!',
    step2Subtitle: 'Lad dit barn vælge navn og avatar',
    chooseAvatar: 'Vælg din avatar',
    avatarLabel: 'Vælg {name} avatar',
    displayNameLabel: 'Hvad vil du hedde?',
    displayNamePlaceholder: 'F.eks. Emma',
    displayNameHelp: 'Dette er navnet, der vises på dit dashboard',
    usernameLabel: 'Vælg et brugernavn',
    usernamePlaceholder: 'F.eks. emma123',
    usernameHelp: 'Kun små bogstaver og tal, ingen mellemrum',
    gradeLevelLabel: 'Hvilken klasse går du i?',
    finishButton: 'Start min matematikrejse! 🚀',
    creatingProfile: 'Opretter profil...',
    
    // Password Reset
    resetTitle: 'Glemt adgangskode?',
    resetSubtitle: 'Ingen problem! Vi sender dig et link til at nulstille den',
    yourEmail: 'Din e-mail',
    sendResetLink: 'Send nulstillingslink',
    sendingLink: 'Sender...',
    linkSent: 'Link sendt!',
    linkSentMessage: '📧 Vi har sendt et link til din e-mail. Tjek din indbakke!',
    backToLogin: '← Tilbage til login',
    
    // Additional auth labels
    appTitle: 'Mattelektioner',
    loginTab: 'Log ind',
    signupTab: 'Opret konto',
    signupButton: 'Fortsæt til barnets profil →',
    signingUp: 'Opretter konto...',
    emailLabel: 'E-mail',
    emailLabelParent: 'E-mail (forælder)',
    emailPlaceholderParent: 'forælder@email.dk',
    passwordPlaceholderNew: 'Mindst 6 tegn',
    confirmPasswordLabel: 'Bekræft adgangskode',
    
    newPasswordTitle: 'Ny adgangskode',
    newPasswordSubtitle: 'Vælg en ny adgangskode til din konto',
    newPasswordLabel: 'Ny adgangskode',
    savePassword: 'Gem ny adgangskode',
    savingPassword: 'Gemmer...',
    passwordUpdated: '✓ Adgangskode opdateret!',
    
    // Common auth
    createAccount: 'Opret konto',
    firstName: 'Fornavn',
    lastName: 'Efternavn',
    
    // Messages
    welcomeBackUser: 'Velkommen tilbage, {name}!',
    accountCreated: 'Konto oprettet!',
    loginSuccess: 'Du er nu logget ind',
    logoutSuccess: 'Du er nu logget ud',
    
    // Errors
    invalidCredentials: 'Ugyldig e-mail eller adgangskode',
    emailRequired: 'E-mail er påkrævet',
    emailNotFound: 'E-mail ikke fundet',
    passwordRequired: 'Adgangskode er påkrævet',
    passwordTooShort: 'Adgangskoden skal være mindst 6 tegn',
    passwordMismatch: 'Adgangskoderne stemmer ikke overens',
    emailInUse: 'Denne e-mail er allerede i brug',
    errorAllFields: 'Venligst udfyld alle felter',
    errorUsernameShort: 'Brugernavnet skal være mindst 3 tegn',
    errorUsernameInvalid: 'Kun små bogstaver og tal tilladt',
    errorInvalidToken: 'Link er udløbet. Anmod om et nyt',
  },

  grades: {
    grade: 'Klasse',
    grade1: '1. klasse',
    grade2: '2. klasse',
    grade3: '3. klasse',
    grade4: '4. klasse',
    grade5: '5. klasse',
    
    // Age ranges
    ages6to7: '6-7 år',
    ages7to8: '7-8 år',
    ages8to9: '8-9 år',
    ages9to10: '9-10 år',
    ages10to11: '10-11 år',
    
    // Grade selector
    selectYourGrade: 'Vælg din klasse',
    chooseGrade: 'Vælg klasse',
  },

  achievements: {
    achievements: 'Præmier',
    myAchievements: 'Mine præmier',
    newAchievement: 'Ny præmie!',
    unlocked: 'Låst op!',
    locked: 'Låst',
    
    // Types
    bronze: 'Bronze',
    silver: 'Sølv',
    gold: 'Guld',
    platinum: 'Platin',
    
    // Common achievements
    firstSteps: 'Første skridt',
    quickLearner: 'Hurtig lærende',
    dedicated: 'Dedikeret',
    mathWhiz: 'Matematikgeni',
    starCollector: 'Stjerneopsamler',
    streakMaster: 'Stribemester',
  },

  settings: {
    settings: 'Indstillinger',
    mySettings: 'Mine indstillinger',
    
    // Categories
    profile: 'Profil',
    preferences: 'Præferencer',
    notifications: 'Notifikationer',
    privacy: 'Privatliv',
    
    // Sound and display
    sound: 'Lyd',
    soundEffects: 'Lydeffekter',
    music: 'Musik',
    volume: 'Lydstyrke',
    display: 'Skærm',
    darkMode: 'Mørk tilstand',
    language: 'Sprog',
    
    // Preferences
    showHints: 'Vis hints',
    autoAdvance: 'Automatisk fremgang',
    celebrateSuccess: 'Fejr succes',
  },

  errors: {
    // General errors
    error: 'Fejl',
    unknownError: 'Ukendt fejl',
    tryAgain: 'Prøv igen',
    
    // Network errors
    networkError: 'Netværksfejl',
    noConnection: 'Ingen forbindelse',
    timeout: 'Timeout',
    
    // Not found
    notFound: 'Ikke fundet',
    pageNotFound: 'Siden blev ikke fundet',
    lessonNotFound: 'Lektion ikke fundet',
    
    // Permission errors
    unauthorized: 'Uautoriseret',
    forbidden: 'Forbudt',
    accessDenied: 'Adgang nægtet',

    // Authentication errors
    auth: {
      invalidCredentials: 'Ugyldig e-mail eller adgangskode',
      emailInUse: 'Denne e-mail er allerede i brug',
      passwordMismatch: 'Adgangskoderne stemmer ikke overens',
      passwordTooShort: 'Adgangskoden skal være mindst 6 tegn',
      allFieldsRequired: 'Venligst udfyld alle felter',
      invalidEmail: 'Ugyldig e-mailadresse',
    },

    // Profile errors
    profile: {
      nameRequired: 'Navn er påkrævet',
      avatarRequired: 'Vælg en avatar',
      gradeRequired: 'Vælg klassetrin',
      deleteFailed: 'Kunne ikke slette profil',
      updateFailed: 'Kunne ikke opdatere profil',
      loadFailed: 'Kunne ikke hente profil',
      createFailed: 'Kunne ikke oprette profil',
    },
  },

  // Date and time formatting
  dateTime: {
    today: 'I dag',
    yesterday: 'I går',
    tomorrow: 'I morgen',
    now: 'Nu',
    daysAgo: '{count} dage siden',
    weeksAgo: '{count} uger siden',
    monthsAgo: '{count} måneder siden',
  },

  // Exercise Components
  exercises: {
    // Session flow
    startLesson: 'Start lektion',
    letsStart: 'Lad os starte!',
    exitLesson: 'Afslut lektion',
    pauseLesson: 'Pause',
    continueLesson: 'Fortsæt',
    
    // Progress
    exerciseProgress: 'Øvelse {current} af {total}',
    exercisesCount: '{count} øvelser',
    estimatedTime: '~{minutes} minutter',
    earnUpToStars: 'Optjen op til 3 stjerner',
    timeRemaining: 'Tid tilbage: {time}',
    
    // Actions
    checkAnswer: 'Tjek svar',
    submitAnswer: 'Indsend svar',
    nextQuestion: 'Næste spørgsmål',
    showHint: 'Vis hint',
    hideHint: 'Skjul hint',
    needHelp: 'Brug for hjælp?',
    
    // Feedback - Correct
    correct: 'Rigtigt!',
    correctGoodJob: 'Rigtigt! Godt klaret!',
    correctExcellent: 'Fremragende! Det er korrekt!',
    correctAmazing: 'Fantastisk! Du har ret!',
    correctWellDone: 'Godt gået! Rigtigt svar!',
    pointsEarned: '+{points} point',
    
    // Feedback - Incorrect
    incorrect: 'Prøv igen!',
    tryAgain: 'Ikke helt. Prøv igen!',
    almostThere: 'Næsten! Tjek dit svar og prøv igen.',
    keepTrying: 'Du kan klare det! Prøv én gang til.',
    thinkAgain: 'Tænk over det en gang til.',
    notQuite: 'Ikke helt. Prøv igen!',
    
    // Attempt-specific feedback
    attempt1: 'Prøv igen!',
    attempt2: 'Du er tæt på! Prøv endnu en gang.',
    attempt3: 'Næsten! Svaret er {answer}.',
    showingCorrectAnswer: 'Det rigtige svar er: {answer}',
    
    // Hints
    hintLabel: 'Hint {number}',
    hintAvailable: '💡 Brug for hjælp?',
    hintUsed: 'Hint brugt',
    closeHint: 'Luk hint',
    
    // Exit confirmation
    exitTitle: 'Vil du afslutte?',
    exitMessage: 'Din fremgang gemmes ikke, hvis du afslutter nu.',
    exitConfirm: 'Afslut',
    exitCancel: 'Annuller',
    
    // Completion
    completionTitle: 'Godt klaret!',
    completionCelebration: '🎉',
    yourScore: 'Din score:',
    pointsEarnedTotal: 'Point optjent:',
    timeSpent: 'Tid brugt:',
    correctAnswers: 'Korrekte:',
    starsEarned: 'Stjerner optjent:',
    backToDashboard: 'Tilbage til oversigt',
    retryLesson: 'Gentag lektion',
    
    // Encouragement messages
    encouragement1: 'Du er ved at blive rigtig god til {topic}!',
    encouragement2: 'Fantastisk arbejde! Du lærer hurtigt!',
    encouragement3: 'Godt klaret! Fortsæt det gode arbejde!',
    encouragement4: 'Du klarer det så godt! Øv videre!',
    encouragement5: 'Du er en stjerne! Bliv ved!',
    
    // Exercise types
    multipleChoice: 'Valgmuligheder',
    fillInBlank: 'Udfyld feltet',
    dragAndDrop: 'Træk og slip',
    numberInput: 'Indtast tal',
    visual: 'Visuel øvelse',
    
    // Instructions
    selectOption: 'Vælg en mulighed',
    enterYourAnswer: 'Indtast dit svar',
    dragItems: 'Træk elementerne til de rigtige felter',
    tapCorrectAnswer: 'Tryk på det rigtige svar',
    fillBlank: 'Udfyld det tomme felt',
    enterNumber: 'Indtast et tal',
    dropHere: 'Slip her',
    increment: 'Læg 1 til',
    decrement: 'Træk 1 fra',
    yourAnswer: 'Dit svar',
    
    // Additional feedback
    perfectPlacement: '🎉 Perfekt! Alle elementer er placeret rigtigt!',
    correctNumber: 'Rigtigt! Svaret er {answer}!',
    celebration: '🎉',
    
    // Explanation Panel ("Hvorfor?" Feature - Issue #34)
    whyButton: 'Hvorfor?',
    explanationHeading: 'Sådan er det fordi...',
    explanationClose: 'Luk forklaring',
    explanationVisualAlt: 'Forklaringsillustration',
    explanationUnderstood: 'Forstået! 👍',
    
    // Errors
    errorLoading: 'Kunne ikke indlæse øvelse',
    errorSubmitting: 'Kunne ikke indsende svar',
    tryAgainLater: 'Prøv igen senere',
  },

  // Grade 1 Lessons (Danish)
  grade1Lessons: {
    counting1to10: {
      title: 'Tælling 1-10',
      description: 'Lær at tælle fra 1 til 10 med sjove øvelser',
    },
    numberRecognition: {
      title: 'Tal-genkendelse',
      description: 'Kan du genkende tallene? Øv dig her!',
    },
    countingObjects: {
      title: 'Tæl objekter',
      description: 'Tæl æbler, biler og andre sjove ting',
    },
    additionBasics: {
      title: 'Simpel addition',
      description: 'Læg tal sammen - det er nemt!',
    },
    subtractionBasics: {
      title: 'Simpel subtraktion',
      description: 'Træk tal fra hinanden',
    },
    shapes: {
      title: 'Former',
      description: 'Lær om cirkler, firkanter og trekanter',
    },
    patterns: {
      title: 'Mønstre',
      description: 'Find mønsteret og fortsæt det!',
    },
    comparison: {
      title: 'Større og mindre',
      description: 'Hvilket tal er størst?',
    },
    counting20: {
      title: 'Tælling til 20',
      description: 'Nu tæller vi højere - helt til 20!',
    },
  },

  // Avatar names (for accessibility)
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

  // Skills Mastery System (Issue #36)
  skills: {
    // General
    skill: 'Færdighed',
    skills: 'Færdigheder',
    skillsMastered: 'Mestrede færdigheder',
    skillsMasteredLabel: 'færdigheder du kan',
    skillsLearning: 'Lærer',
    skillsPracticing: 'Øver',
    skillsMasteredLevel: 'Mestret',
    
    // Overview
    skillsOverviewTitle: 'Dine færdigheder',
    skillsOverviewSubtitle: 'Se hvad du har lært og hvad du øver på',
    
    // Celebration
    skillsMasteredCelebration: 'Du mestrede en ny færdighed!',
    keepLearning: 'Fortsæt det gode arbejde! 🎉',
    
    // Empty states
    skillsEmptyState: 'Begynd at øve for at låse op for færdigheder!',
    skillsEmptyStateDescription: 'Færdigheder vises her, når du løser øvelser',
    noSkillsForFilter: 'Ingen færdigheder her endnu',
    tryDifferentFilter: 'Prøv et andet filter',
    
    // Progress
    progress: 'Fremgang',
    attempts: 'Forsøg',
    
    // Filters
    filterAll: 'Alle',
    
    // Mastery levels
    learning: 'Lærer 🌱',
    practicing: 'Øver 🔄',
    mastered: 'Mestret ⭐',
    
    // Categories
    skillCategories: {
      counting: 'Tælling',
      addition: 'Addition',
      subtraction: 'Subtraktion',
      multiplication: 'Multiplikation',
      division: 'Division',
      fractions: 'Brøker',
      geometry: 'Geometri',
      word_problems: 'Tekstopgaver',
    },
  },

  // Profile Selection
  profileSelection: {
    title: 'Vælg profil',
    subtitle: 'Hvem skal lære matematik i dag?',
    gradeLabel: '{grade}. klasse',
    statsLessons: 'Lektioner',
    statsPoints: 'Point',
    statsStreak: 'Stribe',
    addChildTitle: 'Tilføj barn',
    addChildSubtitle: 'Opret en ny profil',
    logoutButton: 'Log ud',
    settingsButton: 'Indstillinger',
  },

  // Create/Edit Profile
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
    cancelButton: 'Annuller',
    saveButton: 'Gem ændringer',
    createButton: 'Start min matematikrejse! 🚀',
    saving: 'Gemmer...',
    creating: 'Opretter...',
    deleteProfile: 'Slet profil',
    back: 'Tilbage',
  },
};

export default da;
