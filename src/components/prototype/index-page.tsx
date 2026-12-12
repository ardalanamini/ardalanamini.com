import { component$, useSignal, useStyles$ } from "@builder.io/qwik";
import { EXPERIENCES, PROFILE, PROJECTS, SOCIAL_LINKS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import styles from "./index-page.css?inline";
import { ProfileSections } from "./profile";

export const VariantM = component$(() => {
  useStyles$(styles);
  const dark = useSignal(false);

  return (
    <main class={["personal-index", { evening: dark.value }]} id="content">
      <section class="index-column enter">
        <div class="index-byline">
          <span class="portrait" />

          <div>
            <h1>{PROFILE.name}</h1>
            <span>Software engineer</span>
          </div>

          <button
            aria-label="Dark mode"
            aria-pressed={dark.value}
            onClick$={() => {
              dark.value = !dark.value;
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
              {dark.value
                ? (
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                    </>
                  )
                : <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />}
            </svg>
          </button>
        </div>

        <p>
          I’ve been building backend systems since {PROFILE.careerStartYear}. I’ve worked on payroll at AdaKerja
          and led the backend team at Xcoins, a cryptocurrency exchange.
        </p>

        <p>
          I also write tools for developers. My projects include
          {" "}
          <a href={PROJECTS.find(project => project.title === "Foxify")?.link}>Foxify</a>
          , a web framework for Node.js, and a
          {" "}
          <a href={PROJECTS.find(project => project.title === "GitHub Automatic Changelog")?.link}>GitHub Action</a>
          {" "}
          that turns commit messages into release notes.
        </p>

        <nav aria-label="Site index">
          <a href="#experience">
            Experience
            <span>{EXPERIENCES.length} roles</span>
            <ArrowRightIcon class="down" />
          </a>

          <a href="#projects">
            Projects
            <span>{PROJECTS.length} repositories</span>
            <ArrowRightIcon class="down" />
          </a>

          <a href="#stack">
            Tech stack
            <span>Languages &amp; tools</span>
            <ArrowRightIcon class="down" />
          </a>

          <a href="#resume">
            Résumé
            <span>Full profile</span>
            <ArrowRightIcon class="down" />
          </a>
        </nav>

        <div class="index-links">
          <a href="#contact">Get in touch</a>

          {Object.values(SOCIAL_LINKS).map(link => (
            <a href={link.url} key={link.label}>
              {link.label}
              <ArrowRightIcon class="diagonal" />
            </a>
          ))}
        </div>
      </section>

      <ProfileSections />
    </main>
  );
});
