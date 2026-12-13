import type { ReactNode } from "react";
import { cn } from "../utils/cn";
import type { Block } from "../data/types";
import { Diagram } from "./Diagrams";
import { Icon } from "./Icon";

/* ------------------------------------------------------------------ */
/* Inline rich text: **bold**, §formula§, _italic_                     */
/* ------------------------------------------------------------------ */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|§[^§]+§|_[^_]+_)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-extrabold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("§") && part.endsWith("§")) {
          return (
            <code key={i} className="formula">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("_") && part.endsWith("_") && part.length > 2) {
          return (
            <em key={i} className="italic">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function RevealFigure({ name, caption }: { name: Parameters<typeof Diagram>[0]["name"]; caption?: string }) {
  return (
    <figure className="group space-y-2">
      <div className="overflow-hidden rounded-xl border border-line-soft bg-[#fbf8f0] transition-shadow duration-300 group-hover:shadow-[0_18px_40px_-30px_rgba(21,37,29,0.55)]">
        <Diagram name={name} />
      </div>
      {caption && (
        <figcaption className="flex gap-2 px-1 text-[14px] leading-relaxed text-muted">
          <span className="mt-[3px] shrink-0 font-mono text-[11.5px] font-bold text-gold">FIG</span>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Badges & headings                                                   */
/* ------------------------------------------------------------------ */
type Tone = "forest" | "gold" | "clay" | "sage" | "neutral";

const toneMap: Record<Tone, string> = {
  forest: "bg-forest text-[#f4f0e4] border-forest",
  gold: "bg-gold-soft text-[#77581c] border-[#e4d2a4]",
  clay: "bg-clay-soft text-[#8b4029] border-[#ecd1c3]",
  sage: "bg-sage text-[#31503f] border-[#d2dfc7]",
  neutral: "bg-paper-deep text-ink-soft border-line",
};

export function Badge({
  children,
  tone = "neutral",
  className,
  dot = false,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-extrabold uppercase tracking-[0.07em]",
        toneMap[tone],
        className
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  action,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="mb-8 animate-rise">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-4">
        <p className="eyebrow inline-flex items-center gap-2 text-clay">
          <span className="h-1.5 w-1.5 rounded-full bg-clay" />
          {eyebrow}
        </p>
        {action}
      </div>
      <div className="mb-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-gold via-[#d5b874] to-transparent" />
      <h1 className="display max-w-4xl text-[2.35rem] leading-[1.05] font-semibold text-ink sm:text-[3.15rem]">{title}</h1>
      {description && <p className="mt-4 max-w-3xl text-[16px] leading-[1.7] text-ink-soft">{description}</p>}
      {children}
    </header>
  );
}

export function ProgressRing({ value, size = 64, stroke = 6, label }: { value: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeWidth={stroke} className="text-white/20" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * clamped) / 100}
          className="text-[#e5cf98] transition-all duration-700"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-[#f6f2e8]">
        <span className="text-[15px] font-extrabold leading-none">{clamped}%</span>
        {label && <span className="mt-0.5 text-[10.5px] font-bold uppercase tracking-[0.12em] opacity-80">{label}</span>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Matrix display                                                      */
/* ------------------------------------------------------------------ */
export function MatrixView({ label, rows, dense = false }: { label?: string; rows: string[][]; dense?: boolean }) {
  return (
    <div className="inline-flex flex-col">
      {label && <span className="mb-1.5 font-mono text-[12.5px] font-semibold uppercase tracking-[0.1em] text-muted">{label}</span>}
      <div className="inline-flex items-stretch">
        <span className="w-2 rounded-l-sm border-y-2 border-l-2 border-forest" />
        <table className="border-collapse font-mono text-[15px] text-forest-deep">
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j} className={cn("text-center tabular-nums", dense ? "px-2 py-0.5" : "px-3.5 py-1.5")}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <span className="w-2 rounded-r-sm border-y-2 border-r-2 border-forest" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Callout                                                             */
/* ------------------------------------------------------------------ */
const calloutStyles = {
  tip: { border: "border-[#cfdcc3]", bg: "bg-[#f2f6ec]", icon: "sparkle", color: "text-forest", label: "Quick tip" },
  warn: { border: "border-[#ecd4c6]", bg: "bg-[#fbf1eb]", icon: "alert", color: "text-clay", label: "Careful" },
  exam: { border: "border-[#e3d3ab]", bg: "bg-[#fbf5e7]", icon: "target", color: "text-[#82611e]", label: "Exam move" },
  prof: { border: "border-[#cdd9df]", bg: "bg-[#eef3f4]", icon: "shield", color: "text-[#36555b]", label: "Professor’s check" },
};

export function Callout({ variant = "tip", title, children }: { variant?: keyof typeof calloutStyles; title: string; children: ReactNode }) {
  const s = calloutStyles[variant];
  return (
    <div className={cn("rounded-xl border p-4", s.border, s.bg)}>
      <div className={cn("mb-1.5 flex items-center gap-2 text-[13.5px] font-extrabold uppercase tracking-[0.1em]", s.color)}>
        <Icon name={s.icon} size={14} />
        {s.label}
      </div>
      <p className="text-[15.5px] font-bold leading-snug text-ink">{title}</p>
      <div className="mt-1 text-[15px] leading-relaxed text-ink-soft">
        <RichText text={children as string} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Block renderer for topic notes                                      */
/* ------------------------------------------------------------------ */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        switch (block.t) {
          case "p":
            return (
              <p key={i} className="text-[16px] leading-[1.8] text-ink-soft">
                <RichText text={block.text} />
              </p>
            );
          case "list":
            return (
              <ul key={i} className="space-y-2 pl-1">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5 text-[15.5px] leading-relaxed text-ink-soft">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    <span>
                      <RichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "steps":
            return (
              <div key={i} className="rounded-xl border border-line-soft bg-[#fdfaf3] p-4 sm:p-5">
                {block.title && <p className="mb-3 text-[14.5px] font-extrabold uppercase tracking-[0.1em] text-forest">{block.title}</p>}
                <ol className="space-y-3">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex gap-3 text-[15.5px] leading-relaxed text-ink-soft">
                      <span className="mt-[1px] grid h-5 w-5 shrink-0 place-items-center rounded-full border border-[#d6dccb] bg-white font-mono text-[12.5px] font-bold text-forest">
                        {j + 1}
                      </span>
                      <span>
                        <RichText text={item} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            );
          case "formula":
            return (
              <div key={i} className="mathblock whitespace-pre-wrap">
                {block.text}
                {block.caption && <div className="mt-2 font-sans text-[14px] leading-relaxed text-muted">{block.caption}</div>}
              </div>
            );
          case "table":
            return (
              <figure key={i} className="overflow-hidden rounded-xl border border-line">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-[14px]">
                    <thead>
                      <tr className="bg-[#f0ebdf]">
                        {block.head.map((h) => (
                          <th key={h} className="px-3 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.06em] text-forest">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, j) => (
                        <tr key={j} className="border-t border-line-soft bg-surface even:bg-[#fdfaf4]">
                          {row.map((cell, k) => (
                            <td key={k} className={cn("px-3.5 py-3 align-top leading-relaxed text-ink-soft", k === 0 && "font-semibold text-ink")}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {block.caption && <figcaption className="border-t border-line-soft bg-surface px-3 py-2 text-[13.5px] leading-relaxed text-muted">{block.caption}</figcaption>}
              </figure>
            );
          case "example":
            return (
              <div key={i} className="overflow-hidden rounded-xl border border-[#e3d8c1] bg-surface">
                <div className="flex items-start gap-3 border-b border-[#eadfca] bg-[#fbf5e7] px-4 py-3">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-forest text-[#fffcf6]">
                    <Icon name="play" size={12} />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-extrabold uppercase tracking-[0.12em] text-[#8b6a26]">Worked example</p>
                    <p className="mt-0.5 text-[15px] font-bold leading-snug text-ink">{block.title}</p>
                  </div>
                </div>
                <div className="space-y-3 p-4">
                  <p className="rounded-lg bg-[#f7f3e9] px-3 py-2 text-[15px] font-medium leading-relaxed text-ink">
                    <span className="mr-1.5 font-mono text-[12.5px] font-bold uppercase text-gold">Q.</span>
                    <RichText text={block.q} />
                  </p>
                  <ol className="space-y-2.5">
                    {block.steps.map((s, j) => (
                      <li key={j} className="flex gap-2.5 text-[15.5px] leading-relaxed text-ink-soft">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-forest/50" />
                        <span>
                          <RichText text={s} />
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div className="rounded-lg border-l-2 border-gold bg-gold-soft/60 px-3 py-2.5 text-[15px] leading-relaxed text-ink">
                    <span className="mr-1.5 font-mono text-[12.5px] font-bold uppercase text-[#8b6a26]">Answer</span>
                    <RichText text={block.answer} />
                  </div>
                </div>
              </div>
            );
          case "note":
            return (
              <Callout key={i} variant={block.variant} title={block.title}>
                {block.text}
              </Callout>
            );
          case "diagram":
            return <RevealFigure key={i} name={block.name} caption={block.caption} />;
          case "matrix":
            return (
              <div key={i} className="flex justify-center rounded-xl border border-line-soft bg-[#fbf8f0] px-4 py-5">
                <MatrixView label={block.label} rows={block.rows} />
              </div>
            );
          case "compare":
            return (
              <div key={i} className="overflow-hidden rounded-xl border border-line">
                <div className="grid grid-cols-2 bg-forest-deep text-[#f6f2e8]">
                  <div className="border-r border-white/15 px-3 py-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.06em]">{block.head[0]}</div>
                  <div className="px-3 py-2.5 text-[11.5px] font-extrabold uppercase tracking-[0.06em]">{block.head[1]}</div>
                </div>
                {block.rows.map(([a, b], j) => (
                  <div key={j} className={cn("grid grid-cols-2 border-t border-line-soft text-[13.5px] leading-relaxed", j % 2 ? "bg-[#fdfaf4]" : "bg-surface")}>
                    <div className="border-r border-line-soft px-3 py-2.5 font-semibold text-ink">{a}</div>
                    <div className="px-3 py-2.5 text-ink-soft">{b}</div>
                  </div>
                ))}
              </div>
            );
          case "qa":
            return (
              <div key={i} className="space-y-2.5">
                {block.items.map((item, j) => (
                  <details key={j} className="group rounded-xl border border-line bg-surface transition-colors open:border-[#c9d8c0] open:bg-[#fbfdf8]">
                    <summary className="flex items-center gap-3 px-4 py-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-paper-deep font-mono text-[12.5px] font-bold text-forest">
                        Q{j + 1}
                      </span>
                      <span className="flex-1 text-[15px] font-bold leading-snug text-ink">{item.q}</span>
                      <span className="shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-[11.5px] font-bold text-muted">{item.marks}m</span>
                      <Icon name="down" size={14} className="shrink-0 text-muted transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="space-y-2 border-t border-line-soft px-4 py-3 pl-12">
                      {item.answer.map((a, k) => (
                        <p key={k} className="flex gap-2 text-[15px] leading-relaxed text-ink-soft">
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gold" />
                          <span>
                            <RichText text={a} />
                          </span>
                        </p>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */
export function Meter({ value, tone = "forest" }: { value: number; tone?: "forest" | "gold" | "clay" }) {
  const colors = { forest: "bg-forest", gold: "bg-gold", clay: "bg-clay" };
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line-soft">
      <div className={cn("h-full rounded-full transition-all duration-500", colors[tone])} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}

export function CheckButton({ active, onClick, label = "Mark mastered", activeLabel = "Mastered" }: { active: boolean; onClick: () => void; label?: string; activeLabel?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14.5px] font-bold transition-all",
        active ? "border-forest bg-forest text-[#f6f2e8]" : "border-line bg-surface text-ink hover:border-forest/40 hover:bg-sage/50"
      )}
    >
      <span className={cn("grid h-4 w-4 place-items-center rounded-full border", active ? "border-[#e5cf98] bg-[#e5cf98] text-forest" : "border-line")}>
        {active && <Icon name="checklist" size={10} />}
      </span>
      {active ? activeLabel : label}
    </button>
  );
}
