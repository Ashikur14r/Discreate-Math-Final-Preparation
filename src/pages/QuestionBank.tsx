import { useMemo, useState } from "react";
import { bankQuestions } from "../data/questions";
import { topics } from "../data/topics";
import { useProgress } from "../lib/progress";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, Meter, PageIntro } from "../components/ui";

const typeFilters = ["All", "Worked", "Definition", "Difference", "Algorithm", "Proof"] as const;

export default function QuestionBank() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("All");
  const [type, setType] = useState<(typeof typeFilters)[number]>("All");
  const [marks, setMarks] = useState<"All" | "3–4" | "5–6" | "7+">("All");
  const [openId, setOpenId] = useState<string | null>("tree-q1");
  const [order, setOrder] = useState<"paper" | "easy" | "hard">("paper");
  const { solvedQuestions, toggleQuestion } = useProgress();

  const bankTopics = useMemo(() => topics.filter((t) => bankQuestions.some((q) => q.topic === t.id)), []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    let list = bankQuestions.filter((item) => {
      if (topic !== "All" && item.topic !== topic) return false;
      if (type !== "All" && item.type !== type) return false;
      if (marks === "3–4" && item.marks > 4) return false;
      if (marks === "5–6" && (item.marks < 5 || item.marks > 6)) return false;
      if (marks === "7+" && item.marks < 7) return false;
      if (q && !`${item.prompt} ${item.answer.join(" ")} ${item.topicLabel}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (order === "easy") list = [...list].sort((a, b) => a.marks - b.marks);
    if (order === "hard") list = [...list].sort((a, b) => b.marks - a.marks);
    return list;
  }, [query, topic, type, marks, order]);

  const solvedCount = solvedQuestions.filter((id) => filtered.some((q) => q.id === id)).length;

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Question bank · every likely prompt"
        title={`${bankQuestions.length} possible questions, with answers hidden until you try.`}
        description="Grouped by the same topics as the published paper. Use the filter to drill one topic, or search for a term. Mark a card done only after you have written the answer without looking. The prompts marked Q1, Q2 and Q5 are the actual previous-paper patterns."
        action={
          <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-[13px] font-bold text-ink">
            <Icon name="checklist" size={13} className="text-forest" />
            {solvedQuestions.filter((id) => bankQuestions.some((q) => q.id === id)).length}/{bankQuestions.length} attempted
          </div>
        }
      />

      <div className="mb-5 rounded-2xl border border-line bg-surface p-3">
        <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-line bg-paper/50 px-3 py-2">
            <Icon name="search" size={14} className="text-muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a question or a concept…" className="w-full bg-transparent text-[14.5px] outline-none placeholder:text-muted" />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="text-muted hover:text-ink" aria-label="Clear search">
                <Icon name="close" size={12} />
              </button>
            )}
          </div>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="rounded-lg border border-line bg-surface px-2.5 py-2 text-[13.5px] font-semibold text-ink outline-none"
            aria-label="Filter by topic"
          >
            <option value="All">All topics</option>
            {bankTopics.map((t) => (
              <option key={t.id} value={t.id}>{t.title}</option>
            ))}
          </select>
          <select
            value={marks}
            onChange={(e) => setMarks(e.target.value as typeof marks)}
            className="rounded-lg border border-line bg-surface px-2.5 py-2 text-[13.5px] font-semibold text-ink outline-none"
            aria-label="Filter by marks"
          >
            <option value="All">Any marks</option>
            <option value="3–4">3–4 marks</option>
            <option value="5–6">5–6 marks</option>
            <option value="7+">7+ marks</option>
          </select>
          <select
            value={order}
            onChange={(e) => setOrder(e.target.value as typeof order)}
            className="rounded-lg border border-line bg-surface px-2.5 py-2 text-[13.5px] font-semibold text-ink outline-none"
            aria-label="Sort questions"
          >
            <option value="paper">Paper order</option>
            <option value="easy">Shortest first</option>
            <option value="hard">Longest first</option>
          </select>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {typeFilters.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[12.5px] font-bold transition-all",
                type === t ? "border-forest bg-forest text-[#f7f3e8]" : "border-line bg-surface text-muted hover:text-ink"
              )}
            >
              {t}
            </button>
          ))}
          <span className="ml-auto self-center font-mono text-[12px] text-muted">{filtered.length} results</span>
        </div>
      </div>

      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[12px] text-muted">{solvedCount} of {filtered.length} in this view attempted</span>
        <div className="max-w-[220px] flex-1">
          <Meter value={filtered.length ? (solvedCount / filtered.length) * 100 : 0} />
        </div>
      </div>

      <div className="space-y-2.5">
        {filtered.map((item) => {
          const open = openId === item.id;
          const solved = solvedQuestions.includes(item.id);
          return (
            <article key={item.id} className={cn("overflow-hidden rounded-xl border bg-surface transition-all", open ? "border-[#c5d4ba] shadow-card" : "border-line hover:border-forest/25", solved && "border-l-2 border-l-forest")}>
              <div className="flex items-start gap-3 px-4 py-3.5">
                <button
                  type="button"
                  aria-label={solved ? "Mark not done" : "Mark done"}
                  onClick={() => toggleQuestion(item.id)}
                  className={cn("mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border transition-colors", solved ? "border-forest bg-forest text-[#f4f0e4]" : "border-line bg-paper text-muted hover:border-forest/40")}
                >
                  {solved ? <Icon name="checklist" size={12} /> : <span className="h-1.5 w-1.5 rounded-full bg-line" />}
                </button>
                <button type="button" onClick={() => setOpenId(open ? null : item.id)} className="min-w-0 flex-1 text-left">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge tone="sage" className="px-2 py-0.5 text-[11px]">{item.topicLabel}</Badge>
                    <Badge tone="neutral" className="px-2 py-0.5 text-[11px]">{item.type}</Badge>
                    <span className="font-mono text-[11.5px] font-bold text-gold">{item.marks} marks</span>
                    <span className={cn("font-mono text-[11.5px] font-bold uppercase", item.difficulty === "Easy" ? "text-forest/70" : item.difficulty === "Medium" ? "text-[#8b6a26]" : "text-clay")}>{item.difficulty}</span>
                    {item.examTag && <span className="ml-auto hidden rounded bg-[#f7f3e9] px-1.5 py-0.5 font-mono text-[11px] text-muted sm:inline">{item.examTag}</span>}
                  </div>
                  <h2 className="mt-1.5 text-[15px] font-bold leading-snug text-ink">{item.prompt}</h2>
                </button>
                <span className={cn("mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border text-muted transition-all", open && "rotate-180 border-forest/30 text-forest")} aria-hidden="true">
                  <Icon name="down" size={12} />
                </span>
              </div>
              {open && (
                <div className="animate-rise border-t border-line-soft bg-[#fdfaf4] px-4 py-4 pl-12">
                  <p className="mb-2 flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-forest">
                    <Icon name="shield" size={11} /> Model answer
                  </p>
                  <ol className="space-y-2">
                    {item.answer.map((a, i) => (
                      <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-ink-soft">
                        <span className="mt-[1px] grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-white font-mono text-[11.5px] font-bold text-forest">{i + 1}</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line-soft pt-3">
                    <span className="text-[12.5px] font-semibold text-muted">Write it from memory first, then mark it.</span>
                    <button
                      type="button"
                      onClick={() => toggleQuestion(item.id)}
                      className={cn("ml-auto rounded-full border px-3 py-1.5 text-[12.5px] font-bold", solved ? "border-forest bg-sage text-forest" : "border-line bg-surface text-ink hover:border-forest/30")}
                    >
                      {solved ? "Attempted ✓" : "Mark as attempted"}
                    </button>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <div className="card p-10 text-center">
          <p className="display text-xl font-semibold text-ink">No match.</p>
          <p className="mt-1 text-[14.5px] text-muted">Clear the topic/type filters or try a shorter search.</p>
        </div>
      )}
    </div>
  );
}
