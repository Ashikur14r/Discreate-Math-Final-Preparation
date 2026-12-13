import { useMemo, useState } from "react";
import { topics } from "../data/topics";
import { useProgress } from "../lib/progress";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, Meter, PageIntro } from "../components/ui";

const unitFilters = ["All", "Structures", "Graphs", "Mathematics"] as const;
const icons: Record<string, string> = {
  trees: "tree",
  bst: "search",
  heaps: "layers",
  graphs: "network",
  algorithms: "graph",
  probability: "target",
  matrices: "grid",
  vectors: "arrow",
  functions: "sigma",
};

const suggestionChecks = [
  "Tree classification: binary, complete, full",
  "BST insertion and deletion",
  "All tree traversals",
  "Heaps: recognise and rebuild",
  "Graph definitions and degree",
  "Euler & Hamilton paths/circuits",
  "Isomorphism",
  "Kruskal, Prim, DFS, BFS",
  "Conditional probability + dice/coins/balls",
  "Matrix conditions, multiplication, A⁻¹, det",
  "Dot & cross product",
  "Function types and domain/range",
  "All definitions on the handwritten list",
  "All 8 difference tables",
];

export default function TopicsPage() {
  const [unit, setUnit] = useState<(typeof unitFilters)[number]>("All");
  const { masteredTopics, toggleTopic } = useProgress();
  const filtered = useMemo(() => topics.filter((t) => unit === "All" || t.unit === unit), [unit]);

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Topic notes · from scratch"
        title="Nine topics. Each one explained like you have never seen it."
        description="Every section moves in the same order: what it is, why the method works, a solved paper-style example, then the mistakes that cost marks. Use the mastery button only when you can teach the topic back."
        action={
          <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-forest text-[#f7f3e8]">
              <Icon name="checklist" size={12} />
            </span>
            <span className="text-[13.5px] font-bold text-ink">{masteredTopics.length}/9 mastered</span>
            <span className="w-16"><Meter value={(masteredTopics.length / 9) * 100} /></span>
          </div>
        }
      />

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex rounded-xl bg-paper p-1">
          {unitFilters.map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={cn("rounded-lg px-3 py-1.5 text-[13.5px] font-bold transition-all sm:px-4", unit === u ? "bg-forest text-[#f7f3e8]" : "text-muted hover:text-ink")}
            >
              {u === "All" ? "All topics" : u}
            </button>
          ))}
        </div>
        <p className="text-[13px] leading-relaxed text-muted">
          <span className="font-bold text-ink">Priority:</span> Must-do first · High next · Medium for the final sweep
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((topic) => {
          const mastered = masteredTopics.includes(topic.id);
          return (
            <article
              key={topic.id}
              className={cn(
                "card group relative flex flex-col overflow-hidden p-5 transition-all hover:-translate-y-0.5 hover:shadow-lift sm:p-6",
                mastered && "border-[#bccfb1] bg-[#fdfef9]"
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-mono text-[12.5px] font-bold text-gold">{String(topics.findIndex((t) => t.id === topic.id) + 1).padStart(2, "0")}</span>
                <div className="flex flex-wrap items-center justify-end gap-1.5">
                  <Badge tone={topic.priority === "Must-do" ? "forest" : topic.priority === "High" ? "gold" : "neutral"} className="px-2 py-0.5 text-[11px]">
                    {topic.priority}
                  </Badge>
                  <Badge tone="neutral" className="px-2 py-0.5 text-[11px]">{topic.expectedMarks}</Badge>
                </div>
              </div>
              <div className="mt-3 flex items-start gap-3">
                <span className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-xl", mastered ? "bg-forest text-[#f4f0e4]" : "bg-sage text-forest")}>
                  <Icon name={icons[topic.id] ?? "book"} size={19} />
                </span>
                <div>
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.13em] text-muted">{topic.kicker}</p>
                  <h2 className="display mt-0.5 text-[1.25rem] font-semibold leading-tight text-ink">{topic.title}</h2>
                </div>
              </div>
              <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-muted">{topic.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {topic.sections.slice(0, 3).map((s) => (
                  <span key={s.id} className="rounded bg-paper px-1.5 py-0.5 text-[11.5px] font-semibold text-ink-soft">
                    {s.title.replace(/^\d+\.\s*/, "")}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line-soft pt-3">
                <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-muted">
                  <Icon name="clock" size={10} /> {topic.hours} h · {topic.sections.length} sections
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleTopic(topic.id)}
                    className={cn("rounded-full border px-2.5 py-1 text-[12px] font-bold", mastered ? "border-forest bg-forest text-[#f7f3e8]" : "border-line text-muted hover:border-forest/30 hover:text-forest")}
                  >
                    {mastered ? "Mastered ✓" : "Mark mastered"}
                  </button>
                  <Link to={`/topics/${topic.id}`} className="inline-flex items-center gap-1 rounded-full bg-forest px-3 py-1.5 text-[12.5px] font-bold text-[#f7f3e8] transition-colors hover:bg-forest-deep">
                    Read <Icon name="arrow" size={11} />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft px-5 py-4">
          <div>
            <p className="eyebrow text-clay">Coverage audit</p>
            <h2 className="display mt-1 text-xl font-semibold text-ink">Every item in your handwritten suggestion</h2>
          </div>
          <Badge tone="sage" dot>100% mapped</Badge>
        </div>
        <div className="grid gap-x-6 gap-y-2 px-5 py-4 sm:grid-cols-2">
          {suggestionChecks.map((c) => (
            <p key={c} className="flex items-start gap-2 text-[14px] leading-relaxed text-ink-soft">
              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-sage text-forest">
                <Icon name="checklist" size={9} />
              </span>
              {c}
            </p>
          ))}
        </div>
        <p className="border-t border-line-soft bg-[#fbf8f0] px-5 py-3 text-[13px] leading-relaxed text-muted">
          The note also says function is a likely common area and that heaps can be prioritised last if time is short. Our recommendation: heaps still appear in the printed paper, so learn the recognition + rebuild method even if you skip deeper heap proofs.
        </p>
      </section>
    </div>
  );
}
