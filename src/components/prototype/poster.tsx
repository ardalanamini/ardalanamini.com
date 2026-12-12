import { component$, useSignal, useStyles$ } from "@builder.io/qwik";
import { CONTACT, PROFILE, SOCIAL_LINKS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import styles from "./poster.css?inline";
import { ProfileSections } from "./profile";

const inks = {
  Apricot: "#ff673d",
  Lemon  : "#ffe455",
  Mint   : "#a7e2c6",
};

export const VariantD = component$(() => {
  useStyles$(styles);
  const paper = useSignal(inks.Apricot);

  return (
    <main id="content" class="poster" style={{ "--paper": paper.value }}>
      <section class="print-cover">
        <header>
          <div>
            <span aria-hidden="true" />
            Software engineer
          </div>

          <nav aria-label="About me">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#resume">Résumé ↓</a>
          </nav>
        </header>

        <h1 class="enter">{PROFILE.name}</h1>
        <div class="print-face" role="img" aria-label="Screen print of Ardalan" />

        <div class="print-bio">
          <p>
            I’ve been building software since {PROFILE.careerStartYear}. These days, I focus on distributed
            systems and infrastructure.
          </p>

          <a href={`mailto:${ CONTACT.email }`}>
            Say hello
            <ArrowRightIcon class="diagonal" />
          </a>
        </div>

        <div class="print-links">
          {Object.values(SOCIAL_LINKS).map(({ url, label }) => (
            <a key={label} href={url}>
              {label}
              <ArrowRightIcon class="diagonal" />
            </a>
          ))}
        </div>

        <div class="ink" role="group" aria-label="Paper color">
          {Object.entries(inks).map(([label, color]) => (
            <button
              key={label}
              aria-pressed={paper.value === color}
              aria-label={label}
              title={label}
              style={{ "--swatch": color }}
              onClick$={() => {
                paper.value = color;
              }}
            />
          ))}
        </div>
      </section>

      <ProfileSections />
    </main>
  );
});
