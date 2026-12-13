import { useEffect, useMemo, useState } from "react";
import { lastHourPlan, plan, survivalRoute } from "../data/reference";
import { useProgress } from "../lib/progress";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, Meter, PageIntro } from "../components/ui";
import { Link } from "../lib/router";

type Mode = "two-day" | "final-hour";

const totalSprintSeconds = lastHourPlan.reduce((sum, block) => sum + block.minutes * 60, 0);

function formatClock(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function PlanPage() {
  const { plannedDays, toggleDay } = useProgress();
  const [mode, setMode] = useState<Mode>("two-day");
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  const days = plan;
  const dayOne = days.slice(0, 4);
  const dayTwo = days.slice(4);
  const doneBlocks = useMemo(() => days.filter((d) => plannedDays.includes(d.id)).length, [days, plannedDays]);
  const doneSprints = useMemo(() => lastHourPlan.filter((s) => plannedDays.includes(s.id)).length, [plannedDays]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => Math.min(totalSprintSeconds, prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (elapsed >= totalSprintSeconds && running) setRunning(false);
  }, [elapsed, running]);

  const starts = useMemo(() => {
    let acc = 0;
    return lastHourPlan.map((block) => {
      const start = acc;
      acc += block.minutes * 60;
      return start;
    });
  }, []);

  const activeIndex = elapsed >= totalSprintSeconds
    ? -1
    : Math.max(0, starts.filter((start) => start <= elapsed).length - 1);
  const activeBlock = activeIndex >= 0 ? lastHourPlan[activeIndex] : null;
  const blockRemaining = activeIndex >= 0 ? Math.max(0, starts[activeIndex] + lastHourPlan[activeIndex].minutes * 60 - elapsed) : 0;
  const remaining = Math.max(0, totalSprintSeconds - elapsed);
  const percent = Math.round((elapsed / totalSprintSeconds) * 100);

  function resetTimer() {
    setRunning(false);
    setElapsed(0);
  }

  function jumpTo(index: number) {
    setElapsed(starts[index]);
    setRunning(false);
  }

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Study plan · two days left"
        title="A 48-hour route built for the time you actually have."
        description="Forget the ten-day build. This is a triage plan: secure the compulsory questions first, then the methods that repeat, then the maths. The last-hour tab is a 60-minute script with a timer — use it on exam morning, not instead of these two days."
        action={
          <Link to="/suggestion" className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-[13.5px] font-bold text-ink hover:border-forest/30">
            <Icon name="target" size={13} /> See priorities
          </Link>
        }
      />

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {[
          ["2 days", "8 study blocks", "≈ 17 hours total, including one closed-book paper"],
          ["60 min", "final-hour script", "7 timed blocks with a live timer"],
          ["100+", "safe target", "Q1 + Q5 + two strong choices, fully finished"],
        ].map(([n, l, d]) => (
          <div key={l} className="rounded-xl border border-line bg-surface px-4 py-3">
            <p className="display text-2xl font-semibold text-forest">{n}</p>
            <p className="text-[11.5px] font-extrabold uppercase tracking-[0.08em] text-muted">{l}</p>
            <p className="mt-1 text-[12px] leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </div>

      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap rounded-xl bg-paper p-1">
          {(
            [
              ["two-day", "48-hour plan"],
              ["final-hour", "Final hour · 60 min"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-bold transition-all",
                mode === id ? "bg-forest text-[#f7f3e8] shadow-sm" : "text-muted hover:text-ink"
              )}
            >
              {label}
              {id === "final-hour" && (
                <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[10.5px]", mode === id ? "bg-white/15 text-[#f3e9cf]" : "bg-gold-soft text-[#7a5c20]")}>
                  60
                </span>
              )}
            </button>
          ))}
        </div>
        <div className="flex flex-1 items-center gap-3 sm:max-w-[320px]">
          <span className="whitespace-nowrap font-mono text-[12px] text-muted">
            {mode === "two-day" ? `${doneBlocks}/${days.length} blocks` : `${doneSprints}/${lastHourPlan.length} blocks`}
          </span>
          <Meter value={mode === "two-day" ? (doneBlocks / days.length) * 100 : (doneSprints / lastHourPlan.length) * 100} tone="gold" />
          <span className="font-mono text-[12px] font-bold text-forest">
            {mode === "two-day" ? Math.round((doneBlocks / days.length) * 100) : Math.round((doneSprints / lastHourPlan.length) * 100)}%
          </span>
        </div>
      </div>

      {mode === "two-day" ? (
        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            {[
              { label: "Day 1", sub: "Structures + graphs + algorithms", items: dayOne },
              { label: "Day 2", sub: "Maths + functions + closed-book paper", items: dayTwo },
            ].map((group) => (
              <section key={group.label}>
                <div className="mb-2 flex flex-wrap items-baseline gap-2">
                  <h2 className="display text-[1.35rem] font-semibold text-ink">{group.label}</h2>
                  <span className="text-[12px] font-semibold text-muted">{group.sub}</span>
                  <Badge tone="sage" className="ml-auto">{group.items.reduce((h, d) => h + Number.parseFloat(d.hours), 0)} h</Badge>
                </div>
                <div className="space-y-2.5">
                  {group.items.map((day) => {
                    const checked = plannedDays.includes(day.id);
                    const index = days.findIndex((d) => d.id === day.id);
                    return (
                      <div
                        key={day.id}
                        className={cn(
                          "group relative overflow-hidden rounded-xl border bg-surface p-4 transition-all sm:p-5",
                          checked ? "border-[#bccfb1] bg-[#fbfdf7]" : "border-line hover:border-forest/25 hover:shadow-card"
                        )}
                      >
                        <div className="flex items-start gap-3.5">
                          <button
                            type="button"
                            aria-label={`Mark ${day.day} ${day.label} complete`}
                            onClick={() => toggleDay(day.id)}
                            className={cn(
                              "mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border text-[13px] font-extrabold transition-all",
                              checked ? "border-forest bg-forest text-[#f4f0e4]" : "border-line bg-paper text-muted hover:border-forest/40"
                            )}
                          >
                            {checked ? <Icon name="checklist" size={15} /> : String(index + 1).padStart(2, "0")}
                          </button>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-gold">{day.day}</span>
                              <Badge tone={day.kind === "study" ? "sage" : day.kind === "practice" ? "clay" : "gold"} className="px-2 py-0.5">
                                {day.kind}
                              </Badge>
                              <span className="ml-auto inline-flex items-center gap-1 font-mono text-[12px] text-muted">
                                <Icon name="clock" size={11} /> {day.hours}
                              </span>
                            </div>
                            <h3 className={cn("mt-1 text-[16px] font-extrabold text-ink", checked && "line-through decoration-forest/30")}>{day.label}</h3>
                            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                              {day.focus.map((f) => (
                                <li key={f} className="flex gap-1.5 text-[13.5px] leading-relaxed text-ink-soft">
                                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold" />
                                  {f}
                                </li>
                              ))}
                            </ul>
                            <p className="mt-2.5 flex gap-1.5 rounded-md bg-[#f7f3e9] px-2.5 py-2 text-[12.5px] leading-relaxed text-muted">
                              <Icon name="target" size={11} className="mt-[2px] shrink-0 text-forest" />
                              <span>
                                <span className="font-bold text-ink">Done when: </span>
                                {day.outcome}
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl surface-dark p-5 text-[#f4f0e4]">
              <div className="dot-grid absolute inset-0 opacity-30" />
              <div className="relative">
                <p className="eyebrow mb-2 text-[#e5cf98]">If you fall behind</p>
                <h3 className="display text-xl font-semibold text-white">The 100-mark survival route</h3>
                <div className="mt-4 space-y-3">
                  {survivalRoute.minimum.map(([q, marks, why]) => (
                    <div key={q} className="flex gap-3">
                      <span className="mt-0.5 h-fit rounded bg-white/10 px-2 py-1 font-mono text-[11px] font-bold text-[#f3e9cf]">{marks}</span>
                      <div>
                        <p className="text-[13.5px] font-bold text-white">{q}</p>
                        <p className="text-[12px] leading-relaxed text-[#d7e2d2]">{why}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link to="/paper" className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#f4e8ca] px-3 py-2 text-[12px] font-extrabold text-forest-deep">
                  Open the solved paper <Icon name="arrow" size={11} />
                </Link>
              </div>
            </div>

            <div className="card p-5">
              <p className="eyebrow mb-3 text-clay">Deliberately cut</p>
              <ul className="space-y-2">
                {survivalRoute.cut.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-soft">
                    <Icon name="close" size={13} className="mt-1 shrink-0 text-clay" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 rounded-md border border-[#ecd4c6] bg-[#fbf1eb] px-2.5 py-2 text-[12px] leading-relaxed text-clay">
                Cutting topics is not laziness at this stage — it is how you protect the marks you can actually collect.
              </p>
            </div>

            <div className="rounded-xl border border-[#e3d3ab] bg-gold-soft/50 p-4">
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.09em] text-[#7a5c20]">Scoreboard by effort</p>
              <div className="mt-2 space-y-2">
                {survivalRoute.scoreboard.map(([band, marks, how]) => (
                  <div key={band} className="flex items-start gap-2.5">
                    <span className="mt-0.5 w-[54px] shrink-0 rounded bg-white/70 px-1.5 py-0.5 text-center font-mono text-[11px] font-bold text-[#6d521e]">{marks}</span>
                    <p className="text-[12px] leading-relaxed text-[#6d521e]">
                      <span className="font-extrabold">{band}: </span>
                      {how}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <p className="eyebrow mb-2 text-forest">Non-negotiable</p>
              <p className="text-[13px] leading-relaxed text-ink-soft">
                Sleep before both mornings. Two exhausted days produce more traversal and matrix-sign errors than a skipped definition.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl surface-dark p-5 text-[#f4f0e4] shadow-lift sm:p-6">
              <div className="dot-grid absolute inset-0 opacity-25" />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow text-[#e5cf98]">Final-hour script · live</p>
                    <p className="mt-1 text-[12.5px] text-[#d7e2d2]">Do not restart the syllabus. Run the script.</p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[11.5px] font-bold text-[#f3e9cf]">
                    {doneSprints}/{lastHourPlan.length} blocks
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#b7c8b4]">Elapsed / 60:00</p>
                    <p className="mt-1 font-mono text-[2.6rem] font-bold leading-none tabular-nums text-[#f3e9cf]">{formatClock(elapsed)}</p>
                    <p className="mt-2 text-[12px] font-semibold text-[#d7e2d2]">
                      {elapsed === 0 ? "Press start when you are ready." : elapsed >= totalSprintSeconds ? "Hour complete. Close the notes and go in." : `${formatClock(remaining)} remaining`}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setRunning((r) => !r)}
                      disabled={elapsed >= totalSprintSeconds}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-[13px] font-extrabold transition-all",
                        elapsed >= totalSprintSeconds
                          ? "cursor-not-allowed bg-white/15 text-[#cdd9c8]"
                          : running
                            ? "bg-white/15 text-white hover:bg-white/20"
                            : "bg-[#f4e8ca] text-forest-deep hover:bg-[#f8eed7]"
                      )}
                    >
                      <Icon name={running ? "pause" : "play"} size={13} />
                      {elapsed >= totalSprintSeconds ? "Finished" : running ? "Pause" : elapsed === 0 ? "Start the hour" : "Resume"}
                    </button>
                    <button
                      type="button"
                      onClick={resetTimer}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2.5 text-[12.5px] font-bold text-[#f4f0e4] hover:bg-white/10"
                    >
                      <Icon name="refresh" size={13} /> Reset
                    </button>
                  </div>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15">
                  <div className="h-full rounded-full bg-[#e9c97f] transition-all duration-500" style={{ width: `${percent}%` }} />
                </div>

                {activeBlock ? (
                  <div className="mt-4 rounded-xl border border-white/15 bg-white/[0.08] p-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="gold" className="border-[#e5cf98]/30 bg-[#e5cf98]/15 text-[#f3e9cf]">
                        Now · block {activeIndex + 1}
                      </Badge>
                      <span className="ml-auto font-mono text-[11.5px] text-[#f3e9cf]">{formatClock(blockRemaining)} left</span>
                    </div>
                    <p className="mt-1.5 text-[15px] font-extrabold text-white">{activeBlock.title}</p>
                    <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#d7e2d2]">{activeBlock.goal}</p>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-[#e5cf98]/30 bg-[#e5cf98]/10 p-3.5">
                    <p className="text-[14px] font-extrabold text-[#f3e9cf]">Hour complete — stop revising.</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-[#d7e2d2]">Close the laptop, breathe, and walk into the exam with the plan you already practised.</p>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-2.5">
              {lastHourPlan.map((block, index) => {
                const checked = plannedDays.includes(block.id);
                const isActive = index === activeIndex;
                const previousEnd = index === 0 ? 0 : starts[index - 1] + lastHourPlan[index - 1].minutes * 60;
                const isPast = elapsed >= previousEnd + block.minutes * 60;
                return (
                  <div
                    key={block.id}
                    className={cn(
                      "rounded-xl border bg-surface p-3.5 transition-all sm:p-4",
                      isActive ? "border-[#c9a45a] shadow-card ring-1 ring-[#c9a45a]/20" : checked || isPast ? "border-[#bccfb1] bg-[#fbfdf7]" : "border-line hover:border-forest/25"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggleDay(block.id)}
                        aria-label={`Mark ${block.title} done`}
                        className={cn(
                          "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border font-mono text-[11.5px] font-bold transition-colors",
                          checked ? "border-forest bg-forest text-[#f4f0e4]" : "border-line bg-paper text-forest hover:border-forest/40"
                        )}
                      >
                        {checked ? <Icon name="checklist" size={14} /> : String(index + 1).padStart(2, "0")}
                      </button>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[11.5px] font-bold text-muted">{formatClock(starts[index])}–{formatClock(starts[index] + block.minutes * 60)}</span>
                          <span className="rounded-full bg-paper px-1.5 py-0.5 font-mono text-[10.5px] font-bold text-muted">{block.minutes} min</span>
                          {isActive && <span className="rounded-full bg-[#f4e8ca] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.06em] text-[#7a5c20]">current</span>}
                          <button type="button" onClick={() => jumpTo(index)} className="ml-auto text-[11px] font-bold text-forest underline underline-offset-4 hover:text-forest-deep">
                            Go to
                          </button>
                        </div>
                        <h3 className="mt-1 text-[15px] font-extrabold leading-snug text-ink">{block.title}</h3>
                        <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{block.goal}</p>
                        <ul className="mt-2 space-y-1">
                          {block.actions.map((a) => (
                            <li key={a} className="flex gap-1.5 text-[13px] leading-relaxed text-ink-soft">
                              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold" />
                              {a}
                            </li>
                          ))}
                        </ul>
                        <Link to={block.to} className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-bold text-forest hover:underline">
                          {block.linkLabel} <Icon name="arrow" size={10} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            <div className="card p-5">
              <p className="eyebrow text-clay">Last-hour rules</p>
              <h2 className="display mt-1 text-xl font-semibold text-ink">What to do — and absolutely not do</h2>
              <ul className="mt-3 space-y-2">
                {[
                  "Do not learn a new topic. It crowds out methods you already own.",
                  "Do not attempt a full paper now. Read final answers and redo one line.",
                  "Write the three convention lines (root level, DFS order, card reading).",
                  "Prepare the six-question plan before you enter the hall.",
                  "Stop at zero. More last-minute reading raises anxiety, not marks.",
                ].map((rule) => (
                  <li key={rule} className="flex gap-2 text-[13px] leading-relaxed text-ink-soft">
                    <Icon name="checklist" size={13} className="mt-0.5 shrink-0 text-forest" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[#e3d3ab] bg-gold-soft/60 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow text-[#7a5c20]">Sixty-second sanity check</p>
                  <h2 className="display mt-1 text-xl font-semibold leading-tight text-ink">Can you recall these six lines?</h2>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#7a5c20] text-[#fbf3df]"><Icon name="sigma" size={16} /></span>
              </div>
              <div className="mt-3 space-y-2">
                {[
                  ["Complete tree", "h = ⌊log₂ n⌋; levels = h + 1"],
                  ["Kruskal", "sort → keep safe cheapest → stop at n−1"],
                  ["Two dice", "|S| = 36; P(sum < 7) = 5/12"],
                  ["Conditional", "P(A|B) = P(A∩B)/P(B)"],
                  ["Matrix inverse", "A⁻¹ = adj(A)/det(A), det ≠ 0"],
                  ["Dot product", "A·A = |A|²; 7² + (−2)² + 3² = 62"],
                ].map(([name, line]) => (
                  <div key={name} className="flex flex-col gap-0.5 rounded-md bg-white/60 px-2.5 py-1.5 sm:flex-row sm:items-baseline sm:gap-2">
                    <span className="w-[104px] shrink-0 text-[11px] font-extrabold uppercase tracking-[0.05em] text-[#6d521e]">{name}</span>
                    <code className="font-mono text-[11.5px] leading-snug text-[#3f3218]">{line}</code>
                  </div>
                ))}
              </div>
              <Link to="/formulas" className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#7a5c20] px-3 py-2 text-[12px] font-bold text-[#fbf3df]">
                Full formula sheet <Icon name="arrow" size={11} />
              </Link>
            </div>

            <div className="card p-5">
              <p className="eyebrow mb-2 text-forest">Exam-hall first 10 minutes</p>
              <ol className="space-y-2">
                {[
                  "Write your name, ID, course code, and the six chosen question numbers.",
                  "Start with Q1: definition + drawing + traversals, in that order.",
                  "If a tree diagram looks wrong, label the levels before counting anything.",
                  "Leave 8–10 minutes at the end; check dimensions, denominators and traversal counts.",
                ].map((step, i) => (
                  <li key={step} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-soft">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-paper-deep font-mono text-[10.5px] font-bold text-forest">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
