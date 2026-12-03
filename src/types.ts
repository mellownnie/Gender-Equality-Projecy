export type PageId =
  | 'home'
  | 'knowledge'
  | 'bias-lab'
  | 'reality-exe'
  | 'hot-takes'
  | 'flip-script'
  | 'herstory'
  | 'quests'
  | 'simulator'
  | 'movement'
  | 'impact';

export type KnowledgeCategory =
  | 'Education & Opportunities'
  | 'Women Empowerment'
  | 'Gender-Based Discrimination'
  | 'Leadership & Representation'
  | 'Gender Equality in Indonesia';

export interface KnowledgeTopic {
  id: string;
  title: string;
  category: KnowledgeCategory;
  readTime: string;
  shortIntro: string;
  keyExplanations: string[];
  factsAndStats: {
    stat: string;
    detail: string;
    source: string;
    year: string;
  }[];
  realWorldExample: {
    title: string;
    description: string;
    isIllustrative?: boolean;
  };
  sources: string[];
}

export interface VerifiedStat {
  id: string;
  value: string;
  numericValue: number;
  label: string;
  context: string;
  source: string;
  year: string;
  region: 'Global' | 'Indonesia';
}

export type QuizQuestionType = 'stereotype-check' | 'true-false' | 'scenario';

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  takeaway: string;
}

// Reality.exe Branching Visual Novel Types
export interface VisualNovelChoice {
  id: string;
  label: string;
  nextNodeId: string;
  toneTag: 'bold-ally' | 'empathetic' | 'cautious' | 'habit';
}

export interface VisualNovelNode {
  id: string;
  speaker: string;
  speakerRole: string;
  avatarColor: string;
  emotion: 'confident' | 'thoughtful' | 'tense' | 'inspired';
  dialogue: string;
  narration?: string;
  choices?: VisualNovelChoice[];
  ending?: {
    id: string;
    title: string;
    badgeLabel: string;
    xpReward: number;
    consequenceSummary: string;
    biasTakeaway: string;
  };
}

export interface VisualNovelScenario {
  id: string;
  number: string;
  title: string;
  setting: string;
  teaser: string;
  startNodeId: string;
  nodes: Record<string, VisualNovelNode>;
}

// Hot Take Wall Types
export type PollVoteOption = 'agree' | 'disagree' | 'unsure';

export interface HotTakePoll {
  id: string;
  statement: string;
  topicTag: string;
  demoBaselineVotes: {
    agree: number;
    disagree: number;
    unsure: number;
  };
  verifiedFact: string;
  factSource: string;
  discussionPrompt: string;
}

// Flip the Script Types
export interface FlipScriptPrompt {
  id: string;
  category: string;
  biasedStatement: string;
  hint: string;
  sampleRewrite: string;
  avoidTerms: string[];
  recommendedConcepts: string[];
}

// Herstory Archive Types
export type HerstoryCategory =
  | 'STEM'
  | 'Business'
  | 'Politics'
  | 'Arts'
  | 'Sports'
  | 'Education';

export interface HerstoryFigure {
  id: string;
  name: string;
  era: string;
  yearSort: number;
  country: string;
  category: HerstoryCategory;
  headline: string;
  quote: string;
  biography: string;
  impactHighlight: string;
  source: string;
  cardColor: 'violet' | 'coral' | 'cream' | 'lilac';
  portraitUrl?: string;
}

// Equalize Quests Types
export interface EqualizeQuest {
  id: string;
  cadence: 'Daily' | 'Weekly';
  title: string;
  description: string;
  xpReward: number;
  targetPage?: PageId;
  category: 'Quiz' | 'Story' | 'Action' | 'Archive' | 'Community';
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
  iconName: 'compass' | 'brain' | 'scale' | 'sparkles' | 'megaphone' | 'award' | 'flame' | 'star';
}

// Equality Simulator Types
export interface SimIndicators {
  inclusion: number;
  leadershipParity: number;
  stemOpportunity: number;
  wellbeing: number;
}

export interface SimulatorDecision {
  id: string;
  domain: 'Education' | 'Leadership' | 'Opportunities' | 'Inclusion';
  title: string;
  scenario: string;
  options: {
    id: string;
    label: string;
    delta: SimIndicators;
    outcomeNote: string;
    sdgConnection: string;
  }[];
}

// Movement Board Types
export type MovementCategory =
  | 'Classroom & Learning'
  | 'School Clubs & Leadership'
  | 'Awareness Campaigns'
  | 'Respect & Anti-Bullying';

export interface MovementIdea {
  id: string;
  title: string;
  displayName: string;
  category: MovementCategory;
  idea: string;
  createdAt: string;
  demoUpvotes: number;
  isSample?: boolean;
}

export type NonGenderedAvatarId =
  | 'prism'
  | 'sunburst'
  | 'orbit'
  | 'sprout'
  | 'wave'
  | 'spark';

export interface UserProgressState {
  onboardingCompleted: boolean;
  displayName: string;
  avatarId: NonGenderedAvatarId;
  interests: string[];
  darkMode: boolean;
  soundEnabled: boolean;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  readTopics: string[];
  quizBestScore: number | null;
  quizLastScore: number | null;
  quizAttempts: number;
  dailyQuizCompletedDate: string | null;
  dailyQuizScore: number | null;
  bestComboStreak: number;
  vnEndingsUnlocked: Record<string, string[]>;
  hotTakeVotes: Record<string, PollVoteOption>;
  flippedScripts: Record<string, string>;
  savedHerstoryIds: string[];
  completedQuests: string[];
  simulatorChoices: Record<string, string>;
  movementIdeas: MovementIdea[];
  upvotedIdeaIds: string[];
  easterEggFound: boolean;
}

export interface BiasOfTheDayItem {
  id: string;
  myth: string;
  reality: string;
  source: string;
}
