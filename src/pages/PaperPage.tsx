import { useMemo, useState } from "react";
import { answerChoice, paperMeta, paperSolutions, predictedQuestions } from "../data/paper";
import { professorAudit } from "../data/reference";
import { Diagram } from "../components/Diagrams";
import { Icon } from "../components/Icon";
import { Badge, MatrixView, PageIntro } from "../components/ui";
import { cn } from "../utils/cn";
import { Link } from "../lib/router";

export default function PaperPage() {
  const [part, setPart] = useState<"All" | "A" | "B">("All");
  const [openIds, setOpenIds] = useState<string[]>(["q1a", "q1b"]);
  const [showAudit, setShowAudit] = useState(false);

  const grouped = useMemo(() => {
    const qs = [1, 2, 3, 4, 5, 6, 7, 8];
    return qs
      .map((q) => ({
        q,
        part: q <= 4 ? ("A" as const) : ("B" as const),
        items: paperSolutions.filter((s) => s.question === q),
      }))
      .filter((g) => part === "All" || g.part === part);
  }, [part]);

  function toggleAll() {
    const ids = filteredSolutions.map((s) => s.id);
    setOpenIds(openIds.length === ids.length ? [] : ids);
  }

  const filteredSolutions = part === "All" ? paperSolutions : paperSolutions.filter((s) => s.part === part);
  const solvedMarks = paperSolutions.reduce((sum, s) => sum + s.marks, 0);

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Previous paper · full worked solutions"
        title="The previous-year paper, solved and audited."
        description="Every subpart is reproduced, solved step by step and then checked against the source. The answer for each part ends with a professor’s note: what earns marks, what the question should have said, and where the printed figure is ambiguous."
        action={
          <div className="flex gap-2">
            <button type="button" onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-2 text-[13.5px] font-bold text-ink hover:border-forest/30">
              <Icon name="printer" size={13} /> Print solutions
            </button>
            <button type="button" onClick={() => setShowAudit((v) => !v)} className="no-print inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-2 text-[13.5px] font-bold text-[#f7f3e8] hover:bg-forest-deep">
              <Icon name="shield" size={13} /> {showAudit ? "Hide audit" : "Open audit"}
            </button>
          </div>
        }
      />

      <div className="relative mb-6 overflow-hidden rounded-2xl surface-dark p-5 text-[#f4f0e4] shadow-lift sm:p-7">
        <div className="dot-grid absolute inset-0 opacity-25" />
        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#e5cf98]">{paperMeta.university} · CSE</p>
              <h2 className="display mt-2 text-2xl font-semibold leading-tight sm:text-3xl">{paperMeta.course}</h2>
              <p className="mt-1 text-[13.5px] font-semibold text-[#d7e2d2]">{paperMeta.exam} · {paperMeta.academic}</p>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                [paperMeta.date, "date"],
                [paperMeta.duration.replace(" minutes", "m").replace(" hours ", "h "), "duration"],
                [String(paperMeta.totalMarks), "marks"],
              ].map(([n, l]) => (
                <div key={l} className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-2">
                  <p className="font-mono text-[13.5px] font-bold text-[#f4e8ca]">{n}</p>
                  <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#d7e2d2]">{l}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-5 grid gap-4 border-t border-white/15 pt-4 md:grid-cols-[1.6fr_1fr]">
            <div>
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#e5cf98]">Instructions</p>
              <ul className="mt-2 grid gap-1 sm:grid-cols-2">
                {paperMeta.instructions.map((i) => (
                  <li key={i} className="flex gap-1.5 text-[13px] leading-relaxed text-[#e0e8db]">
                    <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#e5cf98]" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/5 px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#e5cf98]">Part A</p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-[#e0e8db]">Q1 compulsory + two of Q2–Q4</p>
              </div>
              <div className="rounded-lg bg-white/5 px-3 py-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#e5cf98]">Part B</p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-[#e0e8db]">Q5 compulsory + two of Q6–Q8</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {[
          [String(paperSolutions.length), "subparts solved", "All 200 marks of the paper worked out"],
          [String(solvedMarks), "marks of worked answers", "Including the compulsory questions"],
          [`${professorAudit.length}`, "audit checks", "Wording, figures and arithmetic independently checked"],
        ].map(([n, l, d]) => (
          <div key={l} className="rounded-xl border border-line bg-surface px-4 py-3">
            <p className="display text-2xl font-semibold text-forest">{n}</p>
            <p className="text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-muted">{l}</p>
            <p className="mt-1 text-[12.5px] text-muted">{d}</p>
          </div>
        ))}
      </div>

      {showAudit && (
        <section className="animate-rise mb-6 overflow-hidden rounded-2xl border border-[#cdd9df] bg-[#f4f8f8]">
          <div className="flex items-center justify-between gap-3 border-b border-[#dbe5e5] px-5 py-4">
            <div>
              <p className="eyebrow text-[#36555b]">Professor’s audit</p>
              <h2 className="display mt-1 text-lg font-semibold text-ink">What we checked, fixed and flagged</h2>
            </div>
            <Badge tone="sage" dot>Rechecked</Badge>
          </div>
          <div className="grid gap-2.5 p-4 md:grid-cols-2">
            {professorAudit.map((a) => (
              <div key={a.id} className="rounded-lg border border-[#dbe5e5] bg-white/70 p-3">
                <div className="flex items-center gap-2">
                  <span className={cn("rounded px-1.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider", a.severity === "Checked" ? "bg-sage text-forest" : a.severity === "Assumption" || a.severity === "Wording" ? "bg-gold-soft text-[#7a5c20]" : "bg-clay-soft text-clay")}>{a.severity}</span>
                  <p className="text-[13px] font-extrabold leading-tight text-ink">{a.title}</p>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{a.detail}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft"><span className="font-bold text-forest">Verdict: </span>{a.verdict}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="sticky top-[68px] z-20 -mx-1 mb-5 border-y border-line bg-paper/95 px-1 py-2.5 backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg border border-line bg-surface p-0.5">
            {(["All", "A", "B"] as const).map((p) => (
              <button key={p} type="button" onClick={() => setPart(p)} className={cn("rounded-md px-3 py-1 text-[13px] font-bold", part === p ? "bg-forest text-[#f7f3e8]" : "text-muted hover:text-ink")}>
                {p === "All" ? "All parts" : `Part ${p}`}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1">
            {grouped.map((g) => (
              <button
                key={g.q}
                type="button"
                onClick={() => {
                  document.getElementById(`paper-q${g.q}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                  const ids = g.items.map((i) => i.id);
                  setOpenIds((prev) => Array.from(new Set([...prev, ...ids])));
                }}
                className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[12px] font-bold text-ink-soft hover:border-forest/30 hover:text-forest"
              >
                Q{g.q}
              </button>
            ))}
          </div>
          <button type="button" onClick={toggleAll} className="ml-auto text-[12.5px] font-bold text-forest underline underline-offset-4">
            {openIds.length === filteredSolutions.length ? "Collapse answers" : "Expand all answers"}
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {grouped.map((group) => (
          <section key={group.q} id={`paper-q${group.q}`} className="scroll-mt-36 overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-soft bg-[#fbf8f0] px-4 py-3.5 sm:px-5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-forest font-mono text-[15px] font-bold text-[#f4f0e4]">{group.q}</span>
                <div>
                  <h2 className="display text-[1.2rem] font-semibold leading-tight text-ink">Question {group.q}</h2>
                  <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-muted">
                    Part {group.part} · 25 marks · {group.q === 1 || group.q === 5 ? "compulsory" : "choose two of three"}
                  </p>
                </div>
              </div>
              <Badge tone={group.part === "A" ? "sage" : "gold"}>{(group.items[0]?.marks ?? 0) + (group.items[1]?.marks ?? 0)} marks</Badge>
            </div>

            <div className="divide-y divide-line-soft">
              {group.items.map((s) => {
                const isOpen = openIds.includes(s.id);
                return (
                  <article key={s.id}>
                    <button
                      type="button"
                      onClick={() => setOpenIds((prev) => (prev.includes(s.id) ? prev.filter((x) => x !== s.id) : [...prev, s.id]))}
                      className="flex w-full items-start gap-3 px-4 py-4 text-left transition-colors hover:bg-[#fdfaf4] sm:px-5"
                    >
                      <span className="mt-0.5 grid h-6 min-w-6 place-items-center rounded-md bg-paper-deep px-1 font-mono text-[12.5px] font-bold text-forest">{s.ref}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-[15px] font-extrabold leading-snug text-ink">{s.title}</span>
                          <span className="rounded bg-[#f6f2e8] px-1.5 py-0.5 font-mono text-[11.5px] font-bold text-muted">{s.marks} marks</span>
                          <span className="rounded bg-sage px-1.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-forest">solved</span>
                        </span>
                        <span className="mt-1 line-clamp-2 block text-[14px] leading-relaxed text-muted">{s.prompt}</span>
                      </span>
                      <span className={cn("mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform", isOpen && "rotate-180 border-forest/30 text-forest")}>
                        <Icon name="down" size={12} />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="animate-rise border-t border-line-soft bg-[#fdfbf6] px-4 py-5 sm:px-6">
                        <div className="mb-4 rounded-lg border border-line bg-surface p-3.5">
                          <p className="mb-1 font-mono text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-gold">Question as printed</p>
                          <p className="text-[14.5px] font-medium leading-relaxed text-ink">{s.prompt}</p>
                          {s.given && <p className="mt-1.5 text-[13px] text-muted">{s.given}</p>}
                        </div>

                        {s.matrices && (
                          <div className="mb-4 flex flex-wrap items-center gap-6 rounded-lg border border-line-soft bg-[#f8f4ea] px-4 py-4">
                            {s.matrices.map((m, mi) => (
                              <div key={m.label} className="flex items-center gap-3">
                                <MatrixView label={m.label} rows={m.rows} />
                                {mi < (s.matrices?.length ?? 0) - 1 && <span className="font-mono text-[12.5px] text-muted">and</span>}
                              </div>
                            ))}
                          </div>
                        )}

                        {s.diagram && (
                          <figure className="mb-4">
                            <Diagram name={s.diagram} />
                            <figcaption className="mt-1.5 px-1 font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-muted">
                              {s.diagram === "kruskal" ? "Given graph — Fig 8(a) transcript" : s.diagram === "minHeapOriginal" ? "Given tree — Fig 6(a) transcript" : "Reference diagram"}
                            </figcaption>
                          </figure>
                        )}

                        <div className="space-y-2.5">
                          {s.steps.map((step, i) => (
                            <div key={i} className="flex gap-3">
                              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-white font-mono text-[11.5px] font-bold text-forest">{i + 1}</span>
                              <div className="min-w-0">
                                <p className="text-[13px] font-extrabold uppercase tracking-[0.06em] text-forest">{step.label}</p>
                                <p className="mt-0.5 text-[15px] leading-relaxed text-ink-soft">{step.detail}</p>
                              </div>
                            </div>
                          ))}
                        </div>

                        {s.diagramAfter && (
                          <figure className="mt-4">
                            <Diagram name={s.diagramAfter} />
                            <figcaption className="mt-1.5 px-1 font-mono text-[11.5px] font-bold uppercase tracking-[0.1em] text-muted">Answer diagram</figcaption>
                          </figure>
                        )}

                        <div className="mt-4 rounded-lg border-l-[3px] border-gold bg-gold-soft/70 px-3.5 py-3">
                          <p className="mb-1 font-mono text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-[#7a5c20]">Final answer · write this line</p>
                          <p className="text-[14.5px] font-semibold leading-relaxed text-ink">{s.final}</p>
                        </div>

                        <div className="mt-3 rounded-lg border border-[#d6e0e2] bg-[#f0f5f5] px-3.5 py-3">
                          <p className="mb-1 flex items-center gap-1.5 font-mono text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#36555b]">
                            <Icon name="shield" size={10} /> Professor’s note
                          </p>
                          <p className="text-[14px] leading-relaxed text-[#3e5557]">{s.professor}</p>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <section className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="card p-5 sm:p-6">
          <p className="eyebrow text-clay">After the walkthrough</p>
          <h2 className="display mt-1 text-xl font-semibold text-ink">Now choose the 6 questions that give you 150.</h2>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {answerChoice.recommended.slice(0, 8).map((r) => (
              <div key={r.q} className="rounded-lg border border-line-soft bg-[#fdfaf4] p-2.5">
                <p className="text-[13px] font-extrabold text-forest">{r.q}</p>
                <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{r.why}</p>
              </div>
            ))}
          </div>
          <Link to="/suggestion" className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-forest px-3.5 py-2 text-[13.5px] font-bold text-[#f7f3e8]">
            Open the full strategy <Icon name="arrow" size={12} />
          </Link>
        </div>
        <div className="card p-5 sm:p-6">
          <p className="eyebrow text-gold">Expected next pattern</p>
          <h2 className="display mt-1 text-xl font-semibold text-ink">The same methods, new numbers.</h2>
          <p className="mt-1.5 text-[14px] leading-relaxed text-muted">These are the closest variants to practise after understanding the paper.</p>
          <div className="mt-3 space-y-1.5">
            {predictedQuestions.slice(0, 6).map((p) => (
              <div key={p.id} className="flex items-start gap-2 rounded-md border border-line-soft bg-[#fdfaf4] px-2.5 py-2">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold-soft font-mono text-[11px] font-bold text-[#7a5c20]">{p.id.replace("p", "")}</span>
                <p className="text-[12.5px] leading-relaxed text-ink-soft">{p.prompt}</p>
              </div>
            ))}
          </div>
          <Link to="/suggestion" className="mt-3 inline-block text-[13px] font-bold text-forest underline underline-offset-4">See all predicted questions</Link>
        </div>
      </section>
    </div>
  );
}
