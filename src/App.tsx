/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { CursorGlow } from './components/CursorGlow';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { UPGRADED_BADGES } from './data/genZFeaturesData';
import { useProgressStore } from './hooks/useProgressStore';
import { BiasLabPage } from './pages/BiasLabPage';
import { EqualitySimulatorPage } from './pages/EqualitySimulatorPage';
import { FlipScriptPage } from './pages/FlipScriptPage';
import { HerstoryArchivePage } from './pages/HerstoryArchivePage';
import { HomePage } from './pages/HomePage';
import { HotTakeWallPage } from './pages/HotTakeWallPage';
import { KnowledgePage } from './pages/KnowledgePage';
import { MovementBoardPage } from './pages/MovementBoardPage';
import { MyImpactPage } from './pages/MyImpactPage';
import { QuestsPage } from './pages/QuestsPage';
import { RealityExePage } from './pages/RealityExePage';
import { PageId } from './types';
import { triggerConfetti } from './utils/confetti';
import { playTone } from './utils/sound';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [searchOpen, setSearchOpen] = useState(false);
  const [showTour, setShowTour] = useState(false);
  const [selectedHerstoryId, setSelectedHerstoryId] = useState<string | null>(null);

  const {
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
  } = useProgressStore();

  // Detect newly unlocked badges and show celebratory popup
  const prevBadgesRef = useRef<string[]>(unlockedBadges);
  useEffect(() => {
    const newlyUnlocked = unlockedBadges.filter(
      (id) => !prevBadgesRef.current.includes(id)
    );
    if (newlyUnlocked.length > 0) {
      const badgeObj = UPGRADED_BADGES.find((b) => b.id === newlyUnlocked[0]);
      if (badgeObj) {
        triggerBadgePopup(badgeObj.title);
        triggerConfetti('small');
        playTone(state.soundEnabled, 'badge');
      }
    }
    prevBadgesRef.current = unlockedBadges;
  }, [unlockedBadges, state.soundEnabled, triggerBadgePopup]);

  const handlePlaySound = (type: 'click' | 'success' | 'badge' | 'gentle-miss') => {
    playTone(state.soundEnabled, type);
  };

  const handleNavigate = (page: PageId) => {
    if (page !== 'herstory') {
      setSelectedHerstoryId(null);
    }
    setCurrentPage(page);
  };

  const handleOpenHerstoryDetail = (figureId: string) => {
    setSelectedHerstoryId(figureId);
    setCurrentPage('herstory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTriggerEasterEgg = () => {
    unlockEasterEgg();
    triggerConfetti('celebration');
    playTone(state.soundEnabled, 'badge');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF4D6] dark:bg-[#15121E] text-[#25212E] dark:text-[#F6F2FF] paper-grain transition-colors duration-200">
      <CursorGlow />

      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        xp={state.xp}
        level={levelInfo.level}
        streakDays={state.streakDays}
        avatarId={state.avatarId}
        darkMode={state.darkMode}
        soundEnabled={state.soundEnabled}
        onToggleDarkMode={toggleDarkMode}
        onToggleSound={toggleSound}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenTour={() => {
          setShowTour(true);
          reopenOnboarding();
          setCurrentPage('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onTriggerEasterEgg={handleTriggerEasterEgg}
      />

      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            {currentPage === 'home' && (
              <HomePage
                state={state}
                showTour={showTour}
                onDismissTour={() => setShowTour(false)}
                onCompleteOnboarding={completeOnboarding}
                onNavigate={handleNavigate}
                onOpenHerstoryDetail={handleOpenHerstoryDetail}
                onPlayClickSound={() => handlePlaySound('click')}
              />
            )}

            {currentPage === 'knowledge' && (
              <KnowledgePage
                readTopics={state.readTopics}
                onMarkRead={markTopicRead}
              />
            )}

            {currentPage === 'bias-lab' && (
              <BiasLabPage
                bestScore={state.quizBestScore}
                bestCombo={state.bestComboStreak}
                dailyCompletedDate={state.dailyQuizCompletedDate}
                onCompleteRun={recordQuizRun}
                onPlaySound={handlePlaySound}
                onNavigate={handleNavigate}
              />
            )}

            {currentPage === 'reality-exe' && (
              <RealityExePage
                unlockedEndings={state.vnEndingsUnlocked}
                onUnlockEnding={recordVnEnding}
                onPlaySound={handlePlaySound}
                onNavigate={handleNavigate}
              />
            )}

            {currentPage === 'hot-takes' && (
              <HotTakeWallPage
                userVotes={state.hotTakeVotes}
                onCastVote={castHotTakeVote}
                onPlaySound={handlePlaySound}
              />
            )}

            {currentPage === 'flip-script' && (
              <FlipScriptPage
                flippedScripts={state.flippedScripts}
                onSaveRewrite={saveFlippedScript}
                onPlaySound={handlePlaySound}
              />
            )}

            {currentPage === 'herstory' && (
              <HerstoryArchivePage
                key={selectedHerstoryId ?? 'all'}
                savedIds={state.savedHerstoryIds}
                initialSelectedFigureId={selectedHerstoryId}
                onToggleSave={toggleSavedHerstory}
                onPlaySound={handlePlaySound}
              />
            )}

            {currentPage === 'quests' && (
              <QuestsPage
                xp={state.xp}
                levelInfo={levelInfo}
                streakDays={state.streakDays}
                completedQuests={state.completedQuests}
                unlockedBadges={unlockedBadges}
                onToggleQuest={toggleQuest}
                onNavigate={handleNavigate}
                onPlaySound={handlePlaySound}
              />
            )}

            {currentPage === 'simulator' && (
              <EqualitySimulatorPage
                choices={state.simulatorChoices}
                darkMode={state.darkMode}
                onSelectOption={selectSimulatorOption}
                onReset={resetSimulator}
                onPlaySound={handlePlaySound}
              />
            )}

            {currentPage === 'movement' && (
              <MovementBoardPage
                ideas={state.movementIdeas}
                upvotedIds={state.upvotedIdeaIds}
                onAddIdea={addMovementIdea}
                onToggleUpvote={toggleIdeaUpvote}
                onPlaySound={handlePlaySound}
              />
            )}

            {currentPage === 'impact' && (
              <MyImpactPage
                state={state}
                levelInfo={levelInfo}
                unlockedBadges={unlockedBadges}
                totalVnEndings={totalVnEndings}
                onUpdateProfile={updateProfile}
                onResetAll={resetAllProgress}
                onNavigate={handleNavigate}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={handleNavigate}
        darkMode={state.darkMode}
        soundEnabled={state.soundEnabled}
        onToggleDarkMode={toggleDarkMode}
        onToggleSound={toggleSound}
        onOpenSearch={() => setSearchOpen(true)}
        onTriggerEasterEgg={handleTriggerEasterEgg}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Achievement Unlock Toast Popup */}
      <AnimatePresence>
        {recentBadgePopup && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#25212E] dark:bg-[#CBB8F5] text-white dark:text-[#25212E] rounded-2xl border-2 border-[#6C4AB6] shadow-xl p-4 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#6C4AB6] text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[11px] font-mono font-bold opacity-80">
                  ACHIEVEMENT UNLOCKED
                </div>
                <div className="font-display font-extrabold text-sm">
                  {recentBadgePopup}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={clearBadgePopup}
              aria-label="Dismiss achievement notification"
              className="p-1.5 rounded-lg hover:bg-black/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
