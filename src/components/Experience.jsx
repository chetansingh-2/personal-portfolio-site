import { experience } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

export default function Experience() {
  return (
    <Section id="work" label="Experience" title="Where I’ve built things that run every day.">
      <ol className="space-y-14">
        {experience.map((job) => (
          <Reveal as="li" key={job.company} className="grid gap-4 md:grid-cols-[12rem_1fr] md:gap-8">
            <div>
              <p className="font-mono text-xs text-muted">{job.period}</p>
              <p className="mt-1 text-sm text-muted">{job.place}</p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-semibold">{job.company}</h3>
              <p className="text-muted">{job.role}</p>
              <ul className="mt-5 space-y-3">
                {job.points.map((p) => (
                  <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-accent">
                    {p}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                {job.stack.map((s) => (
                  <li key={s} className="rounded-full bg-paper-deep px-3 py-1 font-mono text-xs">{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
