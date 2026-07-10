import Link from "next/link";
import type { Section, Stat, PathNode } from "@/lib/types";

// Prefix for static assets when deployed under a GitHub Pages subpath.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const LAYER_COLOR: Record<string, string> = {
  L1: "#8f4f2f",
  L2: "#526b5a",
  L3: "#13211f",
};

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-6">{children}</p>;
}

export function SiteNav({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="nav">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="eyebrow no-underline">
          Deception-in-Depth · COMP7705
        </Link>
        <nav className="hidden md:flex gap-1">
          {links.map((l) => (
            <a key={l.href} className="pill" href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function StatGrid({ items }: { items: Stat[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4">
      {items.map((s, i) => (
        <div
          key={s.label}
          className={`px-2 md:px-6 ${i > 1 ? "mt-8 md:mt-0" : ""} ${
            i < items.length - 1 ? "md:border-r" : ""
          }`}
          style={{ borderColor: "var(--line)" }}
        >
          <div className="metric text-5xl md:text-6xl" style={{ color: "var(--cedar)" }}>
            {s.value}
          </div>
          <div className="rule my-4" />
          <p className="font-bold">{s.label}</p>
          {s.caption && <p className="text-sm" style={{ color: "var(--muted)" }}>{s.caption}</p>}
        </div>
      ))}
    </div>
  );
}

export function PathStepper({ nodes }: { nodes: PathNode[] }) {
  return (
    <div className="card p-6 md:p-8 overflow-x-auto">
      <div className="flex items-start min-w-[640px]">
        {nodes.map((n, i) => (
          <div key={n.name} className="contents">
            <div className="flex flex-col items-center text-center gap-2 flex-1">
              <span className="dot" style={{ background: LAYER_COLOR[n.layer] }} />
              <span className="text-sm font-bold">{n.name}</span>
              <span className="text-xs" style={{ color: "var(--muted)" }}>
                {n.layer}
                {n.note ? ` · ${n.note}` : ""}
              </span>
            </div>
            {i < nodes.length - 1 && <div className="conn" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export function SectionBlock({ section }: { section: Section }) {
  if (section.type === "prose") {
    if (section.emphasis) {
      return (
        <section>
          <SectionLabel>{section.title}</SectionLabel>
          <div
            className="card p-7 md:p-9 space-y-4"
            style={{ borderLeft: "4px solid var(--cedar)" }}
          >
            {section.paragraphs.map((p, i) => (
              <p key={i} className="text-lg leading-8" style={{ color: "var(--ink)" }}>
                {p}
              </p>
            ))}
          </div>
        </section>
      );
    }
    return (
      <section>
        <SectionLabel>{section.title}</SectionLabel>
        <div className="max-w-3xl space-y-4">
          {section.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-8" style={{ color: "var(--muted)" }}>
              {p}
            </p>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "stats") {
    return (
      <section>
        <SectionLabel>{section.title}</SectionLabel>
        <StatGrid items={section.items} />
      </section>
    );
  }

  if (section.type === "path") {
    return (
      <section>
        <SectionLabel>{section.title}</SectionLabel>
        <PathStepper nodes={section.nodes} />
      </section>
    );
  }

  if (section.type === "detail") {
    return (
      <section>
        <SectionLabel>{section.title}</SectionLabel>
        {section.intro && (
          <p className="max-w-3xl text-lg leading-8 mb-8" style={{ color: "var(--muted)" }}>
            {section.intro}
          </p>
        )}
        <div className="space-y-5">
          {section.items.map((it, i) => (
            <article
              key={i}
              className="card p-6 md:p-7"
              style={{ borderLeft: "3px solid var(--moss)" }}
            >
              <div className="flex items-baseline gap-3 flex-wrap">
                <h3 className="display text-2xl">{it.title}</h3>
                {it.tag && (
                  <span
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={{ background: "rgba(143,79,47,.12)", color: "var(--cedar)", fontWeight: 800 }}
                  >
                    {it.tag}
                  </span>
                )}
              </div>
              <div className="mt-3 space-y-3 max-w-3xl">
                {it.body.map((p, j) => (
                  <p key={j} className="leading-7" style={{ color: "var(--muted)" }}>
                    {p}
                  </p>
                ))}
              </div>
              {it.figure && (
                <figure
                  className="mt-5 rounded-xl overflow-hidden"
                  style={{ border: "1px solid var(--line)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`${BASE}${it.figure.src}`} alt={it.figure.alt} loading="lazy" className="w-full block" />
                  <figcaption
                    className="px-4 py-2 text-sm"
                    style={{ color: "var(--muted)", borderTop: "1px solid var(--line)" }}
                  >
                    {it.figure.caption}
                  </figcaption>
                </figure>
              )}
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "figures") {
    return (
      <section>
        <SectionLabel>{section.title}</SectionLabel>
        {section.intro && (
          <p className="max-w-3xl text-lg leading-8 mb-8" style={{ color: "var(--muted)" }}>
            {section.intro}
          </p>
        )}
        <div className={`grid gap-5 ${section.cols === 1 ? "" : "md:grid-cols-2"}`}>
          {section.items.map((f, i) => (
            <figure key={i} className="card overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE}${f.src}`}
                alt={f.alt}
                loading="lazy"
                className="w-full block"
                style={{ borderBottom: "1px solid var(--line)" }}
              />
              <figcaption className="px-5 py-3 text-sm" style={{ color: "var(--muted)" }}>
                {f.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "arch") {
    const COLORS: Record<string, string> = { cedar: "#8f4f2f", moss: "#526b5a", ink: "#13211f" };
    return (
      <section>
        <SectionLabel>{section.title}</SectionLabel>
        {section.intro && (
          <p className="max-w-3xl text-lg leading-8 mb-8" style={{ color: "var(--muted)" }}>
            {section.intro}
          </p>
        )}
        <div className="space-y-3">
          {section.layers.map((l, i) => (
            <div
              key={i}
              className="card p-6"
              style={{ borderLeft: `6px solid ${COLORS[l.color]}` }}
            >
              <div className="flex items-baseline justify-between flex-wrap gap-2">
                <h3 className="display text-2xl">{l.label}</h3>
                <span className="eyebrow" style={{ color: COLORS[l.color] }}>
                  {l.tag}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {l.points.map((p, j) => (
                  <span
                    key={j}
                    className="text-sm px-3 py-1.5 rounded-full"
                    style={{ background: "rgba(19,33,31,.05)", border: "1px solid var(--line)" }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "cards") {
    return (
      <section>
        <SectionLabel>{section.title}</SectionLabel>
        <div className="grid gap-4 md:grid-cols-3">
          {section.items.map((c) => (
            <div key={c.title} className="card p-6">
              <h3 className="display text-xl">{c.title}</h3>
              <p className="mt-2 text-sm leading-6" style={{ color: "var(--muted)" }}>
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "list") {
    return (
      <section>
        <SectionLabel>{section.title}</SectionLabel>
        <ul className="card divide-y" style={{ borderColor: "var(--line)" }}>
          {section.items.map((it, i) => (
            <li
              key={i}
              className="px-5 py-3 text-[15px] leading-7"
              style={{ borderColor: "var(--line)", color: "var(--muted)" }}
            >
              {it}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  // table
  return (
    <section>
      <SectionLabel>{section.title}</SectionLabel>
      <div className="card overflow-x-auto">
        <table className="w-full text-[15px]">
          <thead>
            <tr>
              {section.head.map((h) => (
                <th
                  key={h}
                  className="text-left font-bold px-5 py-3 border-b eyebrow"
                  style={{ borderColor: "var(--line)", color: "var(--ink)" }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {section.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    className="px-5 py-3 border-b align-top"
                    style={{
                      borderColor: "var(--line)",
                      color: ci === 0 ? "var(--ink)" : "var(--muted)",
                      fontWeight: ci === 0 ? 600 : 400,
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {section.note && (
        <p className="text-sm mt-3" style={{ color: "var(--muted)" }}>
          {section.note}
        </p>
      )}
    </section>
  );
}

export function Footer({ label }: { label: string }) {
  return (
    <>
      <div className="rule-ink" />
      <footer className="py-10 flex flex-wrap justify-between gap-3 text-sm" style={{ color: "var(--muted)" }}>
        <span>Deception-in-Depth Honeynet — COMP7705</span>
        <span className="serif-it">{label}</span>
      </footer>
    </>
  );
}
