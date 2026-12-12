import { component$, useStyles$ } from "@builder.io/qwik";
import { PROFILE } from "~/content/home";
import styles from "./orbit.css?inline";
import { ProfileSections } from "./profile";

// An astronomical chart with Ardalan at the centre and each link on the same orbit.
export const VariantE = component$(() => {
  useStyles$(styles);

  return (
    <main class="orbit" id="content">
      <section class="orbit-view">
        <div class="orbit-chart">
          <svg class="orbit-lines" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="500" cy="500" rx="476" ry="456" stroke-dasharray="1 5" />
            <ellipse cx="500" cy="500" rx="420" ry="380" />
            <ellipse cx="500" cy="500" rx="358" ry="318" stroke-dasharray="4 8" />
            <path d="M18 500h16m40 0h12m828 0h12m40 0h16M500 32v24m0 888v24" />
          </svg>

          <svg class="orbit-pole" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
            <path d="M20 0 23 16 38 20 23 24 20 40 17 24 2 20 17 16Z" />
            <path d="m9 9 22 22m0-22L9 31" stroke="currentColor" />

            <defs>
              <pattern
                id="orbit-shade"
                width="3"
                height="3"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(36)"
              >
                <path d="M0 0v3" stroke="currentColor" />
              </pattern>
            </defs>
          </svg>

          <div class="orbit-person enter">
            <span class="portrait" role="img" aria-label={PROFILE.name} />
            <h1>{PROFILE.name}</h1>
            <p>I’m a software engineer working on distributed systems and open-source tools for developers.</p>
          </div>

          <nav aria-label="Explore my site">
            <a href="#projects">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <g transform="rotate(-25 50 50)">
                  <circle cx="50" cy="50" r="30" fill="#dc7147" />
                  <path d="M29 29A30 30 0 1 0 71 71Q30 83 29 29Z" fill="url(#orbit-shade)" stroke="none" />
                  <path d="M23 37q27 9 54 0M21 42q29 10 58 0M23 63q27 9 54 0" />
                  <path d="M21 43C-67 63 167 63 79 43v4C146 58-46 58 21 47Z" fill="var(--paper)" />
                </g>
              </svg>
              Projects
            </a>

            <a href="#experience">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <g transform="rotate(12 50 50)">
                  <circle cx="50" cy="50" r="34" fill="#97bfad" />
                  <path d="M25 27q19 23 56 10M18 38q26 27 66 11M16 50q26 26 67 7M19 63q28 20 60 5" />
                  <path d="M16 44q28 27 68 10l-2 6Q45 77 16 50Z" fill="currentColor" />
                  <path d="M25 27A34 34 0 0 0 80 66Q37 89 25 27" fill="url(#orbit-shade)" stroke="none" />
                  <ellipse cx="62" cy="58" rx="8" ry="5" fill="var(--paper)" />
                </g>
              </svg>
              Experience
            </a>

            <a href="#stack">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="27" fill="#839cba" />
                <path d="M43 24a27 27 0 0 0 26 45Q37 75 43 24" fill="url(#orbit-shade)" />
                <circle cx="77" cy="23" r="6" fill="var(--paper)" />
                <circle cx="17" cy="65" r="4" fill="currentColor" />
                <path d="M67 14a40 40 0 0 0-55 47M79 78a40 40 0 0 0 5-49" stroke-dasharray="2 4" />
              </svg>
              Tech stack
            </a>

            <a href="#resume">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="30" fill="#edc77e" />
                <path d="M51 20a30 30 0 1 0 22 49Q44 77 51 20" fill="url(#orbit-shade)" />
                <circle cx="58" cy="39" r="7" />
                <circle cx="64" cy="56" r="3" />
                <circle cx="39" cy="61" r="6" />
                <circle cx="34" cy="42" r="3" />
              </svg>
              Résumé
            </a>

            <a href="#contact">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="32" stroke-width="12" stroke-dasharray="1.5 4.78" />
                <circle cx="50" cy="50" r="22" fill="#ef955a" />
                <path d="M33 36a22 22 0 0 0 34 28Q32 71 33 36" fill="url(#orbit-shade)" stroke="none" />
              </svg>
              Contact
            </a>
          </nav>
        </div>
      </section>

      <ProfileSections />
    </main>
  );
});
