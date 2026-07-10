import Link from "next/link";
import { updates } from "@/lib/progress-data";
import { SiteNav, Footer } from "@/components/ui";

export default function Home() {
  const navLinks = updates.map((x) => ({
    href: `/updates/${x.slug}`,
    label: `PU${x.number}`,
  }));

  return (
    <>
      <SiteNav links={navLinks} />
      <main className="max-w-5xl mx-auto px-6">
        {/* HERO */}
        <header className="pt-20 pb-14">
          <p className="eyebrow reveal">Deception-in-Depth Honeynet · COMP7705</p>
          <h1
            className="display text-6xl md:text-8xl leading-[0.9] mt-5 reveal"
            style={{ animationDelay: "0.05s" }}
          >
            Progress Updates
          </h1>
          <p
            className="serif-it text-3xl md:text-4xl mt-4 reveal"
            style={{ color: "var(--moss)", animationDelay: "0.12s" }}
          >
            observing multi-stage attacker behaviour
          </p>
          <p
            className="max-w-2xl text-lg leading-8 mt-6 reveal"
            style={{ color: "var(--muted)", animationDelay: "0.18s" }}
          >
            Four milestones tracing a layered honeynet from concept to controlled
            experiment: literature and architecture, implementation, a controlled
            multi-stage walkthrough, and behavioural analysis — each backed by real
            captured statistics.
          </p>
        </header>

        <div className="rule-ink" />

        {/* UPDATE CARDS */}
        <section className="py-14 grid gap-5 md:grid-cols-2">
          {updates.map((u, i) => (
            <Link
              key={u.slug}
              href={`/updates/${u.slug}`}
              className="link-card p-7 reveal"
              style={{ animationDelay: `${0.05 * i}s` }}
            >
              <div className="flex items-baseline justify-between">
                <span className="metric text-5xl" style={{ color: "var(--cedar)" }}>
                  {u.number}
                </span>
                <span className="eyebrow">{u.status}</span>
              </div>
              <div className="rule my-5" />
              <p className="eyebrow" style={{ color: "var(--moss)" }}>
                {u.kicker}
              </p>
              <h2 className="display text-3xl mt-2">{u.title}</h2>
              <p className="mt-3 text-[15px] leading-7" style={{ color: "var(--muted)" }}>
                {u.lead}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {u.meta.map((m) => (
                  <span
                    key={m}
                    className="text-xs px-3 py-1 rounded-full"
                    style={{ background: "rgba(82,107,90,.12)", color: "var(--moss)", fontWeight: 700 }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </section>

        <Footer label="Direction A · Academic Editorial" />
      </main>
    </>
  );
}
