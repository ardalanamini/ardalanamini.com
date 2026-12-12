import { component$, useSignal, useStyles$ } from "@builder.io/qwik";
import { PROFILE } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import styles from "./pass.css?inline";
import { ProfileSections } from "./profile";

export const VariantL = component$(() => {
  useStyles$(styles);
  const flipped = useSignal(false);

  return (
    <main class="pass" id="content">
      <section class="pass-studio">
        <div class="pass-meta">
          <span>{PROFILE.availability}</span>

          <a href="#contact">
            Get in touch
            <ArrowRightIcon class="diagonal" />
          </a>
        </div>

        <div class="pass-hanger">
          <div class="pass-strap" aria-hidden="true" />
          <div class="pass-metal" aria-hidden="true" />
          <h1 class="sr-only">{PROFILE.name}</h1>

          <button
            id="pass-flip"
            class="pass-card"
            aria-label={flipped.value ? "Show portrait" : "Read my introduction"}
            aria-pressed={flipped.value}
            aria-describedby={flipped.value ? "pass-story" : "pass-job"}
            onClick$={() => {
              flipped.value = !flipped.value;
            }}
          >
            <span class="pass-face" aria-hidden={flipped.value}>
              <span class="pass-photo" />
              <strong>{PROFILE.name}</strong>
              <span id="pass-job">Software Engineer</span>
              <span class="pass-code" />
            </span>

            <span class="pass-face pass-reverse" aria-hidden={!flipped.value}>
              <strong>Hi, I’m Ardalan.</strong>

              <span id="pass-story">
                I’ve been building backend software since {PROFILE.careerStartYear}. I’ve worked on everything
                from payroll to payments, most recently leading the backend team at Xcoins.
              </span>

              <span>These days my focus is distributed systems and cloud infrastructure.</span>
            </span>
          </button>

          <label class="pass-turn" for="pass-flip" aria-hidden="true">
            <svg width="38" height="24" viewBox="0 0 38 24" stroke="currentColor" stroke-width="1.5" fill="none">
              <path d="M36 2Q27 25 3 17m5-8-5 8 9 5" />
            </svg>
            Flip me
          </label>
        </div>

        <nav aria-label="Portfolio">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#stack">Tech stack</a>
          <a href="#resume">Résumé</a>
        </nav>
      </section>

      <ProfileSections />
    </main>
  );
});
