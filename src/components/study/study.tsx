import { component$, useStyles$ } from "@builder.io/qwik";
import { Contact } from "~/components/contact/contact";
import { Experience } from "~/components/experience/experience";
import { Footer } from "~/components/footer/footer";
import { Header } from "~/components/header/header";
import { Hero } from "~/components/hero/hero";
import { Projects } from "~/components/projects/projects";
import { TechStack } from "~/components/tech-stack/tech-stack";
import { CONTACT, EXPERIENCE_SUMMARY, PROFILE, SECTIONS, SOCIAL_LINKS } from "~/content/home";
import styles from "./study.css?inline";

export const Study = component$(() => {
  useStyles$(styles);

  return (
    <div class="study" id="top">
      <a class="skip" href="#content">Skip to content</a>
      <Header />

      <main id="content">
        <Hero />

        <section class="chapter" id="resume">
          <div>
            <h2>{SECTIONS.resume.title}</h2>
            <p>{PROFILE.availability}</p>
          </div>

          <div>
            <h3>{PROFILE.name}</h3>
            <p>{PROFILE.biography}</p>
            <p>{EXPERIENCE_SUMMARY}</p>
            <p class="skills">{PROFILE.skills.join(" · ")}</p>

            <div class="resume-links">
              <a href={`mailto:${ CONTACT.email }`}>{CONTACT.email}</a>

              {Object.values(SOCIAL_LINKS).map(link => (
                <a key={link.label} href={link.url} rel="noopener noreferrer" target="_blank">{link.label}</a>
              ))}
            </div>

            <button class="study-button" type="button" onClick$={() => globalThis.print()}>Print or save PDF</button>
          </div>
        </section>

        <Projects />
        <Experience />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
});
