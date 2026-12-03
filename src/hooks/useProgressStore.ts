import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BIAS_LAB_QUESTIONS,
  EQUALIZE_QUESTS,
  SAMPLE_MOVEMENT_IDEAS,
  SIMULATOR_DECISIONS,
} from '../data/genZFeaturesData';
import {
  MovementCategory,
  MovementIdea,
  NonGenderedAvatarId,
  PollVoteOption,
  UserProgressState,
} from '../types';

const STORAGE_KEY = 'equalize_genz_platform_v2';

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_STATE: UserProgressState = {
  onboardingCompleted: false,
  displayName: 'Changemaker',
  avatarId: 'prism',
  interests: [],
  darkMode: false,
  soundEnabled: false, // Disabled by default per specification
  xp: 0,
  streakDays: 1,
  lastActiveDate: getTodayKey(),
  readTopics: [],
  quizBestScore: null,
  quizLastScore: null,
  quizAttempts: 0,
  dailyQuizCompletedDate: null,
  dailyQuizScore: null,
  bestComboStreak: 0,
  vnEndingsUnlocked: {},
  hotTakeVotes: {},
  flippedScripts: {},
  savedHerstoryIds: [],
  completedQuests: [],
  simulatorChoices: {},
  movementIdeas: SAMPLE_MOVEMENT_IDEAS,
  upvotedIdeaIds: [],
  easterEggFound: false,
};

function loadState(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const today = getTodayKey();
    const lastDate = parsed.lastActiveDate || today;
    let streak = typeof parsed.streakDays === 'number' ? parsed.streakDays : 1;

    if (lastDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yKey = yesterday.toISOString().slice(0, 10);
      streak = lastDate === yKey ? streak + 1 : 1;
    }

    return {
      ...DEFAULT_STATE,
      ...parsed,
      streakDays: streak,
      lastActiveDate: today,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : false,
      movementIdeas:
        Array.isArray(parsed.movementIdeas) && parsed.movementIdeas.length > 0
          ? parsed.movementIdeas
          : SAMPLE_MOVEMENT_IDEAS,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function getLevelInfo(xp: number) {
  const levels = [
    { level: 1, title: 'Bias Spotter', minXp: 0 },
    { level: 2, title: 'Myth Breaker', minXp: 100 },
    { level: 3, title: 'Script Flipper', minXp: 240 },
    { level: 4, title: 'Fair Strategist', minXp: 420 },
    { level: 5, title: 'Culture Shifter', minXp: 650 },
    { level: 6, title: 'SDG 5 Architect', minXp: 950 },
  ];

  let current = levels[0];
  let next = levels[1] ?? null;
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].minXp) {
      current = levels[i];
      next = levels[i + 1] ?? null;
    }
  }

  const progressToNext = next
    ? Math.min(
        100,
        Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100)
      )
    : 100;

  return {
    level: current.level,
    title: current.title,
    currentMinXp: current.minXp,
    nextMinXp: next ? next.minXp : current.minXp,
    nextTitle: next ? next.title : 'Max Level Reached',
    progressToNext,
  };
}

export function useProgressStore() {
  const [state, setState] = useState<UserProgressState>(() => loadState());
  const [recentBadgePopup, setRecentBadgePopup] = useState<string | null>(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Persist to LocalStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [state]);

  // Calculate unlocked badges dynamically
  const unlockedBadges = useMemo(() => {
    const badges: string[] = [];
    const quizPct =
      state.quizBestScore !== null
        ? Math.round((state.quizBestScore / BIAS_LAB_QUESTIONS.length) * 100)
        : 0;
    const totalVnEndings = Object.values(state.vnEndingsUnlocked).reduce(
      (sum, arr) => sum + arr.length,
      0
    );
    const userIdeasCount = state.movementIdeas.filter((i) => !i.isSample).length;

    if (quizPct >= 80) badges.push('badge-bias-buster');
    if (state.bestComboStreak >= 5) badges.push('badge-streak-hero');
    if (totalVnEndings >= 3) badges.push('badge-story-weaver');
    if (Object.keys(state.flippedScripts).length >= 3) badges.push('badge-script-flipper');
    if (state.savedHerstoryIds.length >= 3) badges.push('badge-herstory-curator');
    if (userIdeasCount >= 1) badges.push('badge-movement-voice');
    if (Object.keys(state.simulatorChoices).length >= SIMULATOR_DECISIONS.length) {
      badges.push('badge-sim-architect');
    }
    if (state.easterEggFound) badges.push('badge-easter-egg');
    return badges;
  }, [state]);

  const levelInfo = useMemo(() => getLevelInfo(state.xp), [state.xp]);

  const completeOnboarding = useCallback(
    (payload: {
      displayName: string;
      avatarId: NonGenderedAvatarId;
      interests: string[];
    }) => {
      setState((prev) => ({
        ...prev,
        onboardingCompleted: true,
        displayName: payload.displayName.trim() || 'Changemaker',
        avatarId: payload.avatarId,
        interests: payload.interests,
        xp: prev.onboardingCompleted ? prev.xp : prev.xp + 25,
      }));
    },
    []
  );

  const reopenOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, onboardingCompleted: false }));
  }, []);

  const updateProfile = useCallback(
    (displayName: string, avatarId: NonGenderedAvatarId) => {
      setState((prev) => ({
        ...prev,
        displayName: displayName.trim() || 'Changemaker',
        avatarId,
      }));
    },
    []
  );

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, []);

  const markTopicRead = useCallback((topicId: string) => {
    setState((prev) => {
      if (prev.readTopics.includes(topicId)) return prev;
      return {
        ...prev,
        readTopics: [...prev.readTopics, topicId],
        xp: prev.xp + 15,
      };
    });
  }, []);

  const recordQuizRun = useCallback(
    (payload: {
      score: number;
      totalQuestions: number;
      earnedXp: number;
      maxCombo: number;
      isDaily: boolean;
    }) => {
      setState((prev) => {
        const normalizedBest = !payload.isDaily
          ? prev.quizBestScore === null
            ? payload.score
            : Math.max(prev.quizBestScore, payload.score)
          : prev.quizBestScore;
        const today = getTodayKey();
        const completedQuests =
          payload.isDaily && !prev.completedQuests.includes('quest-daily-quiz')
            ? [...prev.completedQuests, 'quest-daily-quiz']
            : prev.completedQuests;

        return {
          ...prev,
          xp: prev.xp + payload.earnedXp,
          quizLastScore: payload.isDaily ? prev.quizLastScore : payload.score,
          quizBestScore: normalizedBest,
          quizAttempts: prev.quizAttempts + 1,
          bestComboStreak: Math.max(prev.bestComboStreak, payload.maxCombo),
          dailyQuizCompletedDate: payload.isDaily ? today : prev.dailyQuizCompletedDate,
          dailyQuizScore: payload.isDaily ? payload.score : prev.dailyQuizScore,
          completedQuests,
        };
      });
    },
    []
  );

  const recordVnEnding = useCallback(
    (scenarioId: string, endingId: string, xpReward: number) => {
      setState((prev) => {
        const existing = prev.vnEndingsUnlocked[scenarioId] ?? [];
        const isNew = !existing.includes(endingId);
        const updatedMap = isNew
          ? { ...prev.vnEndingsUnlocked, [scenarioId]: [...existing, endingId] }
          : prev.vnEndingsUnlocked;

        const totalEndings = Object.values(updatedMap).reduce((s, a) => s + a.length, 0);
        const completedQuests =
          totalEndings >= 3 && !prev.completedQuests.includes('quest-weekly-vn')
            ? [...prev.completedQuests, 'quest-weekly-vn']
            : prev.completedQuests;

        return {
          ...prev,
          vnEndingsUnlocked: updatedMap,
          xp: isNew ? prev.xp + xpReward : prev.xp,
          completedQuests,
        };
      });
    },
    []
  );

  const castHotTakeVote = useCallback((pollId: string, vote: PollVoteOption) => {
    setState((prev) => {
      const isFirstVote = !prev.hotTakeVotes[pollId];
      const nextVotes = { ...prev.hotTakeVotes, [pollId]: vote };
      const voteCount = Object.keys(nextVotes).length;
      const completedQuests =
        voteCount >= 2 && !prev.completedQuests.includes('quest-daily-hottake')
          ? [...prev.completedQuests, 'quest-daily-hottake']
          : prev.completedQuests;

      return {
        ...prev,
        hotTakeVotes: nextVotes,
        xp: isFirstVote ? prev.xp + 15 : prev.xp,
        completedQuests,
      };
    });
  }, []);

  const saveFlippedScript = useCallback((promptId: string, rewrittenText: string) => {
    setState((prev) => {
      const isFirstTime = !prev.flippedScripts[promptId];
      const nextFlipped = { ...prev.flippedScripts, [promptId]: rewrittenText };
      const completedQuests = !prev.completedQuests.includes('quest-daily-flip')
        ? [...prev.completedQuests, 'quest-daily-flip']
        : prev.completedQuests;

      return {
        ...prev,
        flippedScripts: nextFlipped,
        xp: isFirstTime ? prev.xp + 25 : prev.xp,
        completedQuests,
      };
    });
  }, []);

  const toggleSavedHerstory = useCallback((figureId: string) => {
    setState((prev) => {
      const exists = prev.savedHerstoryIds.includes(figureId);
      const nextSaved = exists
        ? prev.savedHerstoryIds.filter((id) => id !== figureId)
        : [...prev.savedHerstoryIds, figureId];
      const completedQuests =
        nextSaved.length >= 3 && !prev.completedQuests.includes('quest-weekly-herstory')
          ? [...prev.completedQuests, 'quest-weekly-herstory']
          : prev.completedQuests;

      return {
        ...prev,
        savedHerstoryIds: nextSaved,
        xp: !exists ? prev.xp + 10 : prev.xp,
        completedQuests,
      };
    });
  }, []);

  const toggleQuest = useCallback((questId: string) => {
    setState((prev) => {
      const quest = EQUALIZE_QUESTS.find((q) => q.id === questId);
      const exists = prev.completedQuests.includes(questId);
      const reward = quest ? quest.xpReward : 30;
      return {
        ...prev,
        completedQuests: exists
          ? prev.completedQuests.filter((id) => id !== questId)
          : [...prev.completedQuests, questId],
        xp: exists ? Math.max(0, prev.xp - reward) : prev.xp + reward,
      };
    });
  }, []);

  const selectSimulatorOption = useCallback((decisionId: string, optionId: string) => {
    setState((prev) => {
      const isFirst = !prev.simulatorChoices[decisionId];
      const nextChoices = { ...prev.simulatorChoices, [decisionId]: optionId };
      const completedQuests =
        Object.keys(nextChoices).length >= SIMULATOR_DECISIONS.length &&
        !prev.completedQuests.includes('quest-weekly-simulator')
          ? [...prev.completedQuests, 'quest-weekly-simulator']
          : prev.completedQuests;

      return {
        ...prev,
        simulatorChoices: nextChoices,
        xp: isFirst ? prev.xp + 15 : prev.xp,
        completedQuests,
      };
    });
  }, []);

  const resetSimulator = useCallback(() => {
    setState((prev) => ({ ...prev, simulatorChoices: {} }));
  }, []);

  const addMovementIdea = useCallback(
    (payload: {
      title: string;
      displayName: string;
      category: MovementCategory;
      idea: string;
    }) => {
      const newIdea: MovementIdea = {
        id: `mov-${Date.now()}`,
        title: payload.title.trim(),
        displayName: payload.displayName.trim() || 'Anonymous Student',
        category: payload.category,
        idea: payload.idea.trim(),
        createdAt: new Date().toISOString(),
        demoUpvotes: 1,
        isSample: false,
      };

      setState((prev) => ({
        ...prev,
        movementIdeas: [newIdea, ...prev.movementIdeas],
        upvotedIdeaIds: [...prev.upvotedIdeaIds, newIdea.id],
        xp: prev.xp + 40,
        completedQuests: !prev.completedQuests.includes('quest-weekly-movement')
          ? [...prev.completedQuests, 'quest-weekly-movement']
          : prev.completedQuests,
      }));
    },
    []
  );

  const toggleIdeaUpvote = useCallback((ideaId: string) => {
    setState((prev) => {
      const alreadyVoted = prev.upvotedIdeaIds.includes(ideaId);
      return {
        ...prev,
        upvotedIdeaIds: alreadyVoted
          ? prev.upvotedIdeaIds.filter((id) => id !== ideaId)
          : [...prev.upvotedIdeaIds, ideaId],
        movementIdeas: prev.movementIdeas.map((item) =>
          item.id === ideaId
            ? {
                ...item,
                demoUpvotes: Math.max(0, item.demoUpvotes + (alreadyVoted ? -1 : 1)),
              }
            : item
        ),
      };
    });
  }, []);

  const unlockEasterEgg = useCallback(() => {
    setState((prev) => {
      if (prev.easterEggFound) return prev;
      return {
        ...prev,
        easterEggFound: true,
        xp: prev.xp + 50,
      };
    });
    setRecentBadgePopup('Secret Spark');
  }, []);

  const triggerBadgePopup = useCallback((badgeTitle: string) => {
    setRecentBadgePopup(badgeTitle);
  }, []);

  const clearBadgePopup = useCallback(() => {
    setRecentBadgePopup(null);
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh: UserProgressState = {
      ...DEFAULT_STATE,
      onboardingCompleted: true, // keep user in app without abrupt kickoff unless they want tour
      darkMode: state.darkMode,
      soundEnabled: state.soundEnabled,
      movementIdeas: SAMPLE_MOVEMENT_IDEAS,
    };
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage error
    }
  }, [state.darkMode, state.soundEnabled]);

  const totalVnEndings = Object.values(state.vnEndingsUnlocked).reduce(
    (sum, arr) => sum + arr.length,
    0
  );

  return {
    state,
    levelInfo,
    unlockedBadges,
    totalVnEndings,
    recentBadgePopup,
    clearBadgePopup,
    triggerBadgePopup,
    completeOnboarding,
    reopenOnboarding,
    updateProfile,
    toggleDarkMode,
    toggleSound,
    markTopicRead,
    recordQuizRun,
    recordVnEnding,
    castHotTakeVote,
    saveFlippedScript,
    toggleSavedHerstory,
    toggleQuest,
    selectSimulatorOption,
    resetSimulator,
    addMovementIdea,
    toggleIdeaUpvote,
    unlockEasterEgg,
    resetAllProgress,
  };
}
