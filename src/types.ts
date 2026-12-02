export type PageId =
  | 'home'
  | 'knowledge'
  | 'quiz'
  | 'simulation'
  | 'action'
  | 'voices'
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

export type DecisionPattern =
  | 'active-ally'
  | 'empathetic-mediator'
  | 'cautious-observer'
  | 'unexamined-habit';

export interface ScenarioChoice {
  id: string;
  label: string;
  pattern: DecisionPattern;
  patternLabel: string;
  explanation: string;
  consequences: string;
  biasReflection: string;
  fairerApproach: string;
}

export interface RealityScenario {
  id: string;
  number: string;
  title: string;
  setting: string;
  situation: string;
  choices: ScenarioChoice[];
}

export interface ActionChallenge {
  id: string;
  title: string;
  description: string;
  category: 'Awareness' | 'Classroom' | 'Community' | 'Reflection';
  estimatedTime: string;
  impactTip: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  criteriaText: string;
  iconName: 'compass' | 'brain' | 'scale' | 'sparkles' | 'megaphone' | 'award';
}

export type VoiceCategory =
  | 'Classroom & Learning'
  | 'School Clubs & Leadership'
  | 'Awareness Campaigns'
  | 'Respect & Anti-Bullying';

export interface StudentVoiceSubmission {
  id: string;
  displayName: string;
  category: VoiceCategory;
  idea: string;
  createdAt: string;
  isSample?: boolean;
}

export interface UserProgressState {
  readTopics: string[];
  quizBestScore: number | null;
  quizLastScore: number | null;
  quizAttempts: number;
  quizCompletedAt: string | null;
  scenarioChoices: Record<string, string>;
  completedChallenges: string[];
  studentIdeas: StudentVoiceSubmission[];
}
