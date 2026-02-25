/**
 * English (en) Translation File
 * Fallback language for development and testing
 */

const en = {
  common: {
    // General UI
    welcome: 'Welcome',
    hello: 'Hello',
    goodbye: 'Goodbye',
    yes: 'Yes',
    no: 'No',
    ok: 'OK',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    continue: 'Continue',
    start: 'Start',
    finish: 'Finish',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    
    // Time-based greetings
    goodMorning: 'Good morning',
    goodAfternoon: 'Good afternoon',
    goodEvening: 'Good evening',
    goodNight: 'Good night',
    
    // Common phrases
    readyToLearn: 'Ready to learn math today?',
    letsGo: 'Let\'s go',
    tryAgain: 'Try again',
    wellDone: 'Well done',
    excellent: 'Excellent',
    amazing: 'Amazing',
    keepGoing: 'Keep going',
    youreDoingGreat: 'You\'re doing great',
    almostThere: 'Almost there',
    
    // Numbers and units
    point: 'Point',
    points: 'Points',
    star: 'Star',
    stars: 'Stars',
    badge: 'Badge',
    badges: 'Badges',
    day: 'Day',
    days: 'Days',
    week: 'Week',
    weeks: 'Weeks',
    month: 'Month',
    months: 'Months',
  },

  navigation: {
    home: 'Home',
    dashboard: 'Dashboard',
    lessons: 'Lessons',
    profile: 'Profile',
    settings: 'Settings',
    logout: 'Logout',
    login: 'Login',
    signup: 'Sign up',
    
    // Breadcrumbs
    gradeSelect: 'Grade Selection',
    backToGradeSelect: 'Back to Grade Selection',
    backToDashboard: 'Back to Dashboard',
    backToLessons: 'Back to Lessons',
    
    // Menu items
    myProgress: 'My Progress',
    myAchievements: 'My Achievements',
    myStats: 'My Stats',
  },

  dashboard: {
    // Header
    welcomeBack: 'Welcome back',
    welcomeName: 'Welcome, {name}!',
    
    // Stats
    yourProgress: 'Your Progress',
    quickStats: 'Quick Stats',
    lessonsCompleted: 'Lessons Completed',
    totalPoints: 'Total Points',
    currentStreak: 'Current Streak',
    longestStreak: 'Longest Streak',
    dayStreak: 'Day Streak',
    averageScore: 'Average Score',
    
    // Learning Days (Issue #35)
    learningDays: 'Learning Days',
    learningDaysLabel: 'days you have learned',
    learningDaysSingular: 'learning day',
    learningDaysPlural: 'learning days',
    learningDaysTooltip: 'The total number of days you have learned something new',
    
    // Progress
    progress: 'Progress',
    completionRate: 'Completion Rate',
    accuracy: 'Accuracy',
    timeSpent: 'Time Spent',
    
    // Sections
    recentLessons: 'Recent Lessons',
    recommendedLessons: 'Recommended Lessons',
    continueLearning: 'Continue Learning',
  },

  lessons: {
    // General
    lesson: 'Lesson',
    lessons: 'Lessons',
    startLesson: 'Start Lesson',
    continueLesson: 'Continue Lesson',
    repeatLesson: 'Repeat Lesson',
    completeLesson: 'Complete Lesson',
    
    // Status
    locked: 'Locked',
    unlocked: 'Unlocked',
    completed: 'Completed',
    inProgress: 'In Progress',
    notStarted: 'Not Started',
    
    // Progress
    progress: 'Progress',
    stars: 'Stars',
    starsEarned: 'Stars Earned',
    pointsEarned: 'Points Earned',
    exercisesCompleted: 'Exercises Completed',
    timeRemaining: 'Time Remaining',
    
    // Lesson types (Grade 1 specific)
    counting: 'Counting',
    addition: 'Addition',
    subtraction: 'Subtraction',
    shapes: 'Shapes',
    numbers: 'Numbers',
    patterns: 'Patterns',
    comparison: 'Comparison',
    measurement: 'Measurement',
    
    // Difficulty
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    
    // Instructions
    instructionsTitle: 'How to Play',
    instructionsRead: 'Read Instructions',
    allInstructions: 'All Instructions',
  },

  feedback: {
    // Success messages
    correct: 'Correct!',
    correctAnswer: 'Correct answer!',
    wellDone: 'Well done!',
    excellent: 'Excellent!',
    amazing: 'Amazing!',
    perfect: 'Perfect!',
    greatJob: 'Great job!',
    keepItUp: 'Keep it up!',
    youreOnFire: 'You\'re on fire!',
    superb: 'Superb!',
    wonderful: 'Wonderful!',
    
    // Encouragement (no harsh "wrong")
    tryAgain: 'Try again',
    almostThere: 'Almost!',
    keepTrying: 'Keep trying',
    thinkAgain: 'Think again',
    notQuite: 'Not quite',
    closeButNotQuite: 'Close, but not quite',
    giveitAnotherGo: 'Give it another go',
    
    // Milestone messages
    firstLesson: 'First lesson completed!',
    firstStar: 'Your first star!',
    tenlessons: '10 lessons completed!',
    hundredPoints: '100 points earned!',
    weekStreak: '1 week streak!',
    
    // Error messages (child-friendly)
    oops: 'Oops!',
    somethingWentWrong: 'Something went wrong',
    tryAgainLater: 'Try again later',
    cannotLoadLesson: 'Cannot load lesson',
    checkConnection: 'Check your internet connection',
  },

  auth: {
    // Login
    login: 'Login',
    loginTitle: 'Login to your account',
    email: 'Email',
    password: 'Password',
    forgotPassword: 'Forgot password?',
    rememberMe: 'Remember me',
    
    // Signup
    signup: 'Sign up',
    signupTitle: 'Create an account',
    firstName: 'First name',
    lastName: 'Last name',
    confirmPassword: 'Confirm password',
    createAccount: 'Create account',
    
    // Messages
    welcomeBackUser: 'Welcome back, {name}!',
    accountCreated: 'Account created!',
    loginSuccess: 'You are now logged in',
    logoutSuccess: 'You are now logged out',
    
    // Errors
    invalidCredentials: 'Invalid email or password',
    emailRequired: 'Email is required',
    passwordRequired: 'Password is required',
    passwordTooShort: 'Password must be at least 6 characters',
    passwordMismatch: 'Passwords do not match',
    emailInUse: 'Email is already in use',
  },

  grades: {
    grade: 'Grade',
    grade1: 'Grade 1',
    grade2: 'Grade 2',
    grade3: 'Grade 3',
    grade4: 'Grade 4',
    grade5: 'Grade 5',
    
    // Age ranges
    ages6to7: '6-7 years',
    ages7to8: '7-8 years',
    ages8to9: '8-9 years',
    ages9to10: '9-10 years',
    ages10to11: '10-11 years',
    
    // Grade selector
    selectYourGrade: 'Select Your Grade',
    chooseGrade: 'Choose Grade',
  },

  achievements: {
    achievements: 'Achievements',
    myAchievements: 'My Achievements',
    newAchievement: 'New Achievement!',
    unlocked: 'Unlocked!',
    locked: 'Locked',
    
    // Types
    bronze: 'Bronze',
    silver: 'Silver',
    gold: 'Gold',
    platinum: 'Platinum',
    
    // Common achievements
    firstSteps: 'First Steps',
    quickLearner: 'Quick Learner',
    dedicated: 'Dedicated',
    mathWhiz: 'Math Whiz',
    starCollector: 'Star Collector',
    streakMaster: 'Streak Master',
  },

  settings: {
    settings: 'Settings',
    mySettings: 'My Settings',
    
    // Categories
    profile: 'Profile',
    preferences: 'Preferences',
    notifications: 'Notifications',
    privacy: 'Privacy',
    
    // Sound and display
    sound: 'Sound',
    soundEffects: 'Sound Effects',
    music: 'Music',
    volume: 'Volume',
    display: 'Display',
    darkMode: 'Dark Mode',
    language: 'Language',
    
    // Preferences
    showHints: 'Show Hints',
    autoAdvance: 'Auto Advance',
    celebrateSuccess: 'Celebrate Success',
  },

  errors: {
    // General errors
    error: 'Error',
    unknownError: 'Unknown error',
    tryAgain: 'Try again',
    
    // Network errors
    networkError: 'Network error',
    noConnection: 'No connection',
    timeout: 'Timeout',
    
    // Not found
    notFound: 'Not found',
    pageNotFound: 'Page not found',
    lessonNotFound: 'Lesson not found',
    
    // Permission errors
    unauthorized: 'Unauthorized',
    forbidden: 'Forbidden',
    accessDenied: 'Access denied',
  },

  // Skills Mastery System (Issue #36)
  skills: {
    // General
    skill: 'Skill',
    skills: 'Skills',
    skillsMastered: 'Skills Mastered',
    skillsMasteredLabel: 'skills you know',
    skillsLearning: 'Learning',
    skillsPracticing: 'Practicing',
    skillsMasteredLevel: 'Mastered',
    
    // Overview
    skillsOverviewTitle: 'Your Skills',
    skillsOverviewSubtitle: 'See what you\'ve learned and what you\'re practicing',
    
    // Celebration
    skillsMasteredCelebration: 'You mastered a new skill!',
    keepLearning: 'Keep up the great work! 🎉',
    
    // Empty states
    skillsEmptyState: 'Start practicing to unlock skills!',
    skillsEmptyStateDescription: 'Skills will appear here when you solve exercises',
    noSkillsForFilter: 'No skills here yet',
    tryDifferentFilter: 'Try a different filter',
    
    // Progress
    progress: 'Progress',
    attempts: 'Attempts',
    
    // Filters
    filterAll: 'All',
    
    // Mastery levels
    learning: 'Learning 🌱',
    practicing: 'Practicing 🔄',
    mastered: 'Mastered ⭐',
    
    // Categories
    skillCategories: {
      counting: 'Counting',
      addition: 'Addition',
      subtraction: 'Subtraction',
      multiplication: 'Multiplication',
      division: 'Division',
      fractions: 'Fractions',
      geometry: 'Geometry',
      word_problems: 'Word Problems',
    },
  },

  // Date and time formatting
  dateTime: {
    today: 'Today',
    yesterday: 'Yesterday',
    tomorrow: 'Tomorrow',
    now: 'Now',
    daysAgo: '{count} days ago',
    weeksAgo: '{count} weeks ago',
    monthsAgo: '{count} months ago',
  },
};

export default en;
