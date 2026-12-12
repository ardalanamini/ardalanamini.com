import { component$, useStyles$ } from "@builder.io/qwik";
import { CONTACT, PROFILE } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import styles from "./dusk.css?inline";
import { ProfileSections } from "./profile";

export const VariantG = component$(() => {
  useStyles$(styles);

  return (
    <main class="dusk" id="content">
      <section class="horizon">
        <header>
          <a href="#top" aria-label={PROFILE.name}>
            <svg width="52" height="36" viewBox="0 0 52 36" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="m1 31 17-27 17 27M17 31 34 4l17 27M9 31 18 17l9 14M33 19l9 12" stroke-width="2" />
            </svg>
          </a>

          <nav aria-label="Portfolio">
            <a href="#story">My story</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#resume">Résumé</a>
          </nav>

          <a href={`mailto:${ CONTACT.email }`}>
            Contact
            <ArrowRightIcon class="diagonal" />
          </a>
        </header>

        <div class="enter">
          <h1>{PROFILE.name}</h1>
          <p>Software engineer</p>
        </div>

        <a class="story-link" href="#story">
          My story
          <ArrowRightIcon class="down" />
        </a>
      </section>

      <section id="story" class="wrap">
        <span class="portrait" role="img" aria-label={PROFILE.name} />

        <div>
          <h2>A little about me</h2>

          <p>
            I got my start writing software for HR teams in {PROFILE.careerStartYear}.
            Since then, I’ve worked on everything from payroll to payment processing.
            Most recently, I led the backend team at Xcoins.
          </p>

          <p>
            I also make tools for other developers. Foxify is my take on a web framework for Node.js.
          </p>
        </div>
      </section>

      <ProfileSections />
    </main>
  );
});
