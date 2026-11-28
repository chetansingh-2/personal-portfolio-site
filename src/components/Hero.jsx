import { profile, metrics } from "../data/content.js";
import Reveal from "./Reveal.jsx";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-5 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
      <Reveal>
        <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
          <span className="pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          {profile.available}
        </p>
      </Reveal>

      <Reveal delay={80}>
        <h1 className="font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          {profile.headline[0]} <em className="font-normal text-accent">{profile.headline[1]}</em> {profile.headline[2]}
        </h1>
      </Reveal>

      <Reveal delay={160} className="mt-8 max-w-2xl">
        <p className="text-lg text-muted md:text-xl">{profile.intro}</p>
      </Reveal>

      <Reveal delay={240} className="mt-10 flex flex-wrap gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
        >
          Get in touch
        </a>
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            className="rounded-full border border-ink px-6 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            Download résumé
          </a>
        )}
      </Reveal>

      <dl className="mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
        {metrics.map((m, i) => (
          <Reveal key={m.value} delay={i * 100}>
            <dt className="font-display text-5xl font-semibold tracking-tight md:text-6xl">{m.value}</dt>
            <dd className="mt-2 max-w-[16rem] text-sm text-muted">{m.label}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
