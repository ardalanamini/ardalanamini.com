import { component$, useStyles$ } from "@builder.io/qwik";
import { PROFILE, SOCIAL_LINKS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import { GithubIcon } from "~/icons/github";
import { LinkedInIcon } from "~/icons/linkedin";
import { MailIcon } from "~/icons/mail";
import { ProfileSections } from "./profile";
import styles from "./study.css?inline";

export const VariantJ = component$(() => {
  useStyles$(styles);

  return (
    <main class="study" id="content">
      <section class="study-cover wrap">
        <header>
          <a class="study-home" href="#top">
            <svg width="36" height="36" viewBox="0 0 18 18" shape-rendering="crispEdges" aria-hidden="true">
              <path fill="currentColor" d="M0 9h2V7h2V5h2V3h2V1h2v2h2v2h1V3h2v4h1v2h2v2h-2v6H2v-6H0Z" />
              <path fill="#f37435" d="M2 9h2V7h2V5h2V3h2v2h2v2h2v2h2v1h-3V8h-2V6H7v2H5v2H2Z" />
              <path fill="#ffcf72" d="M4 11h2V9h2V7h2v2h2v2h2v5h-4v-5H7v5H4Z" />
            </svg>
            Ardalan’s study
          </a>

          <nav aria-label="Find me online">
            <a href={SOCIAL_LINKS.github.url} aria-label="GitHub">
              <GithubIcon />
              <span>GitHub</span>
            </a>

            <a href={SOCIAL_LINKS.linkedin.url} aria-label="LinkedIn">
              <LinkedInIcon />
              <span>LinkedIn</span>
            </a>
          </nav>
        </header>

        <div class="study-scene enter">
          <div class="study-intro">
            <h1>
              <small>Hi, I’m</small>
              {PROFILE.name}
              <span>.</span>
            </h1>

            <p>
              I’m a software engineer. I’ve built backends for payroll and payments,
              and I make open-source tools for other developers.
            </p>

            <div>
              <a class="study-mail" href="#contact">
                <MailIcon />
                Say hello
              </a>

              <a href="#resume">
                Résumé
                <ArrowRightIcon class="down" />
              </a>
            </div>
          </div>

          <nav class="study-map" aria-label="Explore my study">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#stack">Tech stack</a>
          </nav>
        </div>
      </section>

      <ProfileSections />
    </main>
  );
});
