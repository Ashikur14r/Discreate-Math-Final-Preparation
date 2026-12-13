import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { Link, useRouter } from "../lib/router";
import { useProgress } from "../lib/progress";
import { Icon } from "./Icon";
import { topics } from "../data/topics";
import { definitions, differences } from "../data/reference";
import { bankQuestions } from "../data/questions";
import { paperSolutions } from "../data/paper";
import { quizQuestions } from "../data/quiz";
import { drills } from "../data/drills";

const nav = [
  {
    label: "Prepare",
    items: [
      { path: "/", label: "Overview", icon: "home" },
      { path: "/suggestion", label: "Exam suggestion", icon: "target" },
      { path: "/plan", label: "48-hour plan", icon: "calendar" },
    ],
  },
  {
    label: "Learn",
    items: [
      { path: "/topics", label: "Topic notes", icon: "book" },
      { path: "/definitions", label: "Definitions & differences", icon: "layers" },
      { path: "/formulas", label: "Formula sheet", icon: "sigma" },
      { path: "/math", label: "Maths drill lab", icon: "grid" },
    ],
  },
  {
    label: "Practice",
    items: [
      { path: "/questions", label: "Question bank", icon: "question" },
      { path: "/paper", label: "Previous paper", icon: "file" },
      { path: "/quiz", label: "Rapid check", icon: "checklist" },
    ],
  },
];

const labels: Record<string, string> = {
  "/": "Overview",
  "/suggestion": "Exam suggestion",
  "/plan": "48-hour & final-hour plan",
  "/topics": "Topic notes",
  "/definitions": "Definitions & differences",
  "/formulas": "Formula sheet",
  "/questions": "Question bank",
  "/math": "Maths drill lab",
  "/paper": "Previous paper",
  "/quiz": "Rapid check",
};

interface SearchResult {
  kind: string;
  title: string;
  sub: string;
  to: string;
  icon: string;
}

function useSearchResults(query: string) {
  return useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: SearchResult[] = [];
    topics.forEach((t) => {
      if (`${t.title} ${t.summary} ${t.examFocus.join(" ")}`.toLowerCase().includes(q)) {
        results.push({ kind: "Topic", title: t.title, sub: t.summary, to: `/topics/${t.id}`, icon: "book" });
      }
    });
    definitions.forEach((d) => {
      if (`${d.term} ${d.definition}`.toLowerCase().includes(q)) {
        results.push({ kind: "Definition", title: d.term, sub: d.definition, to: "/definitions", icon: "layers" });
      }
    });
    differences.forEach((d) => {
      if (`${d.title} ${d.rows.map((r) => r.join(" ")).join(" ")}`.toLowerCase().includes(q)) {
        results.push({ kind: "Difference", title: d.title, sub: d.head.join(" vs "), to: "/definitions", icon: "layers" });
      }
    });
    bankQuestions.forEach((b) => {
      if (`${b.prompt} ${b.topicLabel}`.toLowerCase().includes(q)) {
        results.push({ kind: `Question · ${b.marks}m`, title: b.prompt, sub: b.topicLabel, to: "/questions", icon: "question" });
      }
    });
    paperSolutions.forEach((p) => {
      if (`${p.ref} ${p.title} ${p.prompt}`.toLowerCase().includes(q)) {
        results.push({ kind: `Paper ${p.ref} · ${p.marks}m`, title: p.title, sub: p.prompt, to: "/paper", icon: "file" });
      }
    });
    drills.forEach((d) => {
      if (`${d.title} ${d.question} ${d.topic}`.toLowerCase().includes(q)) {
        results.push({ kind: `Maths · ${d.topic}`, title: d.title, sub: d.question, to: "/math", icon: "grid" });
      }
    });
    return results.slice(0, 10);
  }, [query]);
}

function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const results = useSearchResults(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const { navigate } = useRouter();

  useEffect(() => {
    if (open) {
      setQuery("");
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-forest-deep/40 px-4 pt-[12vh] backdrop-blur-[2px]" onMouseDown={onClose}>
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-surface shadow-lift" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Icon name="search" size={18} className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics, definitions, questions, paper…"
            className="w-full bg-transparent text-[15.5px] text-ink outline-none placeholder:text-muted"
          />
          <kbd className="rounded border border-line bg-paper px-1.5 py-0.5 font-mono text-[11.5px] text-muted">ESC</kbd>
        </div>
        <div className="max-h-[55vh] overflow-y-auto p-2">
          {query.trim().length < 2 && (
            <div className="px-3 py-8 text-center">
              <p className="text-[15px] font-semibold text-ink">Search the whole exam kit</p>
              <p className="mt-1 text-[14.5px] text-muted">Try “heap”, “Kruskal”, “inverse”, “face card” or “Hamilton”.</p>
            </div>
          )}
          {query.trim().length >= 2 && results.length === 0 && (
            <p className="px-3 py-8 text-center text-[15px] text-muted">No result. Try a shorter term.</p>
          )}
          {results.map((r, i) => (
            <button
              key={`${r.to}-${i}`}
              type="button"
              onClick={() => {
                navigate(r.to);
                onClose();
              }}
              className="flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-paper"
            >
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-sage text-forest">
                <Icon name={r.icon} size={14} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-2">
                  <span className="truncate text-[15px] font-bold text-ink">{r.title}</span>
                  <span className="ml-auto shrink-0 font-mono text-[11.5px] uppercase tracking-wider text-gold">{r.kind}</span>
                </span>
                <span className="mt-0.5 block truncate text-[13.5px] text-muted">{r.sub}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { path } = useRouter();
  const { topicProgress } = useProgress();
  return (
    <div className="sidebar-dark flex h-full flex-col">
      <Link to="/" onClick={onNavigate} className="flex items-center gap-3 px-5 pb-5 pt-6">
        <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-[#f0dfb4] text-[#12352a] shadow-[0_6px_18px_rgba(0,0,0,0.28)]">
          <Icon name="tree" size={21} />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#12352a] bg-[#d9a441]" />
        </span>
        <span>
          <span className="display block text-[20px] font-semibold leading-tight text-[#f7f2e7]">DM Studio</span>
          <span className="mt-0.5 block text-[11.5px] font-bold uppercase tracking-[0.13em] text-[#b3c6b4]">CSE 2117 · Discrete Maths</span>
        </span>
      </Link>

      <div className="mx-4 mb-5 rounded-xl border border-white/10 bg-white/[0.07] px-3.5 py-3">
        <div className="flex items-center justify-between">
          <p className="text-[11.5px] font-extrabold uppercase tracking-[0.11em] text-[#e7ddc3]">Exam readiness</p>
          <p className="font-mono text-[14px] font-bold text-[#f0dfb4]">{topicProgress}%</p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-[#e9c97f] transition-all duration-500" style={{ width: `${topicProgress}%` }} />
        </div>
        <p className="mt-1.5 text-[12px] leading-snug text-[#a9bda9]">Mastered topics are saved on this device.</p>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {nav.map((group) => (
          <div key={group.label}>
            <p className="mb-2 px-2.5 text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#a2b8a4]">{group.label}</p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = item.path === "/" ? path === "/" : path === item.path || path.startsWith(`${item.path}/`);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={onNavigate}
                    className={cn(
                      "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[14px] font-semibold transition-all",
                      active
                        ? "bg-[#f1e3bd] text-[#12291f] shadow-[0_3px_12px_rgba(0,0,0,0.2)]"
                        : "text-[#dbe5d6] hover:bg-white/[0.08] hover:text-white"
                    )}
                  >
                    <Icon name={item.icon} size={16} className={active ? "text-[#1b4335]" : "text-[#a2b8a4] group-hover:text-[#f0dfb4]"} />
                    <span className="flex-1">{item.label}</span>
                    {item.path === "/topics" && <span className={cn("font-mono text-[11.5px]", active ? "text-[#6b5726]" : "text-[#a2b8a4]")}>9</span>}
                    {item.path === "/questions" && <span className={cn("font-mono text-[11.5px]", active ? "text-[#6b5726]" : "text-[#a2b8a4]")}>{bankQuestions.length}</span>}
                    {item.path === "/math" && (
                      <span className={cn("rounded-full px-1.5 py-0.5 font-mono text-[10.5px] font-bold", active ? "bg-[#12352a] text-[#f0dfb4]" : "bg-[#f0dfb4] text-[#5e4717]")}>
                        {drills.length}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="m-3 space-y-2">
        <Link
          to="/quiz"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-xl border border-[#d9c188] bg-[#f0dfb4] px-3.5 py-2.5 transition-colors hover:bg-[#f6e9c8]"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#12352a] text-[#f0dfb4]">
            <Icon name="play" size={13} />
          </span>
          <span className="flex-1">
            <span className="block text-[13.5px] font-extrabold text-[#12291f]">Rapid check</span>
            <span className="block text-[11.5px] font-medium text-[#6b5726]">{quizQuestions.length} questions · no timer</span>
          </span>
          <Icon name="chevron" size={13} className="text-[#6b5726]" />
        </Link>
        <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5">
          <Icon name="pin" size={14} className="shrink-0 text-[#d9a441]" />
          <p className="text-[12px] leading-snug text-[#cedac9]">
            <span className="font-bold text-[#f3efe2]">Final exam · 150 marks</span>
            <br />2 h 30 min · choose 3 + 3
          </p>
        </div>
      </div>
    </div>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { path } = useRouter();
  const { masteredTopics, quizBest } = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const crumb = path.startsWith("/topics/")
    ? topics.find((t) => t.id === path.split("/")[2])?.title ?? "Topic"
    : labels[path] ?? "Study";

  return (
    <div className="min-h-screen">
      <aside className="sidebar-dark fixed inset-y-0 left-0 z-40 hidden w-[280px] border-r border-[#0a1f17] shadow-[8px_0_30px_-24px_rgba(14,40,30,0.8)] lg:block">
        <Sidebar />
      </aside>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-forest-deep/55 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <aside className="sidebar-dark absolute inset-y-0 left-0 w-[300px] border-r border-[#0a1f17] shadow-lift">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/10 text-[#f3efe2]"
            >
              <Icon name="close" size={16} />
            </button>
            <Sidebar onNavigate={() => setMenuOpen(false)} />
          </aside>
        </div>
      )}

      <div className="lg:pl-[280px]">
        <header className="sticky top-0 z-30 border-b border-line bg-paper/95 shadow-[0_1px_0_rgba(21,37,29,0.03)] backdrop-blur-md no-print">
          <div className="mx-auto flex h-[68px] max-w-[1240px] items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface text-ink lg:hidden"
            >
              <Icon name="menu" size={18} />
            </button>
            <div className="hidden items-center gap-2 text-[13.5px] font-semibold text-muted sm:flex">
              <Link to="/" className="transition-colors hover:text-forest">
                Discrete Math
              </Link>
              <Icon name="chevron" size={12} className="text-line" />
              <span className="text-ink">{crumb}</span>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="ml-auto flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-3 text-[13.5px] text-muted transition-colors hover:border-forest/35 hover:text-ink sm:w-[270px]"
            >
              <Icon name="search" size={15} />
              <span className="hidden sm:inline">Search the study kit…</span>
              <span className="sm:hidden">Search</span>
              <kbd className="ml-auto hidden rounded border border-line bg-paper px-1.5 py-0.5 font-mono text-[11px] sm:block">⌘K</kbd>
            </button>

            <div className="hidden items-center gap-2 rounded-xl border border-line bg-surface px-2.5 py-2 xl:flex">
              <div className="flex -space-x-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-4 w-4 rounded-full border-2 border-surface",
                      i === 0 ? "bg-forest" : i === 1 ? "bg-gold" : "bg-sage-deep"
                    )}
                  />
                ))}
              </div>
              <span className="text-[12.5px] font-bold text-ink">{masteredTopics.length}/9 topics</span>
            </div>
            <Link
              to="/paper"
              className="hidden items-center gap-1.5 rounded-xl bg-forest px-3.5 py-2.5 text-[13px] font-bold text-[#f7f3e8] transition-colors hover:bg-forest-deep sm:flex"
            >
              <Icon name="file" size={14} />
              Solved paper
            </Link>
          </div>
        </header>

        <main className="mx-auto max-w-[1240px] px-4 pb-20 pt-8 sm:px-6 lg:px-8 lg:pt-10">{children}</main>

        <footer className="border-t border-line bg-surface/70 px-4 py-7 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-3 text-[12.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="display text-[14px] font-semibold text-ink">DM Studio</span> · built for CSE 2117 final revision · every numeric answer rechecked.
            </p>
            <p className="flex items-center gap-1.5">
              <Icon name="shield" size={12} className="text-forest" />
              Pattern-based suggestion, not a question leak · best score so far {quizBest}/{quizQuestions.length}
            </p>
          </div>
        </footer>
      </div>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
