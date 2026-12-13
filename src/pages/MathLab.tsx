import { useMemo, useState } from "react";
import { drills, drillTopics, mathsToolkit, type Drill } from "../data/drills";
import { useProgress } from "../lib/progress";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Meter, PageIntro } from "../components/ui";

function normalise(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[−–—]/g, "-")
    .replace(/[×✕]/g, "x")
    .replace(/°/g, "")
    .replace(/[.]$/, "");
}

function DrillCard({
  drill,
  index,
  solved,
  onSolved,
}: {
  drill: Drill;
  index: number;
  solved: boolean;
  onSolved: () => void;
}) {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "correct" | "wrong">("idle");
  const [revealed, setRevealed] = useState(false);

  function check() {
    if (!value.trim()) return;
    const answer = normalise(value);
    const isCorrect = drill.accept.some((a) => normalise(a) === answer);
    setState(isCorrect ? "correct" : "wrong");
    if (isCorrect) {
      setRevealed(true);
      onSolved();
    }
  }

  return (
    <article
      className={cn(
        "overflow-hidden rounded-xl border bg-surface transition-all",
        solved ? "border-[#bccfb1]" : state === "wrong" ? "border-[#dfb6a6]" : "border-line hover:border-forest/25"
      )}
    >
      <div className="flex items-start gap-3 px-4 py-3.5">
        <span className={cn("mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md border font-mono text-[12.5px] font-bold", solved ? "border-forest bg-forest text-[#f4f0e4]" : "border-line bg-paper text-forest")}>
          {solved ? <Icon name="checklist" size={12} /> : String(index + 1).padStart(2, "0")}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[15px] font-extrabold leading-snug text-ink">{drill.title}</span>
            <span className="rounded bg-paper px-1.5 py-0.5 font-mono text-[11px] font-bold text-muted">{drill.marks} marks</span>
            <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-muted">{drill.topic}</span>
          </div>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{drill.question}</p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <input
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setState("idle");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") check();
              }}
              placeholder="Type your answer…"
              aria-label={`Answer for ${drill.title}`}
              className={cn(
                "h-8 w-[190px] rounded-lg border bg-[#fdfaf4] px-2.5 font-mono text-[14px] text-ink outline-none transition-colors placeholder:font-sans placeholder:text-muted",
                state === "correct" ? "border-forest bg-[#f2f6ec]" : state === "wrong" ? "border-clay" : "border-line focus:border-forest/50"
              )}
            />
            <button type="button" onClick={check} className="h-8 rounded-lg bg-forest px-3 text-[13px] font-bold text-[#f7f3e8] transition-colors hover:bg-forest-deep">
              Check
            </button>
            <button
              type="button"
              onClick={() => setRevealed((v) => !v)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-line px-2.5 text-[12.5px] font-bold text-muted hover:border-forest/30 hover:text-forest"
            >
              <Icon name="eye" size={11} /> {revealed ? "Hide solution" : "Show solution"}
            </button>
            {state === "correct" && <span className="inline-flex items-center gap-1 text-[13px] font-bold text-forest"><Icon name="checklist" size={11} /> Correct</span>}
            {state === "wrong" && <span className="text-[13px] font-bold text-clay">Not yet — check the working.</span>}
          </div>

          {revealed && (
            <div className="animate-rise mt-3 rounded-lg border border-line-soft bg-[#fbf8f0] p-3">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-mono text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-gold">Answer</span>
                <span className="font-mono text-[14.5px] font-bold text-forest-deep">{drill.answer}</span>
              </div>
              <ol className="mt-2 space-y-1.5">
                {drill.steps.map((s, i) => (
                  <li key={i} className="flex gap-2 text-[14px] leading-relaxed text-ink-soft">
                    <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              {drill.trap && (
                <p className="mt-2 flex gap-1.5 rounded-md border border-[#ecd4c6] bg-[#fbf1eb] px-2.5 py-1.5 text-[13px] leading-relaxed text-clay">
                  <Icon name="alert" size={10} className="mt-0.5 shrink-0" />
                  <span>{drill.trap}</span>
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function MathLab() {
  const { solvedQuestions, toggleQuestion } = useProgress();
  const [topic, setTopic] = useState<"All" | (typeof drillTopics)[number]>("All");
  const [query, setQuery] = useState("");
  const [onlyUnsolved, setOnlyUnsolved] = useState(false);
  const [toolkitOpen, setToolkitOpen] = useState(true);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return drills.filter((d) => {
      if (topic !== "All" && d.topic !== topic) return false;
      if (onlyUnsolved && solvedQuestions.includes(d.id)) return false;
      if (q && !`${d.title} ${d.question} ${d.steps.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [topic, query, onlyUnsolved, solvedQuestions]);

  const mathsDrills = drills.filter((d) => d.topic !== "Structures" && d.topic !== "Graphs");
  const solved = drills.filter((d) => solvedQuestions.includes(d.id));
  const solvedMaths = mathsDrills.filter((d) => solvedQuestions.includes(d.id));

  const grouped = useMemo(() => {
    const order = drillTopics.filter((t) => filtered.some((d) => d.topic === t));
    return order.map((t) => ({ topic: t, items: filtered.filter((d) => d.topic === t) }));
  }, [filtered]);

  function markSolved(id: string) {
    if (!solvedQuestions.includes(id)) toggleQuestion(id);
  }

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Maths drill lab · calculation practice"
        title="The maths part deserves its own training ground."
        description="Probability, matrices, vectors and functions make up a large share of the paper, but they are easy to revise passively. Here you type an answer, get it checked instantly, and see the full working. Every numerical answer on these cards was recomputed independently before publishing."
        action={
          <Link to="/formulas" className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-[13.5px] font-bold text-ink hover:border-forest/30">
            <Icon name="sigma" size={13} /> Formula sheet
          </Link>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          [String(mathsDrills.length), "maths drills", "Probability, matrices, vectors, functions"],
          [String(solvedMaths.length), "maths drills correct", "Saved on this device as you check"],
          [String(drills.length - mathsDrills.length), "support drills", "Trees, heaps and graph calculations"],
          ["100%", "answers recomputed", "Fractions, determinants, dot/cross, inverses"],
        ].map(([n, l, d]) => (
          <div key={l} className="rounded-xl border border-line bg-surface px-4 py-3">
            <p className="display text-2xl font-semibold text-forest">{n}</p>
            <p className="text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-muted">{l}</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </div>

      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[12px] text-muted">{solved.length}/{drills.length} drills completed</span>
        <div className="max-w-[240px] flex-1"><Meter value={(solved.length / drills.length) * 100} tone="gold" /></div>
        <button type="button" onClick={() => setToolkitOpen((v) => !v)} className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-[12.5px] font-bold text-ink hover:border-forest/30">
          <Icon name="layers" size={11} /> {toolkitOpen ? "Hide" : "Show"} maths toolkit
          <Icon name="down" size={10} className={cn("transition-transform", toolkitOpen && "rotate-180")} />
        </button>
      </div>

      {toolkitOpen && (
        <section className="mb-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {mathsToolkit.map((group) => (
            <div key={group.title} className="rounded-xl border border-line bg-surface p-3.5">
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.11em] text-gold">{group.title}</p>
              <div className="mt-2 space-y-2">
                {group.formulas.map(([name, formula, note]) => (
                  <div key={name}>
                    <p className="text-[12.5px] font-bold text-ink">{name}</p>
                    <code className="mt-0.5 block rounded border border-line bg-paper px-1.5 py-0.5 font-mono text-[11.5px] text-forest-deep">{formula}</code>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">{note}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      <div className="mb-4 rounded-xl border border-line bg-surface p-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-lg border border-line bg-paper/50 px-3 py-2">
            <Icon name="search" size={13} className="text-muted" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a drill…" className="w-full bg-transparent text-[14px] outline-none placeholder:text-muted" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="text-muted hover:text-ink"><Icon name="close" size={11} /></button>}
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-[13px] font-bold text-ink-soft">
            <input type="checkbox" checked={onlyUnsolved} onChange={(e) => setOnlyUnsolved(e.target.checked)} className="h-3.5 w-3.5 accent-[#1f4438]" />
            Unsolved only
          </label>
          <span className="font-mono text-[12px] text-muted">{filtered.length} drills</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {(["All", ...drillTopics] as const).map((t) => {
            const count = t === "All" ? drills.length : drills.filter((d) => d.topic === t).length;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12.5px] font-bold transition-all",
                  topic === t ? "border-forest bg-forest text-[#f7f3e8]" : "border-line bg-surface text-muted hover:text-ink"
                )}
              >
                {t === "Structures" ? "Trees & heaps" : t}
                <span className={cn("font-mono text-[11.5px]", topic === t ? "text-[#cfbd94]" : "text-muted")}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        {grouped.map((group) => (
          <section key={group.topic}>
            <div className="mb-2 flex items-center gap-2">
              <span className={cn("h-2 w-2 rounded-full", group.topic === "Probability" ? "bg-clay" : group.topic === "Matrices" ? "bg-forest" : group.topic === "Vectors" ? "bg-gold" : group.topic === "Functions" ? "bg-[#7f9b74]" : "bg-[#9aa9b0]")} />
              <h2 className="display text-[1.15rem] font-semibold text-ink">{group.topic === "Structures" ? "Trees & heaps" : group.topic}</h2>
              <span className="font-mono text-[11.5px] text-muted">{group.items.length}</span>
              <span className="ml-auto hidden text-[12px] text-muted sm:block">Type a fraction or number, then press Check</span>
            </div>
            <div className="space-y-2.5">
              {group.items.map((drill) => (
                <DrillCard
                  key={drill.id}
                  drill={drill}
                  index={drills.findIndex((d) => d.id === drill.id)}
                  solved={solvedQuestions.includes(drill.id)}
                  onSolved={() => markSolved(drill.id)}
                />
              ))}
            </div>
          </section>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="card p-10 text-center">
          <p className="display text-xl font-semibold text-ink">All caught up on this filter.</p>
          <p className="mt-1 text-[14.5px] text-muted">Turn off “Unsolved only” or clear the search to see the full set.</p>
        </div>
      )}

      <section className="mt-7 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#cfdcc3] bg-[#f2f6ec] p-4">
          <p className="flex items-center gap-1.5 text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-forest"><Icon name="cap" size={12} /> How to use this lab</p>
          <ol className="mt-2 space-y-1.5">
            {[
              "Attempt with rough paper first; type only the final answer.",
              "If wrong, read the working instead of guessing again immediately.",
              "Mark the card correct only after you can reproduce the method tomorrow.",
              "Return to the paper’s Q3, Q4, Q6 and Q7 after finishing matrices, vectors and probability.",
            ].map((t, i) => (
              <li key={t} className="flex gap-2 text-[13px] leading-relaxed text-ink-soft">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white font-mono text-[11px] font-bold text-forest">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl border border-[#e3d3ab] bg-[#fbf5e7] p-4">
          <p className="flex items-center gap-1.5 text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#7a5c20]"><Icon name="file" size={12} /> Where maths appears in the paper</p>
          <div className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-[#6d521e]">
            <p><span className="font-extrabold">Q3(a)</span> dot-product proof (10 marks) · <span className="font-extrabold">Q3(b)</span> matrix multiplication (15).</p>
            <p><span className="font-extrabold">Q4(a)</span> conditional card probability (10) · <span className="font-extrabold">Q6(b)</span> 3×3 inverse (15).</p>
            <p><span className="font-extrabold">Q7(a)</span> random variable (10) · <span className="font-extrabold">Q7(b)</span> combined probability (15).</p>
            <p className="font-bold">Across the paper, 75 marks are pure maths. You can avoid some questions — but you cannot avoid the methods.</p>
          </div>
          <Link to="/paper" className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg bg-[#7a5c20] px-3 py-1.5 text-[12.5px] font-bold text-[#fbf3df]">
            Open the solved maths questions <Icon name="arrow" size={10} />
          </Link>
        </div>
      </section>
    </div>
  );
}
