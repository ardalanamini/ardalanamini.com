import { component$ } from "@builder.io/qwik";
import { CONTACT, PROFILE, SECTIONS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import { MailIcon } from "~/icons/mail";

export const Hero = component$(() => (
  <section class="study-scene">
    <div class="study-intro">
      <h1>
        <small>Hi, I’m</small>
        {" "}
        {PROFILE.name}
        <span>.</span>
      </h1>

      <p>{PROFILE.introduction}</p>

      <div>
        <a class="study-button" href="#connect">
          <MailIcon aria-hidden="true" />
          {CONTACT.emailLabel}
        </a>

        <a href="#resume">
          {SECTIONS.resume.title}
          <ArrowRightIcon class="down" aria-hidden="true" />
        </a>
      </div>
    </div>

    <nav class="study-map" aria-label="Explore my study">
      <a href="#projects">{SECTIONS.projects.title}</a>
      <a href="#experience">{SECTIONS.experience.title}</a>
      <a href="#tech-stack">{SECTIONS.techStack.title}</a>
    </nav>
  </section>
));
