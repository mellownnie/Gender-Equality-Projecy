import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data/sdg5Data';
import { PageId } from '../types';

interface QuizPageProps {
  bestScore: number | null;
  onCompleteQuiz: (score: number) => void;
  onNavigate: (page: PageId) => void;
}

export function QuizPage({ bestScore, onCompleteQuiz, onNavigate }: QuizPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const progressPercent = finished
    ? 100
    : Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      onCompleteQuiz(score);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const getFeedbackProfile = (finalScore: number) => {
    const pct = Math.round((finalScore / totalQuestions) * 100);
    if (pct >= 85) {
      return {
        tier: 'Sharp Bias Detector',
        summary:
          'You consistently separated verified facts from cultural gender stereotypes and spotted subtle double standards.',
        nextStep:
          'Put your awareness into practice by testing real-world student dilemmas in Reality Check.',
      };
    }
    if (pct >= 60) {
      return {
        tier: 'Growing Equality Ally',
        summary:
          'You caught many common stereotypes and already have a solid grasp of SDG 5—especially with a few tricky myths now cleared up.',
        nextStep:
          'Visit Knowledge Corner to explore the Indonesia and STEM facts behind the questions you missed.',
      };
    }
    return {
      tier: 'Curious Learner',
      summary:
        'Great start! Many gender stereotypes sound like "common sense" until we check the real data. Reviewing the explanations is how awareness grows.',
      nextStep:
        'Check out Knowledge Corner and retake Bias Buster anytime to see your score climb.',
    };
  };

  const typeLabel =
    currentQuestion.type === 'stereotype-check'
      ? 'Fact or Stereotype'
      : currentQuestion.type === 'true-false'
      ? 'True or False'
      : 'School Scenario';

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[#6650A4]">
            Bias Buster · Interactive Quiz
          </p>
          {bestScore !== null && (
            <span className="text-xs font-medium text-[#575266] tabular-nums">
              Personal best: {bestScore}/{totalQuestions} (
              {Math.round((bestScore / totalQuestions) * 100)}%)
            </span>
          )}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1926] tracking-tight">
          Can You Spot the Gender Stereotype?
        </h1>
        <p className="text-sm sm:text-base text-[#575266]">
          Test your ability to separate factual evidence from everyday assumptions across {totalQuestions} questions.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-medium text-[#575266] tabular-nums">
          <span>
            {finished
              ? `Completed ${totalQuestions} of ${totalQuestions} questions`
              : `Question ${currentIndex + 1} of ${totalQuestions}`}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-[#B9A5E8]/30 overflow-hidden">
          <div
            className="h-full bg-[#6650A4] rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {!finished ? (
        <section className="bg-white rounded-3xl border border-[#6650A4]/15 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-medium text-[#575266] flex items-center gap-2">
              <span className="font-semibold text-[#6650A4]">{typeLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Question {currentIndex + 1}</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1C1926] leading-snug">
              {currentQuestion.prompt}
            </h2>
            {currentQuestion.context && (
              <p className="text-sm text-[#575266]">{currentQuestion.context}</p>
            )}
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isOptionCorrect = idx === currentQuestion.correctIndex;

              let buttonStyle =
                'bg-[#FAF7F2] border-[#6650A4]/18 text-[#1C1926] hover:bg-[#F5EEDC]';
              if (hasAnswered) {
                if (isOptionCorrect) {
                  buttonStyle =
                    'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                } else if (isSelected && !isOptionCorrect) {
                  buttonStyle =
                    'bg-rose-50 border-rose-500 text-rose-950 font-semibold';
                } else {
                  buttonStyle = 'bg-[#FAF7F2]/60 border-[#6650A4]/10 text-[#575266] opacity-75';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left px-5 py-4 rounded-2xl border text-sm sm:text-base transition-all duration-150 flex items-center justify-between gap-4 ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${buttonStyle}`}
                >
                  <span>{option}</span>
                  {hasAnswered && isOptionCorrect && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      Correct
                    </span>
                  )}
                  {hasAnswered && isSelected && !isOptionCorrect && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 shrink-0">
                      <XCircle className="w-4 h-4" />
                      Your choice
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback */}
          {hasAnswered && (
            <div
              className={`p-5 rounded-2xl border space-y-2 ${
                isCorrect
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-[#F5EEDC]/80 border-[#E98B78]/40'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold text-[#1C1926]">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    <span>Spot on!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-[#c2543f]" />
                    <span>Not quite — here is why:</span>
                  </>
                )}
              </div>
              <p className="text-sm text-[#1C1926]/90 leading-relaxed">
                {currentQuestion.explanation}
              </p>
              <p className="text-xs font-semibold text-[#6650A4] pt-1">
                Key takeaway: {currentQuestion.takeaway}
              </p>

              <div className="pt-3 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6650A4] text-white text-sm font-semibold hover:bg-[#54408D] transition-colors cursor-pointer"
                >
                  <span>
                    {currentIndex + 1 < totalQuestions ? 'Next Question' : 'See Final Score'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        <section className="bg-white rounded-3xl border border-[#6650A4]/15 p-6 sm:p-10 shadow-sm space-y-6">
          {(() => {
            const pct = Math.round((score / totalQuestions) * 100);
            const profile = getFeedbackProfile(score);
            return (
              <>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-[#6650A4]">Quiz Result</p>
                  <div className="flex flex-wrap items-baseline gap-4">
                    <div className="font-display text-5xl font-bold text-[#1C1926] tabular-nums">
                      {score} / {totalQuestions}
                    </div>
                    <span className="font-mono text-lg font-semibold text-[#6650A4] tabular-nums">
                      {pct}% Accuracy
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#1C1926] pt-2">
                    {profile.tier}
                  </h2>
                  <p className="text-base text-[#575266] leading-relaxed">
                    {profile.summary}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#6650A4]/12 space-y-1">
                  <div className="text-xs font-semibold text-[#6650A4]">
                    Suggested Next Step
                  </div>
                  <p className="text-sm text-[#1C1926]">{profile.nextStep}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#6650A4] text-white text-sm font-semibold hover:bg-[#54408D] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Restart Quiz</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('simulation')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FAF7F2] border border-[#6650A4]/20 text-[#1C1926] text-sm font-semibold hover:bg-[#F5EEDC] transition-colors cursor-pointer"
                  >
                    <span>Try Reality Check</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('impact')}
                    className="px-5 py-3 rounded-xl text-sm font-semibold text-[#6650A4] hover:bg-[#F2EFFA] transition-colors cursor-pointer"
                  >
                    View My Impact
                  </button>
                </div>
              </>
            );
          })()}
        </section>
      )}
    </div>
  );
}
