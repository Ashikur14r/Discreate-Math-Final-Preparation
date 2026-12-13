import { useEffect, useMemo, useState } from "react";
import { topicById, topics } from "../data/topics";
import { useProgress } from "../lib/progress";
import { Link } from "../lib/router";
import { cn } from "../utils/cn";
import { Icon } from "../components/Icon";
import { Badge, Blocks, CheckButton, Meter } from "../components/ui";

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

export default function TopicDetail({ id }: { id: string }) {
  const topic = topicById(id);
  const { masteredTopics, toggleTopic } = useProgress();
  const [activeSection, setActiveSection] = useState("");

  const { prev, next } = useMemo(() => {
    const i = topics.findIndex((t) => t.id === id);
    return { prev: i > 0 ? topics[i - 1] : null, next: i >= 0 && i < topics.length - 1 ? topics[i + 1] : null };
  }, [id]);

  useEffect(() => {
    setActiveSection(topic?.sections[0]?.id ?? "");
    window.scrollTo({ top: 0 });
  }, [topic]);

  if (!topic) {
    return (
      <div className="card p-10 text-center">
        <p className="display text-2xl font-semibold">Topic not found.</p>
        <Link to="/topics" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2 text-[14.5px] font-bold text-[#f7f3e8]">
          Back to all topics
        </Link>
      </div>
    );
  }

  const mastered = masteredTopics.includes(topic.id);
  const topicIndex = topics.findIndex((t) => t.id === topic.id);

  function goTo(sectionId: string) {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="animate-rise">
      <div className="mb-5 flex flex-wrap items-center gap-2 text-[13px] font-semibold text-muted">
        <Link to="/topics" className="inline-flex items-center gap-1 hover:text-forest">
          <Icon name="book" size={11} /> Topic notes
        </Link>
        <Icon name="chevron" size={10} className="text-line" />
        <span className="text-ink">{topic.title}</span>
      </div>

      <header className="relative mb-6 overflow-hidden rounded-2xl border border-line bg-surface p-5 sm:p-7">
        <div className="absolute right-0 top-0 h-36 w-36 translate-x-8 -translate-y-8 rounded-full bg-sage/60" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="neutral">Topic {String(topicIndex + 1).padStart(2, "0")}</Badge>
              <Badge tone={topic.priority === "Must-do" ? "forest" : topic.priority === "High" ? "gold" : "neutral"}>{topic.priority} priority</Badge>
              <Badge tone="neutral">{topic.expectedMarks}</Badge>
              <span className="inline-flex items-center gap-1 font-mono text-[12.5px] text-muted"><Icon name="clock" size={10} /> {topic.hours} h</span>
            </div>
            <div className="mt-4 flex items-start gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-forest text-[#f4f0e4]">
                <Icon name={icons[topic.id] ?? "book"} size={22} />
              </span>
              <div>
                <p className="text-[12.5px] font-extrabold uppercase tracking-[0.13em] text-gold">{topic.kicker}</p>
                <h1 className="display text-[2rem] font-semibold leading-[1.1] text-ink sm:text-[2.5rem]">{topic.title}</h1>
              </div>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{topic.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CheckButton active={mastered} onClick={() => toggleTopic(topic.id)} label="Mark topic mastered" activeLabel="Topic mastered" />
              <Link to="/questions" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-[14.5px] font-bold text-ink hover:border-forest/30">
                <Icon name="question" size={13} /> Practise this
              </Link>
            </div>
          </div>
          <div className="shrink-0 rounded-xl border border-[#d8dfcc] bg-sage/50 p-4 md:w-[230px]">
            <p className="mb-2 flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-forest">
              <Icon name="target" size={11} /> What the paper asks
            </p>
            <ul className="space-y-1.5">
              {topic.examFocus.map((f) => (
                <li key={f} className="flex gap-1.5 text-[13px] leading-relaxed text-forest/90">
                  <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-forest/50" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1fr_260px]">
        <div className="min-w-0 space-y-5">
          {topic.sections.map((section) => (
            <section key={section.id} id={section.id} className="card scroll-mt-24 p-5 sm:p-6">
              <div className="mb-4 flex items-start gap-3 border-b border-line-soft pb-3.5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-paper-deep font-mono text-[12.5px] font-bold text-forest">
                  {section.title.split(".")[0]}
                </span>
                <h2 className="display text-[1.35rem] font-semibold leading-tight text-ink">{section.title.replace(/^\d+\.\s*/, "")}</h2>
                <span className="ml-auto hidden shrink-0 text-[11.5px] font-bold uppercase tracking-[0.1em] text-muted sm:block">{topic.title}</span>
              </div>
              <Blocks blocks={section.blocks} />
            </section>
          ))}

          <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
            {prev ? (
              <Link to={`/topics/${prev.id}`} className="group flex items-center gap-2 text-[14px] font-bold text-ink">
                <Icon name="arrow" size={14} className="rotate-180 text-muted group-hover:text-forest" />
                <span>
                  <span className="block text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-muted">Previous</span>
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/topics/${next.id}`} className="group flex items-center gap-2 text-right text-[14px] font-bold text-ink">
                <span>
                  <span className="block text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-muted">Next topic</span>
                  {next.title}
                </span>
                <Icon name="arrow" size={14} className="text-muted group-hover:text-forest" />
              </Link>
            ) : (
              <Link to="/questions" className="inline-flex items-center gap-1.5 rounded-lg bg-forest px-3 py-2 text-[13.5px] font-bold text-[#f7f3e8]">
                Go to question bank <Icon name="arrow" size={12} />
              </Link>
            )}
          </div>
        </div>

        <aside className="no-print hidden xl:block">
          <div className="sticky top-24 space-y-3">
            <div className="rounded-xl border border-line bg-surface p-4">
              <p className="mb-2 text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-muted">On this page</p>
              <div className="space-y-0.5">
                {topic.sections.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(s.id)}
                    className={cn(
                      "block w-full rounded-md px-2 py-1.5 text-left text-[13.5px] leading-snug transition-colors",
                      activeSection === s.id ? "bg-sage font-bold text-forest" : "text-muted hover:bg-paper hover:text-ink"
                    )}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
              <div className="mt-3 border-t border-line-soft pt-3">
                <div className="flex items-center justify-between text-[12px] font-bold text-muted">
                  <span>Topic mastery</span>
                  <span className="font-mono text-forest">{mastered ? "100%" : "0%"}</span>
                </div>
                <div className="mt-1.5"><Meter value={mastered ? 100 : 0} /></div>
              </div>
            </div>

            <div className="rounded-xl border border-[#e3d3ab] bg-gold-soft/50 p-4">
              <p className="flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-[0.12em] text-[#7a5c20]">
                <Icon name="cap" size={11} /> Weak-student move
              </p>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[#6d521e]">
                Do not read this page twice. Read one section, close it, and write the method from memory. Then open the question bank and attempt the shortest question on this topic.
              </p>
            </div>

            <Link to="/paper" className="flex items-center gap-2 rounded-xl border border-line bg-surface p-3.5 transition-colors hover:border-forest/30">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-forest text-[#f4f0e4]"><Icon name="file" size={15} /></span>
              <span className="flex-1">
                <span className="block text-[13px] font-bold text-ink">See it in the paper</span>
                <span className="block text-[11.5px] text-muted">Full solved walkthrough</span>
              </span>
              <Icon name="arrow" size={13} className="text-muted" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
