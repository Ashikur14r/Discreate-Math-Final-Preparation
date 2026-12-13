import { Link } from "../lib/router";
import { topics } from "../data/topics";
import { bankQuestions } from "../data/questions";
import { definitions, differences, professorAudit } from "../data/reference";
import { paperSolutions, predictedQuestions } from "../data/paper";
import { quizQuestions } from "../data/quiz";
import { drills } from "../data/drills";
import { useProgress } from "../lib/progress";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, Meter, ProgressRing } from "../components/ui";

const examMap = [
  { q: "1", part: "A", title: "Complete tree + traversals", marks: 25, compulsory: true, to: "/paper" },
  { q: "2", part: "A", title: "Tree analysis + BST", marks: 25, compulsory: false, to: "/topics/bst" },
  { q: "3", part: "A", title: "Vector proof + matrix", marks: 25, compulsory: false, to: "/topics/vectors" },
  { q: "4", part: "A", title: "Probability + max heap", marks: 25, compulsory: false, to: "/topics/probability" },
  { q: "5", part: "B", title: "K₃,₅ + sample spaces", marks: 25, compulsory: true, to: "/topics/graphs" },
  { q: "6", part: "B", title: "Min heap + matrix inverse", marks: 25, compulsory: false, to: "/topics/matrices" },
  { q: "7", part: "B", title: "Dice variable + coins/die", marks: 25, compulsory: false, to: "/topics/probability" },
  { q: "8", part: "B", title: "Kruskal + DFS", marks: 25, compulsory: false, to: "/topics/algorithms" },
];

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

export default function Dashboard() {
  const { masteredTopics, topicProgress, solvedQuestions } = useProgress();
  const nextTopic = topics.find((t) => !masteredTopics.includes(t.id)) ?? topics[0];
  const mustDo = topics.filter((t) => t.priority === "Must-do");
  const bankSolved = solvedQuestions.filter((id) => bankQuestions.some((q) => q.id === id));
  const drillSolved = drills.filter((d) => solvedQuestions.includes(d.id));

  return (
    <div className="space-y-6 animate-rise">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl surface-dark text-[#f6f2e8] shadow-lift">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#e5cf98]/15" />
        <div className="absolute -right-4 -top-10 h-48 w-48 rounded-full border border-[#e5cf98]/15" />
        <div className="relative grid gap-7 p-6 sm:p-8 lg:grid-cols-[1.55fr_0.9fr] lg:p-10">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="gold" className="border-[#e5cf98]/30 bg-[#e5cf98]/15 text-[#f0dfb2]" dot>
                CSE 2117 · Discrete Maths
              </Badge>
              <span className="text-[12.5px] font-semibold text-[#c6d3c0]">150 marks · 2 h 30 min</span>
            </div>
            <h1 className="display mt-4 max-w-2xl text-[2.6rem] font-semibold leading-[1.02] sm:text-[3.45rem]">
              Discrete Mathematics,
              <br />
              <span className="italic text-[#f0dda9]">without the panic.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-[#dde6d7]">
              A complete preparation studio built from your previous-year paper and handwritten suggestion. Concepts from scratch, every likely question with a model answer, and a solved previous paper that has been rechecked line by line.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Link to="/suggestion" className="inline-flex items-center gap-2 rounded-lg bg-[#f4e8ca] px-4 py-2.5 text-[14.5px] font-extrabold text-forest-deep transition-transform hover:-translate-y-0.5">
                <Icon name="target" size={14} /> Open the suggestion
              </Link>
              <Link to="/paper" className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-[14.5px] font-bold text-[#f6f2e8] transition-colors hover:bg-white/10">
                <Icon name="file" size={14} /> Solve the previous paper
              </Link>
              <Link to="/quiz" className="inline-flex items-center gap-1.5 px-2 py-2.5 text-[14px] font-bold text-[#dde6d7] underline decoration-[#e5cf98]/40 underline-offset-4 hover:text-white">
                Take a 16-question check
              </Link>
            </div>
            <div className="mt-7 grid max-w-md grid-cols-3 gap-2 border-t border-white/15 pt-4">
              {[
                ["150", "marks"],
                ["2 h 30", "duration"],
                ["3 + 3", "questions"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="display text-xl font-semibold text-[#f4e8ca]">{n}</p>
                  <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#c1cfbb]">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#e5cf98]">Your readiness</p>
                  <p className="display mt-1 text-2xl font-semibold">{topicProgress}%</p>
                </div>
                <ProgressRing value={topicProgress} size={72} stroke={5} />
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[#cdd9c8]">
                {masteredTopics.length === 0
                  ? "No topic marked yet. Start with trees — it is 50 marks of the paper."
                  : `${masteredTopics.length} of 9 topics mastered, ${bankSolved.length} bank questions and ${drillSolved.length} maths drills completed.`}
              </p>
            </div>
            <div className="mt-4 space-y-2.5 border-t border-white/15 pt-3">
              {[
                ["Topics mastered", `${masteredTopics.length}/9`, (masteredTopics.length / 9) * 100],
                ["Bank questions", `${bankSolved.length}/${bankQuestions.length}`, (bankSolved.length / bankQuestions.length) * 100],
                ["Maths drills", `${drillSolved.length}/${drills.length}`, (drillSolved.length / drills.length) * 100],
              ].map(([label, value, pct]) => (
                <div key={String(label)}>
                  <div className="flex justify-between text-[11.5px] font-bold">
                    <span className="text-[#cdd9c8]">{label}</span>
                    <span className="font-mono text-[#f4e8ca]">{value}</span>
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full rounded-full bg-[#e5cf98]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <Link to={`/topics/${nextTopic.id}`} className="mt-4 flex items-center gap-2 rounded-lg bg-[#f4e8ca]/10 px-3 py-2.5 transition-colors hover:bg-[#f4e8ca]/15">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-[#f4e8ca] text-forest-deep"><Icon name="play" size={11} /></span>
              <span className="flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-[0.1em] text-[#c1cfbb]">Continue with</span>
                <span className="block text-[13px] font-bold">{nextTopic.title}</span>
              </span>
              <Icon name="chevron" size={12} className="text-[#e5cf98]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Two-day urgency strip */}
      <section className="grid gap-3 rounded-2xl border border-[#e3d3ab] bg-gold-soft/50 p-3.5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-4">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#7a5c20] text-[#fbf3df]">
            <Icon name="calendar" size={16} />
          </span>
          <div>
            <p className="text-[13.5px] font-extrabold text-[#5e4717]">Only two days left? Stop planning broadly.</p>
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#82611e]">
              48-hour triage plan, plus a 60-minute final-hour script with a live timer. No new topics in the last hour.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 sm:justify-end">
          <Link to="/plan" className="inline-flex items-center gap-1.5 rounded-lg bg-[#7a5c20] px-3 py-2 text-[12px] font-bold text-[#fbf3df]">
            Open the 2-day plan <Icon name="arrow" size={11} />
          </Link>
          <Link to="/plan" className="inline-flex items-center gap-1.5 rounded-lg border border-[#c9ab6c] bg-surface px-3 py-2 text-[12px] font-bold text-[#6d521e]">
            Final-hour sprint <Icon name="clock" size={11} />
          </Link>
        </div>
      </section>

      {/* Today's move strip */}
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {[
          { to: "/suggestion", icon: "target", label: "Suggestion & priorities", sub: "Start here if time is short", tone: "gold" },
          { to: "/paper", icon: "file", label: "Solved previous paper", sub: "16 subparts · 200 marks", tone: "forest" },
          { to: "/math", icon: "grid", label: "Maths drill lab", sub: "Type answers · checked instantly", tone: "gold" },
          { to: "/questions", icon: "question", label: `${bankQuestions.length} likely questions`, sub: "Answers hidden by default", tone: "clay" },
          { to: "/definitions", icon: "layers", label: `${definitions.length} definitions, ${differences.length} differences`, sub: "Exact wording + examples", tone: "sage" },
        ].map((item) => (
          <Link key={item.label} to={item.to} className="card group flex items-center gap-3 p-3.5 transition-all hover:-translate-y-0.5 hover:border-forest/25">
            <span className={cn("grid h-9 w-9 shrink-0 place-items-center rounded-lg", item.tone === "gold" ? "bg-gold-soft text-[#7a5c20]" : item.tone === "clay" ? "bg-clay-soft text-clay" : item.tone === "sage" ? "bg-sage text-forest" : "bg-forest text-[#f4f0e4]")}>
              <Icon name={item.icon} size={16} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[13.5px] font-extrabold leading-tight text-ink">{item.label}</span>
              <span className="mt-0.5 block truncate text-[12px] text-muted">{item.sub}</span>
            </span>
            <Icon name="arrow" size={13} className="shrink-0 text-line transition-all group-hover:translate-x-0.5 group-hover:text-forest" />
          </Link>
        ))}
      </section>

      {/* Exam map + route */}
      <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
        <section className="card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft px-4 py-3.5 sm:px-5">
            <div>
              <p className="eyebrow text-clay">The paper map</p>
              <h2 className="display mt-1 text-xl font-semibold text-ink">Eight questions. Choose six.</h2>
            </div>
            <Link to="/paper" className="text-[12.5px] font-bold text-forest underline underline-offset-4">Open solutions</Link>
          </div>
          <div className="grid gap-x-4 gap-y-2 p-4 sm:grid-cols-2 sm:p-5">
            {examMap.map((q) => (
              <Link
                key={q.q}
                to={q.to}
                className={cn(
                  "group flex items-center gap-2.5 rounded-lg border px-2.5 py-2 transition-all hover:border-forest/30 hover:bg-sage/20",
                  q.compulsory ? "border-[#d8c69a] bg-gold-soft/50" : "border-line-soft bg-[#fdfaf4]"
                )}
              >
                <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-md font-mono text-[12.5px] font-bold", q.compulsory ? "bg-[#7a5c20] text-[#fbf3df]" : "bg-paper-deep text-forest")}>{q.q}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate text-[13px] font-bold text-ink">{q.title}</span>
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">
                    Part {q.part} · {q.marks} marks {q.compulsory ? "· compulsory" : ""}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-[11px] text-muted">{q.part}{q.q}</span>
              </Link>
            ))}
          </div>
          <p className="border-t border-line-soft bg-[#fbf8f0] px-4 py-2.5 text-[12px] leading-relaxed text-muted sm:px-5">
            <span className="font-bold text-forest">Safe choice: </span>Q1 + Q2 + Q4, then Q5 + Q7 + Q8. That is 150 marks and uses every major pattern. Link each map tile to the topic that prepares it.
          </p>
        </section>

        <section className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl border border-[#e3d3ab] bg-gold-soft/60 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="eyebrow text-[#7a5c20]">Your next 90 minutes</p>
                <h2 className="display mt-1 text-lg font-semibold leading-tight text-ink">Trees first. They appear in the compulsory question.</h2>
              </div>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#7a5c20] text-[#fbf3df]"><Icon name="tree" size={16} /></span>
            </div>
            <div className="mt-3 space-y-2">
              {[
                ["15 min", "Read the complete/full definitions and draw the 10-node tree."],
                ["20 min", "Write all three traversals without looking."],
                ["20 min", "Do the Q2(a) structural counts."],
                ["25 min", "Insert the paper’s BST letters and delete M."],
                ["10 min", "Take the tree checks in Rapid check."],
              ].map(([time, text]) => (
                <div key={text} className="flex gap-2.5">
                  <span className="w-10 shrink-0 pt-0.5 font-mono text-[11.5px] font-bold text-[#7a5c20]">{time}</span>
                  <p className="flex gap-1.5 text-[13px] leading-relaxed text-[#6d521e]"><span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#7a5c20]" />{text}</p>
                </div>
              ))}
            </div>
            <Link to="/topics/trees" className="mt-3.5 inline-flex items-center gap-1.5 rounded-lg bg-[#7a5c20] px-3 py-2 text-[13px] font-bold text-[#fbf3df]">
              Start the tree chapter <Icon name="arrow" size={11} />
            </Link>
          </div>

          <Link to="/math" className="group relative block overflow-hidden rounded-2xl border border-line bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-forest/30 hover:shadow-card">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-forest text-[#f4f0e4]"><Icon name="grid" size={16} /></span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="eyebrow text-gold">New · maths drill lab</p>
                  <span className="rounded-full bg-sage px-1.5 py-0.5 font-mono text-[11px] font-bold text-forest">{drills.length} drills</span>
                </div>
                <p className="mt-1 text-[14.5px] font-extrabold leading-snug text-ink">Type the answer. Get checked. See the full working.</p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted">Probability, matrices, vectors and functions — the calculation-heavy topics, with every result recomputed.</p>
              </div>
              <Icon name="arrow" size={14} className="mt-1 shrink-0 text-line transition-all group-hover:translate-x-0.5 group-hover:text-forest" />
            </div>
          </Link>

          <div className="card p-4">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-gold">Must-do topics</p>
              <span className="font-mono text-[11.5px] text-muted">{mustDo.length} of 9</span>
            </div>
            <div className="mt-2.5 space-y-1.5">
              {mustDo.map((t) => {
                const done = masteredTopics.includes(t.id);
                return (
                  <Link key={t.id} to={`/topics/${t.id}`} className="group flex items-center gap-2.5 rounded-lg px-1 py-1.5 transition-colors hover:bg-paper">
                    <span className={cn("grid h-6 w-6 shrink-0 place-items-center rounded-md", done ? "bg-forest text-[#f4f0e4]" : "bg-sage text-forest")}>
                      <Icon name={done ? "checklist" : icons[t.id] ?? "book"} size={12} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13px] font-bold text-ink">{t.title}</span>
                      <span className="block text-[11.5px] text-muted">{t.expectedMarks} · {t.hours} h</span>
                    </span>
                    <Icon name="chevron" size={11} className="text-line group-hover:text-forest" />
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 border-t border-line-soft pt-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] font-bold text-muted">Return on study time</span>
                <span className="font-mono text-[11.5px] font-bold text-forest">High</span>
              </div>
              <Meter value={78} tone="gold" />
            </div>
          </div>
        </section>
      </div>

      {/* Coverage + audit */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <section className="card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="eyebrow text-clay">Everything is connected</p>
              <h2 className="display mt-1 text-xl font-semibold text-ink">The study kit, at a glance</h2>
            </div>
            <Badge tone="sage">{topics.length} topics</Badge>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {topics.map((t, i) => (
              <Link key={t.id} to={`/topics/${t.id}`} className="group flex items-center gap-2 rounded-lg border border-line-soft bg-[#fdfaf4] px-2.5 py-2 transition-colors hover:border-forest/30">
                <span className="font-mono text-[11px] font-bold text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 truncate text-[12.5px] font-bold text-ink">{t.title}</span>
                {masteredTopics.includes(t.id) && <span className="h-1.5 w-1.5 rounded-full bg-forest" />}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line-soft pt-3">
            {[
              [`${bankQuestions.length}`, "Q&A", "/questions"],
              [`${definitions.length + differences.length}`, "reference", "/definitions"],
              [`${quizQuestions.length}`, "checks", "/quiz"],
            ].map(([n, l, to]) => (
              <Link key={l} to={to} className="rounded-lg bg-paper px-2 py-2 text-center hover:bg-sage/60">
                <p className="display text-lg font-semibold text-forest">{n}</p>
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">{l}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden rounded-2xl border border-[#cdd9df] bg-[#f1f6f6] p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="eyebrow text-[#36555b]">Professor’s audit</p>
              <h2 className="display mt-1 text-xl font-semibold leading-tight text-ink">Rechecked, not just copied.</h2>
              <p className="mt-1.5 max-w-md text-[13.5px] leading-relaxed text-muted">
                Every numerical answer was recomputed. We fixed a matrix multiplication row, corrected an invalid star-graph claim, and flagged every low-contrast figure so you know what depends on your printed copy.
              </p>
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#36555b] text-white"><Icon name="shield" size={17} /></span>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {professorAudit.slice(0, 4).map((a) => (
              <Link key={a.id} to="/suggestion" className="rounded-lg border border-[#d6e1e1] bg-white/75 p-2.5 transition-colors hover:border-[#9eb7bb]">
                <span className={cn("font-mono text-[10.5px] font-bold uppercase tracking-wider", a.severity === "Checked" ? "text-forest" : "text-[#82611e]")}>{a.severity}</span>
                <p className="mt-0.5 text-[12.5px] font-bold leading-snug text-ink">{a.title}</p>
              </Link>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Link to="/suggestion" className="inline-flex items-center gap-1.5 rounded-lg bg-[#36555b] px-3 py-2 text-[13px] font-bold text-white">
              Read the full audit <Icon name="arrow" size={11} />
            </Link>
            <span className="font-mono text-[11.5px] text-muted">{paperSolutions.length} subparts · {predictedQuestions.length} predicted prompts</span>
          </div>
        </section>
      </div>
    </div>
  );
}
