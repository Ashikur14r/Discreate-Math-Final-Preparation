import { useMemo, useState } from "react";
import { plan, crashPlan } from "../data/reference";
import { useProgress } from "../lib/progress";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, Meter, PageIntro } from "../components/ui";
import { Link } from "../lib/router";

export default function PlanPage() {
  const { plannedDays, toggleDay } = useProgress();
  const [mode, setMode] = useState<"full" | "crash">("full");
  const days = mode === "full" ? plan : crashPlan;
  const done = useMemo(() => days.filter((d) => plannedDays.includes(d.id)).length, [days, plannedDays]);

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Study plan · choose your runway"
        title="Ten days to understand it. Three days to secure it."
        description="Each day has a narrow job, not a vague topic list. Tick a day only when you can write its outcome from a blank page. The plan is stored on this device, so you can stop and return."
        action={
          <Link to="/suggestion" className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-[11px] font-bold text-ink hover:border-forest/30">
            <Icon name="target" size={13} /> See priorities
          </Link>
        }
      />

      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex rounded-xl bg-paper p-1">
          {[
            ["full", "10-day full build"],
            ["crash", "3-day emergency"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id as "full" | "crash")}
              className={cn(
                "rounded-lg px-4 py-2 text-[11.5px] font-bold transition-all",
                mode === id ? "bg-forest text-[#f7f3e8] shadow-sm" : "text-muted hover:text-ink"
              )}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-1 items-center gap-3 sm:max-w-[320px]">
          <span className="whitespace-nowrap font-mono text-[10.5px] text-muted">
            {done}/{days.length} days
          </span>
          <Meter value={(done / days.length) * 100} tone="gold" />
          <span className="font-mono text-[10.5px] font-bold text-forest">{Math.round((done / days.length) * 100)}%</span>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-3">
          {days.map((day, i) => {
            const checked = plannedDays.includes(day.id);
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
                    aria-label={`Mark ${day.day} complete`}
                    onClick={() => toggleDay(day.id)}
                    className={cn(
                      "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-[11px] font-extrabold transition-all",
                      checked ? "border-forest bg-forest text-[#f4f0e4]" : "border-line bg-paper text-muted hover:border-forest/40"
                    )}
                  >
                    {checked ? <Icon name="checklist" size={14} /> : String(i + 1).padStart(2, "0")}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-gold">{day.day}</span>
                      <Badge tone={day.kind === "study" ? "sage" : day.kind === "practice" ? "clay" : "gold"} className="px-2 py-0.5 text-[8.5px]">
                        {day.kind}
                      </Badge>
                      <span className="ml-auto inline-flex items-center gap-1 font-mono text-[9.5px] text-muted">
                        <Icon name="clock" size={10} /> {day.hours}
                      </span>
                    </div>
                    <h3 className={cn("mt-1 text-[14.5px] font-extrabold text-ink", checked && "line-through decoration-forest/30")}>{day.label}</h3>
                    <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                      {day.focus.map((f) => (
                        <li key={f} className="flex gap-1.5 text-[11px] leading-relaxed text-ink-soft">
                          <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-gold" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2.5 flex gap-1.5 rounded-md bg-[#f7f3e9] px-2.5 py-1.5 text-[10.5px] leading-relaxed text-muted">
                      <Icon name="target" size={10} className="mt-[1px] shrink-0 text-forest" />
                      <span>
                        <span className="font-bold text-ink">Outcome: </span>
                        {day.outcome}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-2xl bg-forest p-5 text-[#f4f0e4]">
            <div className="dot-grid absolute inset-0 opacity-30" />
            <div className="relative">
              <p className="eyebrow mb-2 text-[#e5cf98]">Daily rhythm</p>
              <h3 className="display text-xl font-semibold">Same three blocks, every day</h3>
              <div className="mt-4 space-y-3">
                {[
                  ["35 min", "Read the concept", "Definition, one worked example, one diagram."],
                  ["35 min", "Close the notes and solve", "Anything you cannot start, mark it, don’t stare."],
                  ["15 min", "Recall out loud", "Explain the method to an empty room without looking."],
                ].map(([time, title, text]) => (
                  <div key={title} className="flex gap-3">
                    <span className="mt-0.5 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#e5cf98]">{time}</span>
                    <div>
                      <p className="text-[11.5px] font-bold">{title}</p>
                      <p className="text-[10.5px] leading-relaxed text-[#c4d0bf]">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-5">
            <p className="eyebrow mb-3 text-clay">If only one day is left</p>
            <ol className="space-y-2.5">
              {[
                "Memorise the traversals and draw both Q1 trees.",
                "Write the BST insertion + M deletion from memory.",
                "Read the solved Kruskal table and DFS trace.",
                "Recite the probability sample spaces and the AB/inverse working.",
                "Skim all definitions and the 8 difference tables.",
              ].map((t, i) => (
                <li key={t} className="flex gap-2.5 text-[11.5px] leading-relaxed text-ink-soft">
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-clay-soft font-mono text-[8px] font-bold text-clay">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-xl border border-[#e3d3ab] bg-gold-soft/50 p-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#7a5c20]">Non-negotiable</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-[#6d521e]">
              Sleep before the exam. A tired brain loses more marks in traversal and matrix-sign mistakes than a missed definition ever costs.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (done === days.length) days.forEach((d) => toggleDay(d.id));
            }}
            className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-[10.5px] font-bold text-muted hover:text-ink disabled:opacity-50"
            disabled={done !== days.length}
          >
            {done === days.length ? "Reset this plan" : "Complete every day to unlock reset"}
          </button>
        </div>
      </div>
    </div>
  );
}
