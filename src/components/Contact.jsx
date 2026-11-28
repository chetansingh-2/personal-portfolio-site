import { useState } from "react";
import { profile } from "../data/content.js";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }

  return (
    <Section id="contact" label="Contact" title="Hiring for a data team? Let’s talk.">
      <Reveal>
        <a
          href={`mailto:${profile.email}`}
          className="break-all font-display text-2xl font-semibold text-accent underline decoration-1 underline-offset-8 hover:no-underline sm:text-4xl"
        >
          {profile.email}
        </a>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={copy}
            className="rounded-full border border-ink px-5 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            {copied ? "Copied ✓" : "Copy email"}
          </button>
          <span role="status" aria-live="polite" className="sr-only">{copied ? "Email copied" : ""}</span>
          {profile.resumeUrl && (
            <a href={profile.resumeUrl} className="text-sm font-medium underline underline-offset-4 hover:text-accent">
              Résumé (PDF)
            </a>
          )}
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {Object.entries(profile.links).map(([name, href]) => (
            <li key={name}>
              <a href={href} className="text-muted underline underline-offset-4 hover:text-ink">
                {name}<span aria-hidden="true"> ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
