import { component$, useStyles$ } from "@builder.io/qwik";
import { PROFILE } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import styles from "./letter.css?inline";
import { ProfileSections } from "./profile";

export const VariantH = component$(() => {
  useStyles$(styles);

  return (
    <main class="letter" id="content">
      <article class="stationery">
        <div class="sender">
          <h1>
            <i>Hello, I’m</i>
            {PROFILE.name}
          </h1>

          <div class="postage" aria-hidden="true">
            <span class="portrait" />
            <span>Par avion</span>

            <svg viewBox="0 0 200 100" fill="none" stroke="currentColor" stroke-width="1.6">
              <circle cx="149" cy="50" r="46" />
              <circle cx="149" cy="50" r="40" />
              <path d="M134 41h30v19h-30z M134 41l15 12 15-12 M134 60l10-11 M164 60l-10-11" />
              <path d="M122 33h54 M122 68h54 M138 75h22 M138 26h22" />
              <path d="M1 33q16-10 32 0t32 0t32 0 M1 45q16-10 32 0t32 0t32 0" />
              <path d="M1 57q16-10 32 0t32 0t32 0 M1 69q16-10 32 0t32 0t32 0" />
            </svg>
          </div>
        </div>

        <p>
          I’m a software engineer working on distributed systems. I started out building HR software
          in {PROFILE.careerStartYear} and most recently led the backend team at Xcoins.
        </p>

        <p>
          You can browse my
          {" "}
          <a href="#projects">projects</a>
          , see
          {" "}
          <a href="#stack">the tools I use</a>
          , or read about
          {" "}
          <a href="#experience">my experience</a>
          . For the short version, here’s
          {" "}
          <a href="#resume">my résumé</a>
          .
        </p>

        <div class="signoff">
          <div>
            Thanks for stopping by,
            <svg viewBox="0 0 210 66" fill="none" stroke="currentColor" aria-label="Ardalan" role="img">
              <path d="M5 56C55-11 51-3 43 21S26 62 37 53M7 39Q37 34 61 33" />
              <path d="M44 50Q51 42 57 31L52 47Q64 26 66 34T76 35" />
              <path d="M84 35C81 27 63 50 72 48S110-2 95 11C88 17 74 53 86 44" />
              <path d="M103 34C103 26 82 47 92 45L105 32Q96 52 115 32C150-11 123-4 111 35Q105 52 126 33" />
              <path d="M139 31C139 24 118 44 128 42L141 29Q130 52 153 27L148 42Q172 15 164 33T197 24" />
              <path d="M51 60Q103 47 201 47" stroke-width="1.5" />
            </svg>
          </div>

          <a href="#contact">
            Write back
            <ArrowRightIcon class="diagonal" />
          </a>
        </div>
      </article>

      <ProfileSections />
    </main>
  );
});
