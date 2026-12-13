import { useMemo, useState } from "react";
import { quizQuestions } from "../data/quiz";
import { useProgress } from "../lib/progress";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, PageIntro } from "../components/ui";

type Answers = Record<string, number>;

export default function QuizPage() {
  const { quizBest, setQuizBest } = useProgress();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [finished, setFinished] = useState(false);

  const current = quizQuestions[index];
  const selected = current ? answers[current.id] : undefined;
  const answered = selected !== undefined;

  const score = useMemo(
    () => quizQuestions.reduce((total, q) => total + (answers[q.id] === q.correct ? 1 : 0), 0),
    [answers]
  );

  const wrong = useMemo(() => quizQuestions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== q.correct), [answers]);

  const topicBreakdown = useMemo(() => {
    const map = new Map<string, { right: number; total: number }>();
    quizQuestions.forEach((q) => {
      const entry = map.get(q.topic) ?? { right: 0, total: 0 };
      entry.total += 1;
      if (answers[q.id] === q.correct) entry.right += 1;
      map.set(q.topic, entry);
    });
    return Array.from(map.entries()).sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total);
  }, [answers]);

  function choose(option: number) {
    if (answered) return;
    setAnswers((prev) => ({ ...prev, [current.id]: option }));
  }

  function next() {
    if (index === quizQuestions.length - 1) {
      setFinished(true);
      setQuizBest(score);
      return;
    }
    setIndex((i) => i + 1);
  }

  function restart() {
    setAnswers({});
    setIndex(0);
    setFinished(false);
    setStarted(true);
  }

  if (!started) {
    return (
      <div className="animate-rise">
        <PageIntro
          eyebrow="Rapid check · self-test"
          title="Sixteen quick checks. No marks, no panic."
          description="This is a diagnostic, not a mock paper. It covers the high-frequency ideas from the previous paper and the suggestion notes. Answer one at a time, read the explanation, and let the result tell you exactly what to revise next."
        />
        <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-forest-deep/20 bg-forest p-6 text-[#f4f0e4] shadow-card sm:p-8">
            <div className="dot-grid absolute inset-0 opacity-40" />
            <div className="relative">
              <Badge tone="gold" className="border-[#e4d2a4]/40 bg-[#f4e8ca] text-[#5e4717]">{quizQuestions.length} checks · 9 topics</Badge>
              <h2 className="display mt-4 text-3xl font-semibold leading-tight">Your honest baseline in about 15 minutes.</h2>
              <p className="mt-3 max-w-md text-[13px] leading-relaxed text-[#dbe2d4]">
                {quizQuestions.length} multiple-choice checks across trees, heaps, BSTs, graphs, algorithms, probability, matrices, vectors and functions. Every answer has a one-paragraph explanation.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStarted(true)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#f4e8ca] px-5 py-2.5 text-[12.5px] font-extrabold text-forest-deep transition-transform hover:-translate-y-0.5"
                >
                  <Icon name="play" size={14} /> Start the check
                </button>
                <span className="text-[11px] font-semibold text-[#c4d0bf]">Best score: {quizBest}/{quizQuestions.length}</span>
              </div>
            </div>
            <div className="relative mt-8 grid grid-cols-4 gap-2 text-center">
              {[
                ["16", "checks"],
                ["9", "topics"],
                ["0", "negative marks"],
                ["1", "next step"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-lg border border-white/15 bg-white/5 px-2 py-2.5">
                  <p className="display text-xl font-semibold text-[#e5cf98]">{n}</p>
                  <p className="text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#c4d0bf]">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-5">
              <p className="eyebrow mb-3 text-gold">Before you start</p>
              <ul className="space-y-3">
                {[
                  ["No calculator needed", "All numbers are chosen so the fractions simplify cleanly."],
                  ["Write on rough paper", "If a check surprises you, redo it by hand — the recall is the point."],
                  ["One answer per check", "You cannot change an answer after selecting; that is deliberate."],
                  ["Feed the score back", "The weak-topic list links to the exact notes to read."],
                ].map(([title, text]) => (
                  <li key={title} className="flex gap-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage text-forest">
                      <Icon name="checklist" size={11} />
                    </span>
                    <span>
                      <span className="block text-[12px] font-bold text-ink">{title}</span>
                      <span className="block text-[11.5px] leading-relaxed text-muted">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#e3d3ab] bg-gold-soft/60 p-4 text-[11.5px] leading-relaxed text-[#6d521e]">
              <span className="font-extrabold">Exam mindset: </span>
              In the real paper, each subpart carries 10–15 marks. Explain the instrument you used: a traversal rule, a sample space, a dimension check, or a sorted edge list.
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    const percent = Math.round((score / quizQuestions.length) * 100);
    const verdict =
      percent >= 85 ? "Exam-ready on the core." : percent >= 65 ? "Solid base, a few precise gaps." : percent >= 40 ? "You know the language; revise the methods." : "Start with the topic notes, then retry.";
    return (
      <div className="animate-rise">
        <PageIntro eyebrow="Rapid check · result" title={`You checked ${score} of ${quizQuestions.length}.`} description={verdict} />
        <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr]">
          <div className="relative overflow-hidden rounded-2xl bg-forest p-6 text-[#f4f0e4]">
            <div className="dot-grid absolute inset-0 opacity-30" />
            <div className="relative flex flex-col items-center text-center">
              <div className="relative grid h-36 w-36 place-items-center">
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="8" />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="#e5cf98"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 52}
                    strokeDashoffset={2 * Math.PI * 52 * (1 - percent / 100)}
                  />
                </svg>
                <div>
                  <p className="display text-4xl font-semibold text-[#f4e8ca]">{percent}%</p>
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#c4d0bf]">diagnostic</p>
                </div>
              </div>
              <p className="mt-4 display text-2xl font-semibold">{verdict}</p>
              <p className="mt-1 text-[11.5px] text-[#c4d0bf]">Best recorded score: {Math.max(quizBest, score)}/{quizQuestions.length}</p>
              <div className="mt-5 flex gap-2">
                <button type="button" onClick={restart} className="rounded-lg bg-[#f4e8ca] px-4 py-2 text-[11.5px] font-extrabold text-forest-deep">
                  Retry all checks
                </button>
                <Link to="/topics" className="rounded-lg border border-white/25 px-4 py-2 text-[11.5px] font-bold text-[#f4f0e4]">
                  Open topic notes
                </Link>
              </div>
            </div>
          </div>

          <div className="card p-5 sm:p-6">
            <p className="eyebrow mb-3 text-clay">Topic-by-topic signal</p>
            <div className="space-y-2.5">
              {topicBreakdown.map(([topic, stats]) => {
                const pct = Math.round((stats.right / stats.total) * 100);
                return (
                  <div key={topic} className="flex items-center gap-3">
                    <span className="w-[120px] shrink-0 text-[11px] font-bold text-ink">{topic}</span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line-soft">
                      <span className={cn("block h-full rounded-full", pct === 100 ? "bg-forest" : pct >= 50 ? "bg-gold" : "bg-clay")} style={{ width: `${pct}%` }} />
                    </span>
                    <span className="w-10 shrink-0 text-right font-mono text-[10px] text-muted">
                      {stats.right}/{stats.total}
                    </span>
                  </div>
                );
              })}
            </div>
            {wrong.length > 0 ? (
              <div className="mt-5">
                <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-ink">Recheck these {wrong.length}</p>
                <div className="max-h-[260px] space-y-2 overflow-y-auto pr-1">
                  {wrong.map((q) => (
                    <div key={q.id} className="rounded-lg border border-line-soft bg-paper/60 p-3">
                      <p className="text-[11.5px] font-bold text-ink">{q.question}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-muted">
                        Correct answer: <span className="font-semibold text-forest">{q.options[q.correct]}</span>. {q.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-5 rounded-lg border border-[#cfdcc3] bg-[#f2f6ec] p-3 text-[12px] font-semibold text-forest">
                Every check correct. Move to the previous-paper walkthrough and write full solutions under a timer.
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-rise">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow text-clay">Rapid check · self-test</p>
          <p className="mt-1 text-[12px] font-semibold text-muted">
            Check {index + 1} of {quizQuestions.length} · {current.topic}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="sage">{Object.keys(answers).filter((k) => answers[k] === quizQuestions.find((q) => q.id === k)?.correct).length} correct so far</Badge>
          <button type="button" onClick={() => setStarted(false)} className="text-[11px] font-bold text-muted underline underline-offset-4 hover:text-ink">
            Exit
          </button>
        </div>
      </div>

      <div className="mb-5 flex gap-1">
        {quizQuestions.map((q, i) => (
          <span
            key={q.id}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors",
              i < index ? (answers[q.id] === q.correct ? "bg-forest" : "bg-clay") : i === index ? "bg-gold" : "bg-line"
            )}
          />
        ))}
      </div>

      <div className="mx-auto max-w-3xl space-y-4">
        <div className="card overflow-hidden">
          <div className="border-b border-line-soft bg-surface px-5 py-5 sm:px-7">
            <div className="mb-3 flex items-center gap-2">
              <Badge tone="neutral">{current.topic}</Badge>
              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-muted">Choose one</span>
            </div>
            <h2 className="display text-[1.4rem] font-semibold leading-snug text-ink sm:text-[1.65rem]">{current.question}</h2>
          </div>
          <div className="space-y-2.5 p-5 sm:p-7">
            {current.options.map((option, i) => {
              const chosen = selected === i;
              const isCorrect = answered && i === current.correct;
              const isWrong = answered && chosen && i !== current.correct;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={answered}
                  onClick={() => choose(i)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all",
                    !answered && "border-line bg-surface hover:-translate-y-0.5 hover:border-forest/35 hover:bg-sage/30",
                    isCorrect && "border-[#9dbb8f] bg-[#eef5e8]",
                    isWrong && "border-[#dfb6a6] bg-[#fbefe9]",
                    answered && !isCorrect && !isWrong && "border-line-soft bg-paper/40 opacity-65"
                  )}
                >
                  <span
                    className={cn(
                      "grid h-7 w-7 shrink-0 place-items-center rounded-full border font-mono text-[10px] font-bold",
                      isCorrect ? "border-forest bg-forest text-white" : isWrong ? "border-clay bg-clay text-white" : "border-line bg-paper text-ink"
                    )}
                  >
                    {isCorrect ? <Icon name="checklist" size={12} /> : isWrong ? <Icon name="close" size={12} /> : String.fromCharCode(65 + i)}
                  </span>
                  <span className="text-[13px] font-semibold leading-snug text-ink">{option}</span>
                </button>
              );
            })}

            {answered && (
              <div className={cn("mt-3 rounded-xl border p-4", selected === current.correct ? "border-[#cfdcc3] bg-[#f2f6ec]" : "border-[#ecd4c6] bg-[#fbf1eb]")}>
                <p className={cn("text-[10px] font-extrabold uppercase tracking-[0.12em]", selected === current.correct ? "text-forest" : "text-clay")}>
                  {selected === current.correct ? "Correct · here is why" : "Not quite · fix the idea"}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-soft">{current.explanation}</p>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <span className="text-[10.5px] font-semibold text-muted">{answered ? "Explanation recorded." : "Pick an option to see the reason."}</span>
              <button
                type="button"
                onClick={next}
                disabled={!answered}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[12px] font-extrabold transition-all",
                  answered ? "bg-forest text-[#f7f3e8] hover:bg-forest-deep" : "cursor-not-allowed bg-line-soft text-muted"
                )}
              >
                {index === quizQuestions.length - 1 ? "Finish & see score" : "Next check"}
                <Icon name="arrow" size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
