import { component$, useStyles$ } from "@builder.io/qwik";
import { PROFILE } from "~/content/home";
import styles from "./book.css?inline";
import { ProfileSections } from "./profile";

const chapters = [
  ["experience", "My experience", "M2 8 22 7 21 20 3 21Z M8 7 9 4 15 4 16 7 M2 12Q12 16 22 11 M11 13l.3 3 2-.2V13"],
  ["projects", "Projects", "M3 7 12 2 21 7 21 17 12 22 3 17Z M3 7 12 12 21 7 M12 12v10 M8 5l9 5v4"],
  ["stack", "My tools", "M3 4 21 3 20 17 3 18Z M8 22l8-.5 M12 18v3 M7 8l3 2-3 3 M12 13l5-.5"],
  ["resume", "Résumé", "M5 3 15 2 20 7 19 22 4 21Z M15 2 14 8 20 7 M8 11l8-.4 M8 14l8-.1 M8 17l5 .1"],
  ["contact", "Get in touch", "M2 6 22 5 21 19 3 20Z M2 6 12 14 22 5 M3 20l6-8 M21 19l-6-8"],
];

export const VariantI = component$(() => {
  useStyles$(styles);

  return (
    <main class="book" id="content">
      <section class="book-desk">
        <div class="book-pages">
          <div class="book-person">
            <div class="book-snapshot">
              <svg viewBox="0 0 360 208" aria-hidden="true">
                <path d="M36 97l-9-26 M48 98l1-15 M27 108l-18-8 M34 119l-10 2" />
                <path d="M69 165l3 13 12 1-11 5-1 13-5-12-10-1 9-6z M42 152l2 13 M37 160l12-3" />
                <path d="M283 41l5 31 M304 36l3 35 M285 58l21-6 M318 47l3 20 M315 39l1 1 M328 29l6 24 M337 61l.5 1" />
                <path d="M313 82q14 52-35 62l12-14 M278 144l21 3" />
              </svg>

              <div role="img" aria-label={PROFILE.name} />
            </div>

            <h1>
              {PROFILE.name}

              <svg viewBox="0 0 320 15" aria-hidden="true">
                <path d="M5 12Q128 -1 314 7 M143 10q77-4 149 1" />
              </svg>
            </h1>

            <p>
              I’ve been a software engineer since {PROFILE.careerStartYear}. I started with HR software
              and went on to lead the backend team at Xcoins.
            </p>
          </div>

          <nav aria-label="Notebook chapters">
            <svg class="book-plane" viewBox="0 0 152 92" aria-hidden="true">
              <path stroke-dasharray="4 5" d="M3 72C52 92 75 50 42 47S36 113 100 47" />
              <path d="M82 39 146 8 125 66 108 50 98 58 101 44Z M101 44l45-36-38 42 M108 50l-7-6" />
            </svg>

            <h2>Contents</h2>

            {chapters.map(([section, label, icon], index) => (
              <a key={section} href={`#${ section }`}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={icon} />
                </svg>

                <span>{label}</span>
                <i aria-hidden="true" />
                <small aria-hidden="true">0{index + 1}</small>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <ProfileSections />
    </main>
  );
});
