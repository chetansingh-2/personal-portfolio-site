import { projects } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

// Image frame: shows your screenshot if `image` is set, otherwise a clean placeholder.
function Frame({ src, title }) {
  return (
    <div className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-paper-deep">
      {src ? (
        <img src={src} alt={`${title} screenshot`} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-1 text-muted">
          <span className="font-mono text-xs uppercase tracking-widest">Screenshot / diagram</span>
          <span className="text-xs">Drop an image into /public/images</span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="projects" label="Side projects" title="Smaller systems, built end to end.">
      <div className="grid gap-12 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal as="article" key={p.title} delay={i * 100}>
            <Frame src={p.image} title={p.title} />
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-muted">{p.kind}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold">{p.title}</h3>
            <p className="mt-3 text-muted">{p.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full bg-paper-deep px-3 py-1 font-mono text-xs">{s}</li>
              ))}
            </ul>
            <a href={p.href} className="mt-5 inline-block text-sm font-medium text-accent underline underline-offset-4 hover:no-underline">
              View on GitHub<span aria-hidden="true"> →</span>
              <span className="sr-only"> ({p.title})</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
