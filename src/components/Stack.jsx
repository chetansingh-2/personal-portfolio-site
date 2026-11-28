import { skills, education } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

export default function Stack() {
  return (
    <Section id="stack" label="Toolkit" title="What I reach for.">
      <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((g) => (
          <Reveal key={g.group}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">{g.group}</h3>
            <p className="mt-2 text-lg">{g.items.join(" · ")}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-14 border-t border-line pt-8">
        <h3 className="font-mono text-xs uppercase tracking-widest text-muted">Education</h3>
        <p className="mt-2 font-display text-xl font-semibold">{education.school}</p>
        <p className="text-muted">{education.degree} · {education.period} · {education.note}</p>
      </Reveal>
    </Section>
  );
}
