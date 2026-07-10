import Link from "next/link";
import { notFound } from "next/navigation";
import { updates, getUpdate } from "@/lib/progress-data";
import { SiteNav, StatGrid, SectionBlock, Footer } from "@/components/ui";

export function generateStaticParams() {
  return updates.map((u) => ({ slug: u.slug }));
}

export default async function UpdatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const u = getUpdate(slug);
  if (!u) notFound();

  const idx = updates.findIndex((x) => x.slug === slug);
  const prev = idx > 0 ? updates[idx - 1] : null;
  const next = idx < updates.length - 1 ? updates[idx + 1] : null;

  const navLinks = updates.map((x) => ({
    href: `/updates/${x.slug}`,
    label: `PU${x.number}`,
  }));

  return (
    <>
      <SiteNav links={navLinks} />
      <main className="max-w-5xl mx-auto px-6">
        {/* HERO */}
        <header className="pt-16 pb-14">
          <p className="eyebrow reveal">
            Progress Update {u.number} · {u.kicker}
          </p>
          <h1
            className="display text-6xl md:text-8xl leading-[0.9] mt-5 reveal"
            style={{ animationDelay: "0.05s" }}
          >
            {u.title}
          </h1>
          <p
            className="serif-it text-3xl md:text-4xl mt-4 reveal"
            style={{ color: "var(--moss)", animationDelay: "0.12s" }}
          >
            {u.subtitle}
          </p>
          <p
            className="max-w-2xl text-lg leading-8 mt-6 reveal"
            style={{ color: "var(--muted)", animationDelay: "0.18s" }}
          >
            {u.lead}
          </p>
          <div
            className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-sm reveal"
            style={{ color: "var(--muted)", animationDelay: "0.24s" }}
          >
            <span className="font-semibold" style={{ color: "var(--ink)" }}>
              {u.status}
            </span>
            <span>·</span>
            <span>{u.date}</span>
            {u.meta.map((m) => (
              <span key={m}>· {m}</span>
            ))}
          </div>
        </header>

        <div className="rule-ink" />

        {/* HEADLINE METRICS */}
        <section className="py-14">
          <p className="eyebrow mb-8">At a glance</p>
          <StatGrid items={u.headline} />
        </section>

        {/* SECTIONS */}
        {u.sections.map((s, i) => (
          <div key={i}>
            <div className="rule" />
            <div className="py-14">
              <SectionBlock section={s} />
            </div>
          </div>
        ))}

        {/* PREV / NEXT */}
        <div className="rule" />
        <nav className="py-10 flex justify-between gap-4">
          {prev ? (
            <Link href={`/updates/${prev.slug}`} className="pill">
              ← PU{prev.number} · {prev.kicker}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/updates/${next.slug}`} className="pill">
              PU{next.number} · {next.kicker} →
            </Link>
          ) : (
            <Link href="/" className="pill">
              All updates →
            </Link>
          )}
        </nav>

        <Footer label={`Progress Update ${u.number} · Direction A`} />
      </main>
    </>
  );
}
