import { useMemo, useState } from "react";
import { definitions, differences } from "../data/reference";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, PageIntro } from "../components/ui";
import { useProgress } from "../lib/progress";
import { Link } from "../lib/router";

const groups = ["All", "Structures", "Graphs", "Functions", "Probability", "Vectors", "Matrices"] as const;

export default function DefinitionsPage() {
  const [tab, setTab] = useState<"definitions" | "differences">("definitions");
  const [group, setGroup] = useState<(typeof groups)[number]>("All");
  const [query, setQuery] = useState("");
  const { masteredTopics } = useProgress();

  const filteredDefs = useMemo(() => {
    const q = query.toLowerCase().trim();
    return definitions.filter(
      (d) => (group === "All" || d.group === group) && (!q || `${d.term} ${d.definition} ${d.example} ${d.exam}`.toLowerCase().includes(q))
    );
  }, [group, query]);

  const filteredDiffs = useMemo(() => {
    const q = query.toLowerCase().trim();
    return differences.filter((d) => !q || `${d.title} ${d.rows.map((r) => r.join(" ")).join(" ")}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Reference · definitions & differences"
        title="The exact words the examiner is looking for."
        description="This is the handwritten suggestion list, transcribed and expanded. Every definition has a plain-language meaning, a concrete example and an exam warning. The difference tables are the ones repeatedly asked for in short questions."
        action={
          <Link to="/quiz" className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-[13.5px] font-bold text-ink hover:border-forest/30">
            <Icon name="checklist" size={13} /> Test yourself
          </Link>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {[
          [String(definitions.length), "definitions", "Every term on the handwritten list, plus vectors and matrices."],
          [String(differences.length), "difference tables", "Including all 7 listed in the suggestion note."],
          [String(masteredTopics.length), "topics mastered", "Your private progress on this device."],
        ].map(([n, l, d]) => (
          <div key={l} className="rounded-xl border border-line bg-surface px-4 py-3.5">
            <p className="display text-2xl font-semibold text-forest">{n}</p>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-muted">{l}</p>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 md:flex-row md:items-center">
        <div className="flex flex-wrap rounded-lg bg-paper p-1">
          <button type="button" onClick={() => setTab("definitions")} className={cn("rounded-md px-3.5 py-1.5 text-[14px] font-bold", tab === "definitions" ? "bg-forest text-[#f7f3e8]" : "text-muted hover:text-ink")}>
            Definitions · {definitions.length}
          </button>
          <button type="button" onClick={() => setTab("differences")} className={cn("rounded-md px-3.5 py-1.5 text-[14px] font-bold", tab === "differences" ? "bg-forest text-[#f7f3e8]" : "text-muted hover:text-ink")}>
            Differences · {differences.length}
          </button>
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-line px-3 py-2">
          <Icon name="search" size={13} className="text-muted" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a term or a row…" className="w-full bg-transparent text-[14.5px] outline-none placeholder:text-muted" />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="text-muted hover:text-ink">
              <Icon name="close" size={12} />
            </button>
          )}
        </div>
      </div>

      {tab === "definitions" ? (
        <div>
          <div className="mb-4 flex flex-wrap gap-1.5">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={cn(
                  "rounded-full border px-3 py-1 text-[13px] font-bold transition-all",
                  group === g ? "border-forest bg-sage text-forest" : "border-line bg-surface text-muted hover:text-ink"
                )}
              >
                {g}
              </button>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {filteredDefs.map((d) => (
              <article key={d.id} className="card group p-4 transition-all hover:border-forest/25 hover:shadow-card">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="display text-[1.05rem] font-semibold leading-tight text-ink">{d.term}</h3>
                  <Badge tone="neutral" className="shrink-0 px-2 py-0.5 text-[11px]">{d.group}</Badge>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{d.definition}</p>
                <div className="mt-3 grid gap-2 border-t border-line-soft pt-2.5">
                  <p className="text-[13.5px] leading-relaxed text-muted">
                    <span className="font-mono text-[11.5px] font-bold uppercase tracking-wider text-gold">eg </span>
                    {d.example}
                  </p>
                  <p className="rounded-md bg-[#f7f3e9] px-2.5 py-1.5 text-[13px] leading-relaxed text-ink-soft">
                    <span className="font-bold text-forest">Exam note: </span>
                    {d.exam}
                  </p>
                </div>
              </article>
            ))}
          </div>
          {filteredDefs.length === 0 && <p className="card p-8 text-center text-[15px] text-muted">No definition matches that search.</p>}
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredDiffs.map((d) => (
            <article key={d.id} className="card overflow-hidden">
              <div className="flex items-start gap-3 border-b border-line-soft px-4 py-3.5">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold-soft text-[#7a5c20]">
                  <Icon name="layers" size={15} />
                </span>
                <div>
                  <h3 className="text-[15px] font-extrabold text-ink">{d.title}</h3>
                  <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted">{d.topic}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 bg-[#f0ebdf] text-[11.5px] font-extrabold uppercase tracking-[0.08em] text-forest">
                <div className="border-r border-line px-3 py-2">{d.head[0]}</div>
                <div className="px-3 py-2">{d.head[1]}</div>
              </div>
              {d.rows.map(([a, b], i) => (
                <div key={i} className={cn("grid grid-cols-2 border-t border-line-soft text-[13px] leading-relaxed", i % 2 ? "bg-[#fdfaf4]" : "bg-surface")}>
                  <div className="border-r border-line-soft px-3 py-2 font-semibold text-ink">{a}</div>
                  <div className="px-3 py-2 text-ink-soft">{b}</div>
                </div>
              ))}
              <p className="border-t border-line-soft bg-[#fbf8f0] px-3 py-2.5 text-[13px] leading-relaxed text-muted">
                <span className="font-mono text-[11.5px] font-bold uppercase tracking-wider text-gold">Remember </span>
                {d.memory}
              </p>
            </article>
          ))}
          {filteredDiffs.length === 0 && <p className="card p-8 text-center text-[15px] text-muted">No difference table matches that search.</p>}
        </div>
      )}

      <div className="mt-6 rounded-xl border border-[#e3d3ab] bg-[#fbf5e7] p-4">
        <p className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#7a5c20]">
          <Icon name="cap" size={13} /> How to store a definition
        </p>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[#6d521e]">
          Write the definition, then immediately write one example and one non-example. “A pseudograph allows loops and multiple edges” becomes useful only when you can say why a simple graph is not a pseudograph. Use the definition cards in pairs for active recall.
        </p>
      </div>
    </div>
  );
}
