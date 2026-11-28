import Reveal from "./Reveal.jsx";

export default function Section({ id, label, title, children }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal className="mb-12 grid gap-3 md:grid-cols-[12rem_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{label}</p>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
