import { useCallback, useEffect, useState } from 'react';
import {
  ACTION_CHALLENGES,
  KNOWLEDGE_TOPICS,
  QUIZ_QUESTIONS,
  REALITY_SCENARIOS,
  SAMPLE_STUDENT_IDEAS,
} from '../data/sdg5Data';
import { StudentVoiceSubmission, UserProgressState, VoiceCategory } from '../types';

const STORAGE_KEY = 'equalize_sdg5_progress_v1';

const DEFAULT_PROGRESS: UserProgressState = {
  readTopics: [],
  quizBestScore: null,
  quizLastScore: null,
  quizAttempts: 0,
  quizCompletedAt: null,
  scenarioChoices: {},
  completedChallenges: [],
  studentIdeas: SAMPLE_STUDENT_IDEAS,
};

function loadInitialProgress(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    return {
      readTopics: Array.isArray(parsed.readTopics) ? parsed.readTopics : [],
      quizBestScore: typeof parsed.quizBestScore === 'number' ? parsed.quizBestScore : null,
      quizLastScore: typeof parsed.quizLastScore === 'number' ? parsed.quizLastScore : null,
      quizAttempts: typeof parsed.quizAttempts === 'number' ? parsed.quizAttempts : 0,
      quizCompletedAt: typeof parsed.quizCompletedAt === 'string' ? parsed.quizCompletedAt : null,
      scenarioChoices:
        parsed.scenarioChoices && typeof parsed.scenarioChoices === 'object'
          ? parsed.scenarioChoices
          : {},
      completedChallenges: Array.isArray(parsed.completedChallenges)
        ? parsed.completedChallenges
        : [],
      studentIdeas:
        Array.isArray(parsed.studentIdeas) && parsed.studentIdeas.length > 0
          ? parsed.studentIdeas
          : SAMPLE_STUDENT_IDEAS,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgressStore() {
  const [progress, setProgress] = useState<UserProgressState>(() => loadInitialProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [progress]);

  const markTopicRead = useCallback((topicId: string) => {
    setProgress((prev) => {
      if (prev.readTopics.includes(topicId)) return prev;
      return { ...prev, readTopics: [...prev.readTopics, topicId] };
    });
  }, []);

  const recordQuizResult = useCallback((score: number) => {
    setProgress((prev) => ({
      ...prev,
      quizLastScore: score,
      quizBestScore: prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score),
      quizAttempts: prev.quizAttempts + 1,
      quizCompletedAt: new Date().toISOString(),
    }));
  }, []);

  const recordScenarioChoice = useCallback((scenarioId: string, choiceId: string) => {
    setProgress((prev) => ({
      ...prev,
      scenarioChoices: {
        ...prev.scenarioChoices,
        [scenarioId]: choiceId,
      },
    }));
  }, []);

  const resetScenarios = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      scenarioChoices: {},
    }));
  }, []);

  const toggleChallenge = useCallback((challengeId: string) => {
    setProgress((prev) => {
      const exists = prev.completedChallenges.includes(challengeId);
      return {
        ...prev,
        completedChallenges: exists
          ? prev.completedChallenges.filter((id) => id !== challengeId)
          : [...prev.completedChallenges, challengeId],
      };
    });
  }, []);

  const addStudentIdea = useCallback(
    (displayName: string, category: VoiceCategory, idea: string) => {
      const trimmedIdea = idea.trim();
      if (!trimmedIdea) return;
      const newEntry: StudentVoiceSubmission = {
        id: `voice-${Date.now()}`,
        displayName: displayName.trim() || 'Anonymous Student',
        category,
        idea: trimmedIdea,
        createdAt: new Date().toISOString(),
        isSample: false,
      };
      setProgress((prev) => ({
        ...prev,
        studentIdeas: [newEntry, ...prev.studentIdeas],
      }));
    },
    []
  );

  const resetAllProgress = useCallback(() => {
    const fresh: UserProgressState = {
      ...DEFAULT_PROGRESS,
      studentIdeas: SAMPLE_STUDENT_IDEAS,
    };
    setProgress(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Computed metrics & earned badges
  const readCount = progress.readTopics.length;
  const totalTopics = KNOWLEDGE_TOPICS.length;
  const completedScenarioCount = Object.keys(progress.scenarioChoices).length;
  const totalScenarios = REALITY_SCENARIOS.length;
  const completedChallengeCount = progress.completedChallenges.length;
  const totalChallenges = ACTION_CHALLENGES.length;
  const userSubmittedIdeasCount = progress.studentIdeas.filter((item) => !item.isSample).length;

  const quizPercentage =
    progress.quizBestScore !== null
      ? Math.round((progress.quizBestScore / QUIZ_QUESTIONS.length) * 100)
      : 0;

  const earnedBadges: string[] = [];
  if (readCount >= 3) earnedBadges.push('badge-explorer');
  if (quizPercentage >= 80) earnedBadges.push('badge-bias-buster');
  if (completedScenarioCount >= totalScenarios) earnedBadges.push('badge-fair-strategist');
  if (completedChallengeCount >= 3) earnedBadges.push('badge-action-starter');
  if (userSubmittedIdeasCount >= 1) earnedBadges.push('badge-voice');
  if (
    progress.quizAttempts >= 1 &&
    completedScenarioCount >= totalScenarios &&
    completedChallengeCount >= 5
  ) {
    earnedBadges.push('badge-champion');
  }

  // Weighted overall learning progress (0 - 100%)
  const knowledgeWeight = Math.min(1, readCount / 5) * 25;
  const quizWeight = (progress.quizAttempts > 0 ? 1 : 0) * 25;
  const scenarioWeight = (completedScenarioCount / totalScenarios) * 25;
  const challengeWeight = Math.min(1, completedChallengeCount / 5) * 25;
  const overallProgressPercent = Math.round(
    knowledgeWeight + quizWeight + scenarioWeight + challengeWeight
  );

  return {
    progress,
    markTopicRead,
    recordQuizResult,
    recordScenarioChoice,
    resetScenarios,
    toggleChallenge,
    addStudentIdea,
    resetAllProgress,
    metrics: {
      readCount,
      totalTopics,
      completedScenarioCount,
      totalScenarios,
      completedChallengeCount,
      totalChallenges,
      userSubmittedIdeasCount,
      quizPercentage,
      earnedBadges,
      overallProgressPercent,
    },
  };
}
