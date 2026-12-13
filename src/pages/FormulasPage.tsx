import { useMemo, useState } from "react";
import { formulas } from "../data/reference";
import { Icon } from "../components/Icon";
import { PageIntro } from "../components/ui";
import { cn } from "../utils/cn";
import { Link } from "../lib/router";

const tones = {
  forest: { bar: "bg-forest", chip: "bg-sage text-forest", text: "text-forest" },
  gold: { bar: "bg-gold", chip: "bg-gold-soft text-[#7a5c20]", text: "text-[#7a5c20]" },
  clay: { bar: "bg-clay", chip: "bg-clay-soft text-[#8b4029]", text: "text-clay" },
  sage: { bar: "bg-[#93a880]", chip: "bg-[#eef2e7] text-[#425b36]", text: "text-[#425b36]" },
};

export default function FormulasPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return formulas;
    return formulas
      .map((group) => ({
        ...group,
        formulas: group.formulas.filter((f) => `${f.name} ${f.formula} ${f.note}`.toLowerCase().includes(q)),
      }))
      .filter((group) => group.formulas.length > 0);
  }, [query]);

  return (
    <div className="animate-rise">
      <PageIntro
        eyebrow="Formula sheet · last-24-hours revision"
        title="Everything you need to recall, with the condition attached."
        description="A formula without its condition is half a mark. Each row states what the formula gives you and where it fails. Use this page after you have understood the topics, not instead of them."
        action={
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-2">
              <Icon name="search" size={13} className="text-muted" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a formula"
                className="w-[120px] bg-transparent text-[13.5px] outline-none placeholder:text-muted sm:w-[150px]"
              />
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-2 text-[13.5px] font-bold text-[#f7f3e8] hover:bg-forest-deep"
            >
              <Icon name="printer" size={13} />
              Print
            </button>
          </div>
        }
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {formulas.map((g) => (
          <a key={g.id} href={`#/formulas`} onClick={(e) => { e.preventDefault(); document.getElementById(g.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className="rounded-full border border-line bg-surface px-3 py-1.5 text-[13px] font-bold text-ink-soft transition-colors hover:border-forest/30 hover:text-forest">
            {g.title}
          </a>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((group) => {
          const tone = tones[group.tone];
          return (
            <section key={group.id} id={group.id} className="card scroll-mt-24 overflow-hidden">
              <div className="flex items-center gap-3 border-b border-line-soft px-5 py-4">
                <span className={cn("h-2 w-2 rounded-full", tone.bar)} />
                <h2 className="display text-[1.15rem] font-semibold text-ink">{group.title}</h2>
                <span className={cn("ml-auto rounded-full px-2 py-0.5 font-mono text-[11.5px] font-bold", tone.chip)}>{group.formulas.length}</span>
              </div>
              <div className="divide-y divide-line-soft">
                {group.formulas.map((f) => (
                  <div key={f.name} className="px-5 py-3.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-[14px] font-bold text-ink">{f.name}</p>
                      <code className="rounded border border-line bg-paper px-2 py-1 font-mono text-[13px] font-semibold text-forest-deep">{f.formula}</code>
                    </div>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{f.note}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {filtered.length === 0 && <p className="card p-8 text-center text-[15px] text-muted">No formula matches “{query}”. Try “heap”, “Euler”, “inverse” or “complement”.</p>}

      <div className="mt-6 rounded-xl border border-[#cfdcc3] bg-[#f2f6ec] p-5">
        <p className="mb-2 flex items-center gap-2 text-[13.5px] font-extrabold uppercase tracking-[0.1em] text-forest">
          <Icon name="grid" size={13} /> Knowing the formula is not enough
        </p>
        <p className="mb-3 text-[14.5px] leading-relaxed text-ink-soft">
          The maths half of the paper rewards calculation, not recognition. Take the drills: type the determinant, probability or vector answer and see the working immediately.
        </p>
        <Link to="/math" className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-2 text-[13.5px] font-bold text-[#f7f3e8]">
          Open the maths drill lab <Icon name="arrow" size={11} />
        </Link>
      </div>

      <div className="mt-4 rounded-xl border border-[#cfdcc3] bg-[#f2f6ec] p-5">
        <p className="mb-2 flex items-center gap-2 text-[13.5px] font-extrabold uppercase tracking-[0.1em] text-forest">
          <Icon name="shield" size={13} /> Recall order that works
        </p>
        <p className="text-[14.5px] leading-relaxed text-ink-soft">
          Trees → traversals → BST delete → heap index map → handshaking → Euler parity → Kruskal edge count → sample space/conditional → matrix dimension rule → inverse identity → vector dot/cross → function classification. Recite them in that chain and each formula triggers the next.
        </p>
      </div>
    </div>
  );
}
