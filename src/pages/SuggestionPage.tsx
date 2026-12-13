import { useState } from "react";
import { topics } from "../data/topics";
import { answerChoice, paperMeta, predictedQuestions } from "../data/paper";
import { professorAudit, differences, definitions, questionMix } from "../data/reference";
import { bankQuestions } from "../data/questions";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, PageIntro } from "../components/ui";

type Tab = "priority" | "predicted" | "audit" | "strategy";

const tabs: { id: Tab; label: string; icon: string }[] = [
  { id: "priority", label: "Priority list", icon: "target" },
  { id: "predicted", label: "Likely questions", icon: "question" },
  { id: "audit", label: "Professor’s audit", icon: "shield" },
  { id: "strategy", label: "Exam strategy", icon: "cap" },
];

const handwrittenDefinitions = [
  "Tree, BST, binary tree, complete & full binary tree",
  "Graph, null graph, multigraph, undirected & directed graph, simple graph & pseudograph",
  "Probability, conditional probability, dependent & independent events",
  "Function: range, domain, image, pre-image, codomain",
  "Isomorphism",
  "Hamilton graph & circuit, Euler graph & circuit, path",
];

const handwrittenDifferences = [
  "Tree vs graph",
  "Complete vs full binary tree",
  "BST vs binary tree",
  "Dot vs cross product",
  "Dependent vs independent events",
  "Graph, circuit & path",
  "Hamilton vs Euler",
];

const handwrittenMath = [
  { topic: "Tree", details: "Classification, binary (complete & full), BST inserting & deletion, tree traversal, heap (note says it may be skipped)" },
  { topic: "Graph", details: "Classification (with graph), degree, Hamilton & Euler graph and path, isomorphism must be read" },
  { topic: "Algorithms", details: "Kruskal, DFS, Prim’s" },
  { topic: "Probability", details: "Conditional probability, coin, dice, coloured balls" },
  { topic: "Matrix", details: "Conditions (addition, subtraction, multiplication, A⁻¹), determinant" },
  { topic: "Vector", details: "Dot & cross product" },
  { topic: "Function", details: "Classification, conditions, identify the type. The note estimates a high chance of a common question." },
];

const verificationLog = [
  { check: "Matrix AB, second row", result: "Corrected to [1, 1]. Row 2 · column 2 = 4(0)+0(4)+(−1)(−1) = 1.", status: "Fixed" },
  { check: "Face-card pair probability", result: "16/66 = 8/33, cross-checked by an ordered-draw count of 32/132.", status: "Verified" },
  { check: "Cofactor signs & inverse of C", result: "det C = 1; C·C⁻¹ = I checked entry by entry. Inverse = [[−24,18,5],[20,−15,−4],[−5,4,1]].", status: "Verified" },
  { check: "Q1 traversal sequences", result: "All three contain 10 nodes exactly once; root placement checked in each order.", status: "Verified" },
  { check: "Min-heap rebuild", result: "Bottom-up steps re-run: final array 7,10,17,32,31,49,25,45,77,58,53,76; every parent passes.", status: "Verified" },
  { check: "Max-heap rebuild", result: "Final 10,9,6,8,5,2,4,7,3,1; all parent ≥ child comparisons checked.", status: "Verified" },
  { check: "Hamilton vs Euler examples", result: "Corrected an incorrect star example. K₄ now used: Hamilton circuit exists, Euler circuit does not (all degrees odd).", status: "Fixed" },
  { check: "Kruskal transcribed weights", result: "Sorted list shown; the photo is low-contrast, so the printed figure remains authoritative.", status: "Flagged" },
  { check: "Fig 2(a) counts", result: "13 = 7 internal + 6 leaves; L = T₂ + 1 → 6 = 5 + 1. Consistent.", status: "Verified" },
];

export default function SuggestionPage() {
  const [tab, setTab] = useState<Tab>("priority");
  const [showAllPredictions, setShowAllPredictions] = useState(false);
  const mustDo = topics.filter((t) => t.priority === "Must-do");
  const high = topics.filter((t) => t.priority === "High");
  const shownPredictions = showAllPredictions ? predictedQuestions : predictedQuestions.slice(0, 10);

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Exam suggestion · pattern-based"
        title="What to study first, what is likely to appear, and how it is marked."
        description="This suggestion is built from the printed previous-year paper, the handwritten topic list and the marks distribution. It is a prioritisation tool, not a leaked question paper. Every topic in the handwriting is covered somewhere in this studio."
        action={
          <div className="flex items-center gap-2 rounded-lg border border-[#e3d3ab] bg-gold-soft/60 px-3 py-2 text-[12.5px] font-bold text-[#7a5c20]">
            <Icon name="shield" size={12} /> Checked against the paper
          </div>
        }
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {[
          [String(topics.length), "topics covered", "Tree structures, graphs, algorithms and all maths"],
          [String(bankQuestions.length), "possible questions", "With model answers and marks"],
          [String(definitions.length + differences.length), "definition items", "Definitions and comparison tables together"],
        ].map(([n, l, d]) => (
          <div key={l} className="rounded-xl border border-line bg-surface px-4 py-3.5">
            <p className="display text-2xl font-semibold text-forest">{n}</p>
            <p className="text-[12px] font-extrabold uppercase tracking-[0.11em] text-muted">{l}</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5 rounded-xl border border-line bg-surface p-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13.5px] font-bold transition-all sm:px-4",
              tab === t.id ? "bg-forest text-[#f7f3e8] shadow-sm" : "text-muted hover:bg-paper hover:text-ink"
            )}
          >
            <Icon name={t.icon} size={13} />
            {t.label}
            {t.id === "predicted" && <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[11px]", tab === t.id ? "bg-white/15 text-[#e5cf98]" : "bg-paper-deep text-muted")}>{predictedQuestions.length}</span>}
          </button>
        ))}
      </div>

      {tab === "priority" && (
        <div className="animate-rise space-y-6">
          <div className="relative overflow-hidden rounded-2xl surface-dark p-5 text-[#f4f0e4] sm:p-7">
            <div className="dot-grid absolute inset-0 opacity-25" />
            <div className="relative grid gap-6 lg:grid-cols-[1.35fr_1fr]">
              <div>
                <p className="eyebrow text-[#e5cf98]">The honest short answer</p>
                <h2 className="display mt-2 text-2xl font-semibold leading-tight sm:text-3xl">
                  Secure trees, K₃,₅ and graph algorithms first. Those three areas already touch 75 marks.
                </h2>
                <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-[#e0e8db]">
                  The paper’s compulsory questions are Q1 (complete tree + traversals) and Q5 (bipartite + sample spaces). Together with one tree diagram and the Kruskal/DFS question, the route to a strong score is very short. Do not start with the hardest topic; start with the most repeated one.
                </p>
                <p className="mt-2 max-w-xl text-[14.5px] leading-relaxed text-[#e0e8db]">
                  But do not neglect the maths: Q3, Q4, Q6 and Q7 carry <span className="font-bold text-[#f4e8ca]">75 marks</span> of probability, matrices, vectors and functions. Use the new maths drill lab to practise the calculations, not just read them.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link to="/topics/trees" className="rounded-lg bg-[#f4e8ca] px-3.5 py-2 text-[13.5px] font-extrabold text-forest-deep">Start trees</Link>
                  <Link to="/paper" className="rounded-lg border border-white/25 px-3.5 py-2 text-[13.5px] font-bold">See the solved paper</Link>
                </div>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <p className="text-[11.5px] font-extrabold uppercase tracking-[0.13em] text-[#e5cf98]">Priority ladder</p>
                <div className="mt-3 space-y-2.5">
                  {[
                    ["01", "Q1 tree + traversal", "25 marks · compulsory", "must"],
                    ["02", "Q8 Kruskal + DFS", "25 marks · method-heavy", "must"],
                    ["03", "Q2 tree analysis + BST", "25 marks · two subparts", "must"],
                    ["04", "Q5 K₃,₅ + sample spaces", "25 marks · compulsory", "must"],
                    ["05", "Q4 probability + heap", "25 marks · confident marks", "high"],
                  ].map(([n, title, meta, tone]) => (
                    <div key={n} className="flex items-center gap-2.5">
                      <span className={cn("font-mono text-[11.5px] font-bold", tone === "must" ? "text-[#e5cf98]" : "text-[#a9c0a1]")}>{n}</span>
                      <span className="flex-1">
                        <span className="block text-[13.5px] font-bold leading-tight">{title}</span>
                        <span className="block text-[11.5px] text-[#b4c4ae]">{meta}</span>
                      </span>
                      <Icon name="chevron" size={11} className="text-[#a9c0a1]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
            <section className="card overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-line-soft px-4 py-3.5">
                <div>
                  <p className="eyebrow text-clay">Your handwritten list, decoded</p>
                  <h2 className="display mt-1 text-lg font-semibold text-ink">Seven maths topics + definitions</h2>
                </div>
                <Badge tone="sage">All covered</Badge>
              </div>
              <div className="divide-y divide-line-soft">
                {handwrittenMath.map((h, i) => (
                  <div key={h.topic} className="flex gap-3 px-4 py-2.5">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-paper-deep font-mono text-[11.5px] font-bold text-forest">{i + 1}</span>
                    <p className="text-[13.5px] leading-relaxed text-ink-soft"><span className="font-extrabold text-ink">{h.topic}: </span>{h.details}</p>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 border-t border-line-soft bg-[#fbf8f0] p-4 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-forest">Definitions to memorise</p>
                  <ul className="space-y-1.5">
                    {handwrittenDefinitions.map((d) => (
                      <li key={d} className="flex gap-1.5 text-[12.5px] leading-relaxed text-muted">
                        <Icon name="checklist" size={10} className="mt-0.5 shrink-0 text-forest" />{d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-2 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-clay">Differences to memorise</p>
                  <ul className="space-y-1.5">
                    {handwrittenDifferences.map((d) => (
                      <li key={d} className="flex gap-1.5 text-[12.5px] leading-relaxed text-muted">
                        <Icon name="checklist" size={10} className="mt-0.5 shrink-0 text-clay" />{d}
                      </li>
                    ))}
                  </ul>
                  <Link to="/definitions" className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-bold text-forest underline underline-offset-4">
                    Open all definitions & tables <Icon name="arrow" size={10} />
                  </Link>
                </div>
              </div>
              <p className="border-t border-line-soft bg-[#fdf8ee] px-4 py-2.5 text-[12px] leading-relaxed text-[#82611e]">
                Note on the handwriting: it marks heaps as optional and guesses a high chance of a function question. The printed paper actually contains two heap subparts, and no function question. Prepare heaps; keep functions as an unseen-question safety net.
              </p>
              <Link to="/math" className="group flex items-center gap-3 border-t border-[#e3d3ab] bg-[#f6ecd2] px-4 py-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#7a5c20] text-[#fbf3df]"><Icon name="grid" size={15} /></span>
                <span className="flex-1">
                  <span className="block text-[13px] font-extrabold text-[#5e4717]">New: the maths drill lab</span>
                  <span className="block text-[12px] leading-snug text-[#82611e]">Type answers for probability, matrices, vectors and functions — every one checked step by step.</span>
                </span>
                <Icon name="arrow" size={13} className="shrink-0 text-[#82611e] transition-transform group-hover:translate-x-0.5" />
              </Link>
            </section>

            <section className="space-y-3">
              <div className="card p-4">
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-gold">Must-do · do not enter without</p>
                  <span className="font-mono text-[11.5px] text-muted">{mustDo.length} topics</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {mustDo.map((t) => (
                    <Link key={t.id} to={`/topics/${t.id}`} className="flex items-center gap-2 rounded-lg border border-line-soft bg-[#fdfaf4] px-2.5 py-2 transition-colors hover:border-forest/30">
                      <span className={cn("h-1.5 w-1.5 rounded-full", t.unit === "Graphs" ? "bg-gold" : t.unit === "Mathematics" ? "bg-clay" : "bg-forest")} />
                      <span className="flex-1">
                        <span className="block text-[13px] font-bold text-ink">{t.title}</span>
                        <span className="block text-[11.5px] text-muted">{t.expectedMarks} · {t.hours} h</span>
                      </span>
                      <Icon name="chevron" size={10} className="text-muted" />
                    </Link>
                  ))}
                </div>
              </div>
              <div className="card p-4">
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-clay">High priority</p>
                  <span className="font-mono text-[11.5px] text-muted">{high.length} topics</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {high.map((t) => (
                    <Link key={t.id} to={`/topics/${t.id}`} className="flex items-center gap-2 rounded-lg border border-line-soft bg-[#fdfaf4] px-2.5 py-2 transition-colors hover:border-forest/30">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#9cae88]" />
                      <span className="flex-1">
                        <span className="block text-[13px] font-bold text-ink">{t.title}</span>
                        <span className="block text-[11.5px] text-muted">{t.expectedMarks} · {t.hours} h</span>
                      </span>
                      <Icon name="chevron" size={10} className="text-muted" />
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="rounded-xl border border-[#e3d3ab] bg-gold-soft/50 p-4">
            <p className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-[0.11em] text-[#7a5c20]">
              <Icon name="clock" size={12} /> Two days left? Use the 48-hour plan, not a topic marathon.
            </p>
            <div className="mt-2 grid gap-2 text-[13px] leading-relaxed text-[#6d521e] sm:grid-cols-3">
              <p><span className="font-extrabold">Day 1:</span> Trees, BST, heaps, graph definitions and Kruskal/DFS.</p>
              <p><span className="font-extrabold">Day 2:</span> Probability, matrices, vectors, functions and one closed-book paper.</p>
              <p><span className="font-extrabold">Final hour:</span> A timed 60-minute recall script. No new topics.</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to="/plan" className="inline-flex items-center gap-1.5 rounded-lg bg-[#7a5c20] px-3 py-1.5 text-[12.5px] font-bold text-[#fbf3df]">
                Open the 48-hour & final-hour plan <Icon name="arrow" size={10} />
              </Link>
              <Link to="/math" className="inline-flex items-center gap-1.5 rounded-lg border border-[#c9ab6c] px-3 py-1.5 text-[12.5px] font-bold text-[#6d521e]">
                Practise the maths
              </Link>
            </div>
          </div>
        </div>
      )}

      {tab === "predicted" && (
        <div className="animate-rise">
          <div className="mb-4 grid gap-3 sm:grid-cols-4">
            {[
              ["Q1", "25", "Compulsory"],
              ["Q2–Q4", "50", "Choose two"],
              ["Q5", "25", "Compulsory"],
              ["Q6–Q8", "50", "Choose two"],
            ].map(([q, m, note]) => (
              <div key={q} className="rounded-xl border border-line bg-surface px-3.5 py-3">
                <div className="flex items-baseline justify-between"><p className="font-mono text-[13.5px] font-bold text-forest">{q}</p><p className="font-mono text-[11.5px] text-muted">{m} marks</p></div>
                <p className="mt-1 text-[12px] font-semibold text-muted">{note}</p>
              </div>
            ))}
          </div>
          <div className="mb-5 rounded-xl border border-line bg-surface p-4">
            <p className="text-[13.5px] leading-relaxed text-ink-soft">
              <span className="font-extrabold text-ink">Read this correctly: </span>these are pattern predictions made from the printed paper and the topic suggestion. They are not leaked questions. The purpose is to make your practice productive: each prompt below is a plausible rewording of a method that has already appeared.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {shownPredictions.map((p, i) => (
              <article key={p.id} className="card p-4 transition-all hover:border-forest/25">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-paper-deep font-mono text-[11.5px] font-bold text-forest">{i + 1}</span>
                  <Badge tone="gold" className="px-2 py-0.5 text-[11px]">{p.pattern}</Badge>
                </div>
                <p className="mt-2.5 text-[14.5px] font-bold leading-relaxed text-ink">{p.prompt}</p>
                <div className="mt-2.5 grid gap-1.5 border-t border-line-soft pt-2.5">
                  <p className="text-[12.5px] leading-relaxed text-muted"><span className="font-bold text-forest">Prepared in: </span>{p.prep}</p>
                  <p className="flex gap-1.5 text-[12.5px] leading-relaxed text-clay"><Icon name="alert" size={10} className="mt-0.5 shrink-0" /><span>{p.trap}</span></p>
                  <details className="group mt-0.5 rounded-md border border-line-soft bg-[#fdfaf4]">
                    <summary className="flex items-center gap-1.5 px-2.5 py-1.5 text-[12px] font-bold text-forest">
                      <Icon name="eye" size={10} /> Show model answer
                      <Icon name="down" size={10} className="ml-auto transition-transform group-open:rotate-180" />
                    </summary>
                    <p className="border-t border-line-soft px-2.5 py-2 text-[12.5px] leading-relaxed text-ink-soft">{p.answer}</p>
                  </details>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={() => setShowAllPredictions((v) => !v)} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3.5 py-2 text-[13.5px] font-bold text-ink hover:border-forest/30">
              {showAllPredictions ? "Show fewer" : `Show all ${predictedQuestions.length} predictions`} <Icon name="down" size={12} className={cn(showAllPredictions && "rotate-180")} />
            </button>
            <Link to="/questions" className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3.5 py-2 text-[13.5px] font-bold text-[#f7f3e8]">
              Open the {bankQuestions.length}-question bank <Icon name="arrow" size={12} />
            </Link>
          </div>
        </div>
      )}

      {tab === "audit" && (
        <div className="animate-rise space-y-5">
          <div className="rounded-2xl border border-[#cdd9df] bg-[#f2f7f7] p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#36555b] text-white"><Icon name="shield" size={17} /></span>
              <div>
                <p className="eyebrow text-[#36555b]">Recheck like a professor</p>
                <h2 className="display mt-1 text-xl font-semibold text-ink">Every answer was checked twice, and two claims were corrected.</h2>
                <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-muted">
                  The audit below separates actual errors that were fixed from ambiguities in the printed paper and from low-contrast figures. A good solution should tell you which kind of uncertainty you are looking at.
                </p>
              </div>
            </div>
          </div>

          <section className="card overflow-hidden">
            <div className="border-b border-line-soft px-4 py-3.5">
              <p className="eyebrow text-gold">Verification log</p>
              <h3 className="display mt-1 text-lg font-semibold text-ink">The arithmetic and the statements</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="bg-[#f0ebdf] text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-forest">
                    <th className="px-4 py-2.5">Check</th>
                    <th className="px-4 py-2.5">Result</th>
                    <th className="px-4 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {verificationLog.map((v, i) => (
                    <tr key={v.check} className={cn("border-t border-line-soft", i % 2 ? "bg-[#fdfaf4]" : "bg-surface")}>
                      <td className="px-4 py-2.5 font-bold text-ink">{v.check}</td>
                      <td className="px-4 py-2.5 leading-relaxed text-ink-soft">{v.result}</td>
                      <td className="px-4 py-2.5">
                        <span className={cn("rounded px-1.5 py-0.5 font-mono text-[11px] font-bold uppercase", v.status === "Fixed" ? "bg-clay-soft text-clay" : v.status === "Flagged" ? "bg-gold-soft text-[#7a5c20]" : "bg-sage text-forest")}>{v.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid gap-3 md:grid-cols-2">
            {professorAudit.map((a) => (
              <article key={a.id} className="card p-4">
                <div className="flex items-center gap-2">
                  <span className={cn("rounded px-1.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider", a.severity === "Checked" ? "bg-sage text-forest" : a.severity === "Assumption" || a.severity === "Wording" ? "bg-gold-soft text-[#7a5c20]" : "bg-clay-soft text-clay")}>{a.severity}</span>
                  <h3 className="text-[13.5px] font-extrabold leading-tight text-ink">{a.title}</h3>
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{a.detail}</p>
                <p className="mt-2 rounded-md bg-[#f7f3e9] px-2.5 py-1.5 text-[12.5px] leading-relaxed text-ink-soft"><span className="font-bold text-forest">Verdict: </span>{a.verdict}</p>
              </article>
            ))}
          </section>

          <div className="rounded-xl border border-[#cfdcc3] bg-[#f2f6ec] p-4">
            <p className="text-[12.5px] font-extrabold uppercase tracking-[0.11em] text-forest">What is still uncertain?</p>
            <p className="mt-1 text-[13px] leading-relaxed text-ink-soft">
              Three source figures are visibly low-contrast: Fig 2(a) letters, Fig 6(a) heap numbers and Fig 8(a) edge weights. Our working states the transcribed values and shows every check. In the exam, use the printed values and the same method. A correct method with a clearly stated reading will earn the method marks even if one label differs.
            </p>
          </div>
        </div>
      )}

      {tab === "strategy" && (
        <div className="animate-rise space-y-5">
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="card overflow-hidden">
              <div className="border-b border-line-soft px-4 py-3.5">
                <p className="eyebrow text-clay">Mark structure</p>
                <h2 className="display mt-1 text-lg font-semibold text-ink">How the 200-mark paper becomes 150</h2>
              </div>
              <table className="w-full border-collapse text-left text-[13.5px]">
                <thead>
                  <tr className="bg-[#f0ebdf] text-[11.5px] font-extrabold uppercase tracking-[0.09em] text-forest">
                    <th className="px-4 py-2.5">Part</th>
                    <th className="px-4 py-2.5">Choose</th>
                    <th className="px-4 py-2.5">Compulsory</th>
                    <th className="px-4 py-2.5">Per Q</th>
                    <th className="px-4 py-2.5">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Part A", "3 of 4", "Q1", "25", "75"],
                    ["Part B", "3 of 4", "Q5", "25", "75"],
                  ].map((row) => (
                    <tr key={row[0]} className="border-t border-line-soft bg-surface">
                      {row.map((cell, i) => (
                        <td key={i} className={cn("px-4 py-2.5", i === 0 ? "font-bold text-ink" : "text-ink-soft")}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="space-y-2 px-4 py-3">
                {questionMix.map((q) => (
                  <div key={q.topic}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-bold text-ink">{q.topic}</span>
                      <span className="font-mono text-[11.5px] text-muted">{q.share}% of paper</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-line-soft">
                      <div className="h-full rounded-full bg-forest" style={{ width: `${q.share}%` }} />
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-muted">{q.note}</p>
                  </div>
                ))}
              </div>
              <p className="border-t border-line-soft bg-[#fbf8f0] px-4 py-2 text-[11.5px] text-muted">
                {paperMeta.duration} · {paperMeta.totalMarks} marks. Shares are approximate, based on the supplied previous-year paper.
              </p>
            </section>

            <section className="card p-4">
              <p className="eyebrow text-gold">Which six to answer</p>
              <h2 className="display mt-1 text-lg font-semibold text-ink">A safe, high-scoring combination</h2>
              <div className="mt-3 space-y-1.5">
                {answerChoice.recommended.slice(0, 8).map((r, i) => (
                  <div key={r.q} className="flex gap-2.5 rounded-lg border border-line-soft bg-[#fdfaf4] p-2.5">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage font-mono text-[11.5px] font-bold text-forest">{i + 1}</span>
                    <div>
                      <p className="text-[13px] font-extrabold text-ink">{r.q}</p>
                      <p className="text-[12px] leading-relaxed text-muted">{r.why}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 rounded-md border border-[#e3d3ab] bg-gold-soft/60 px-2.5 py-2 text-[12px] leading-relaxed text-[#6d521e]">
                Pick the combination you can finish in 150 minutes, not the one that looks most impressive. An attempted extra question with no final answer earns less than a completed chosen one.
              </p>
            </section>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <section className="card p-4">
              <p className="eyebrow text-clay">Time script</p>
              <h2 className="display mt-1 text-lg font-semibold text-ink">The 150-minute plan</h2>
              <ol className="mt-3 space-y-2">
                {answerChoice.timing.map((t, i) => (
                  <li key={t} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-soft">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-paper font-mono text-[11px] font-bold text-forest">{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
            </section>

            <section className="card p-4">
              <p className="eyebrow text-gold">Non-negotiable answer habits</p>
              <h2 className="display mt-1 text-lg font-semibold text-ink">Where marks actually hide</h2>
              <ul className="mt-3 space-y-2">
                {answerChoice.rules.map((r) => (
                  <li key={r} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-soft">
                    <Icon name="checklist" size={11} className="mt-0.5 shrink-0 text-forest" />
                    {r}
                  </li>
                ))}
              </ul>
              <div className="mt-3 rounded-lg border border-[#cfdcc3] bg-[#f2f6ec] px-3 py-2.5">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.1em] text-forest">Target bands</p>
                <div className="mt-1.5 grid grid-cols-3 gap-2 text-center">
                  {[
                    ["60+", "pass safely", "definitions + 2 methods"],
                    ["100+", "credible score", "both compulsory + probability"],
                    ["130+", "strong", "all six finished & checked"],
                  ].map(([n, l, d]) => (
                    <div key={n} className="rounded-md bg-white/70 px-1.5 py-1.5">
                      <p className="display text-base font-semibold text-forest">{n}</p>
                      <p className="text-[11px] font-bold text-ink">{l}</p>
                      <p className="text-[10.5px] leading-tight text-muted">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="rounded-xl border border-[#e3d3ab] bg-gold-soft/50 p-4">
            <p className="flex items-center gap-2 text-[12.5px] font-extrabold uppercase tracking-[0.11em] text-[#7a5c20]"><Icon name="pin" size={12} /> Last-night checklist</p>
            <div className="mt-2 grid gap-x-5 gap-y-1 sm:grid-cols-2">
              {[
                "Three traversal orders and the 10-node tree",
                "Full vs complete vs perfect definitions",
                "BST delete: two children → successor",
                "Min/max heap property + bottom-up order",
                "K₃,₅ in/out degree table",
                "Kruskal sorted-edge method and n−1 edges",
                "DFS neighbour convention",
                "Euler parity vs Hamilton condition",
                "Face-card pair = 8/33; two-dice sample space = 36",
                "AB dimensions and the corrected second row [1,1]",
                "C⁻¹ from adj/det; verify A·A⁻¹ = I",
                "A·A = |A|² → 62 for (7,−2,3)",
              ].map((item) => (
                <p key={item} className="flex gap-1.5 text-[12.5px] leading-relaxed text-[#6d521e]"><span className="mt-[5px] h-1 w-1 shrink-0 rounded-full bg-[#7a5c20]" />{item}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
