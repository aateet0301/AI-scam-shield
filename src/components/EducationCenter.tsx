import { BookOpen, CheckCircle2, HelpCircle, RotateCcw, Search, X, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { getEducationTopics, getQuizQuestions } from "../data/educationData";
import { TRANSLATIONS } from "../data/i18n";
import type { AppLanguage } from "../types/scam";

interface EducationCenterProps {
  language: AppLanguage;
}

export function EducationCenter({ language }: EducationCenterProps) {
  const t = TRANSLATIONS[language];
  const topics = useMemo(() => getEducationTopics(language), [language]);
  const quizQuestions = useMemo(() => getQuizQuestions(language), [language]);

  const [search, setSearch] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  // Interactive Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const selectedTopic = useMemo(
    () => topics.find((topic) => topic.id === selectedTopicId) ?? null,
    [topics, selectedTopicId]
  );

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.category.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q)
    );
  }, [search, topics]);

  const quizScore = useMemo(() => {
    return quizQuestions.reduce((acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc), 0);
  }, [answers, quizQuestions]);

  const allAnswered = Object.keys(answers).length === quizQuestions.length;

  const resetQuiz = () => {
    setAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.educationTitle}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-400">{t.educationSubtitle}</p>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaybooksPlaceholder}
            aria-label={t.searchPlaybooksPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-cyan-500 focus:outline-none dark:border-slate-800 dark:bg-[#0C1424] dark:text-slate-100"
          />
        </div>
      </div>

      {/* 12 Interactive Scam Cards */}
      {filteredTopics.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#0C1424] dark:text-slate-400">
          {t.noPlaybooksMatch}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 text-left transition-colors hover:border-cyan-500/60 dark:border-slate-800 dark:bg-[#0C1424] dark:hover:border-cyan-500/50"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>{topic.category}</span>
                  <BookOpen className="h-4 w-4 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                </div>
                <h2 className="mt-3 font-display text-lg font-semibold text-slate-900 group-hover:text-cyan-700 dark:text-white dark:group-hover:text-cyan-300">
                  {topic.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{topic.summary}</p>
              </div>
              <div className="mt-4 text-xs font-semibold text-cyan-700 dark:text-cyan-400">{t.readPlaybookCta}</div>
            </button>
          ))}
        </div>
      )}

      {/* Interactive Scam Awareness Quiz */}
      <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0C1424]">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-700 dark:text-cyan-400">
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.quizBadge}</span>
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">{t.quizTitle}</h2>
          </div>

          {quizSubmitted && (
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-cyan-500/30 bg-cyan-50 px-4 py-2 font-mono text-sm font-bold text-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-300 tabular-nums">
                {t.scoreLabel} {quizScore} / {quizQuestions.length}
              </div>
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t.retakeLabel}</span>
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-6">
          {quizQuestions.map((q, qIdx) => {
            const picked = answers[q.id];
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-[#08101D]"
              >
                <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                  0{qIdx + 1}. {q.question}
                </div>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = picked === oIdx;
                    const isCorrectOption = oIdx === q.correctIndex;
                    let optionStyle =
                      "border-slate-200 bg-white text-slate-800 hover:border-cyan-400 dark:border-slate-800 dark:bg-[#060B14] dark:text-slate-200";

                    if (quizSubmitted) {
                      if (isCorrectOption) {
                        optionStyle =
                          "border-emerald-500 bg-emerald-50 text-emerald-950 dark:border-emerald-500/60 dark:bg-emerald-950/40 dark:text-emerald-200";
                      } else if (isSelected && !isCorrectOption) {
                        optionStyle =
                          "border-red-500 bg-red-50 text-red-950 dark:border-red-500/60 dark:bg-red-950/40 dark:text-red-200";
                      }
                    } else if (isSelected) {
                      optionStyle =
                        "border-cyan-500 bg-cyan-50 text-cyan-950 dark:border-cyan-400 dark:bg-cyan-950/50 dark:text-cyan-100";
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`flex w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${optionStyle}`}
                      >
                        <span>{opt}</span>
                        {quizSubmitted && isCorrectOption && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        )}
                        {quizSubmitted && isSelected && !isCorrectOption && (
                          <XCircle className="h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-white">{t.explanationLabel} </span>
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {!quizSubmitted && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {t.answeredOfPrefix ? `${t.answeredOfPrefix} ` : ""}
              {Object.keys(answers).length} {t.answeredOfMid} {quizQuestions.length} {t.answeredOfSuffix}
            </span>
            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setQuizSubmitted(true)}
              className="rounded-lg bg-cyan-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-cyan-500 dark:text-slate-950"
            >
              {t.checkAnswersCta}
            </button>
          </div>
        )}
      </section>

      {/* Topic Playbook Detail Modal */}
      {selectedTopic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={selectedTopic.title}
        >
          <div className="my-6 w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0C1424]">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <div className="text-xs font-semibold text-cyan-700 dark:text-cyan-400">{selectedTopic.category}</div>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {selectedTopic.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTopicId(null)}
                aria-label={t.closeTopicAria}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm">
              <div>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.modalWhatItIs}</h3>
                <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">{selectedTopic.whatItIs}</p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t.modalHowItWorks}</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedTopic.howItWorks.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-amber-700 dark:text-amber-400">{t.modalWarningSigns}</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedTopic.warningSigns.map((sign, i) => (
                    <li key={i}>{sign}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#08101D]">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t.modalExample}</div>
                <p className="mt-1 font-mono text-xs text-slate-800 dark:text-cyan-200">{selectedTopic.example}</p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{t.modalHowToStaySafe}</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {selectedTopic.howToStaySafe.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
