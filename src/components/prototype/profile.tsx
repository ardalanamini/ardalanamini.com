import { component$, useStyles$ } from "@builder.io/qwik";
import { CONTACT, PROFILE, SOCIAL_LINKS } from "~/content/home";
import styles from "./profile.css?inline";
import { Background, Projects } from "./variants";

// The same portfolio follows each introduction so the comparison uses Ardalan’s real work.
export const ProfileSections = component$(() => {
  useStyles$(styles);

  return (
    <article id="resume">
      <section class="block-inner">
        <h2>Résumé</h2>

        <div>
          <h3>{PROFILE.name}</h3>
          <p>Software engineer specializing in distributed systems and cloud infrastructure.</p>

          <div class="resume-links">
            <a href={`mailto:${ CONTACT.email }`}>{CONTACT.email}</a>
            <a href={SOCIAL_LINKS.github.url}>GitHub</a>
            <a href={SOCIAL_LINKS.linkedin.url}>LinkedIn</a>
          </div>

          <button class="action" onClick$={() => globalThis.print()}>Print or save PDF</button>
        </div>
      </section>

      <section class="block-inner" id="projects">
        <h2>Projects</h2>
        <Projects />
      </section>

      <Background />
      <a class="return-link" href="#top">Back to top ↑</a>
    </article>
  );
});
