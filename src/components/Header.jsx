import { profile } from "../data/content.js";

const nav = [
  ["Work", "#work"],
  ["Projects", "#projects"],
  ["Stack", "#stack"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#top" className="font-display text-lg font-semibold">
          {profile.name.split(" ").map((w) => w[0]).join("")}
          <span className="text-accent">.</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-5 text-sm md:gap-8">
            {nav.map(([label, href]) => (
              <li key={href} className={label === "Stack" ? "hidden sm:block" : ""}>
                <a href={href} className="text-muted transition-colors hover:text-ink">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
