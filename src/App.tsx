/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useProgressStore } from './hooks/useProgressStore';
import { HomePage } from './pages/HomePage';
import { KnowledgePage } from './pages/KnowledgePage';
import { MyImpactPage } from './pages/MyImpactPage';
import { QuizPage } from './pages/QuizPage';
import { RealityCheckPage } from './pages/RealityCheckPage';
import { StudentVoicesPage } from './pages/StudentVoicesPage';
import { TakeActionPage } from './pages/TakeActionPage';
import { KnowledgeCategory, PageId } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [knowledgeInitialCategory, setKnowledgeInitialCategory] = useState<
    KnowledgeCategory | 'All'
  >('All');

  const {
    progress,
    markTopicRead,
    recordQuizResult,
    recordScenarioChoice,
    resetScenarios,
    toggleChallenge,
    addStudentIdea,
    resetAllProgress,
    metrics,
  } = useProgressStore();

  const handleNavigate = (page: PageId) => {
    if (page === 'knowledge') {
      setKnowledgeInitialCategory('All');
    }
    setCurrentPage(page);
  };

  const handleOpenKnowledgeCategory = (category: KnowledgeCategory) => {
    setKnowledgeInitialCategory(category);
    setCurrentPage('knowledge');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1C1926]">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        overallProgress={metrics.overallProgressPercent}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenKnowledgeCategory={handleOpenKnowledgeCategory}
          />
        )}

        {currentPage === 'knowledge' && (
          <KnowledgePage
            key={knowledgeInitialCategory}
            initialCategory={knowledgeInitialCategory}
            readTopics={progress.readTopics}
            onMarkRead={markTopicRead}
          />
        )}

        {currentPage === 'quiz' && (
          <QuizPage
            bestScore={progress.quizBestScore}
            onCompleteQuiz={recordQuizResult}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'simulation' && (
          <RealityCheckPage
            scenarioChoices={progress.scenarioChoices}
            onSelectChoice={recordScenarioChoice}
            onResetScenarios={resetScenarios}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'action' && (
          <TakeActionPage
            completedChallenges={progress.completedChallenges}
            earnedBadges={metrics.earnedBadges}
            onToggleChallenge={toggleChallenge}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'voices' && (
          <StudentVoicesPage
            ideas={progress.studentIdeas}
            onSubmitIdea={addStudentIdea}
          />
        )}

        {currentPage === 'impact' && (
          <MyImpactPage
            progress={progress}
            metrics={metrics}
            onResetAll={resetAllProgress}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
