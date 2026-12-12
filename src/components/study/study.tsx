import { component$, useStyles$ } from "@builder.io/qwik";
import { Contact } from "~/components/contact/contact";
import { Experience } from "~/components/experience/experience";
import { Footer } from "~/components/footer/footer";
import { Header } from "~/components/header/header";
import { Hero } from "~/components/hero/hero";
import { Projects } from "~/components/projects/projects";
import { Resume } from "~/components/resume/resume";
import { TechStack } from "~/components/tech-stack/tech-stack";
import styles from "./study.css?inline";

export const Study = component$(() => {
  useStyles$(styles);

  return (
    <div class="study" id="top">
      <a class="skip" href="#content">Skip to content</a>
      <Header />

      <main id="content">
        <Hero />
        <Resume />
        <Projects />
        <Experience />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
});
