import { component$, useSignal, useStyles$ } from "@builder.io/qwik";
import { PROFILE, SOCIAL_LINKS } from "~/content/home";
import styles from "./desktop.css?inline";
import { ProfileSections } from "./profile";

export const VariantF = component$(() => {
  useStyles$(styles);
  const night = useSignal(false);

  return (
    <main class="desktop" id="content">
      <section class={["desk-screen", { night: night.value }]}>
        <div class="desk-menu">
          <svg viewBox="0 0 16 16" width="24" height="24" aria-hidden="true">
            <path fill="currentColor" d="M1 1h14v12H9v1h3v1H4v-1h3v-1H1z" />
            <path fill="var(--paper)" d="M2 2h12v10H2z" />
            <path fill="currentColor" d="M5 4h1v3H5zm5 0h1v3h-1zM4 8h1v1H4zm7 0h1v1h-1zM5 9h6v1H5z" />
          </svg>

          <strong>Ardalan’s desktop</strong>
          <a href={SOCIAL_LINKS.github.url}>GitHub</a>
          <a href={SOCIAL_LINKS.linkedin.url}>LinkedIn</a>

          <button
            aria-pressed={night.value}
            onClick$={() => {
              night.value = !night.value;
            }}
          >
            Night mode
          </button>
        </div>

        <svg class="desk-landscape" viewBox="0 0 320 180" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <g id="desk-cloud">
              <path fill="#b6dddd" d="M0 0h58v2h-4v2H3V2H0z" />
              <path fill="#fffdec" d="M0 1v-3h5v-4h6v-2h7v-5h4v-3h5v-2h10v2h3v3h3v6h8v3h4v2h3v3z" />
            </g>

            <path id="desk-bird" d="M0 0h2v1h2v1h1V1h2V0h2v1H7v1H5v1H4V2H2V1H0z" />

            <pattern id="desk-grass" width="17" height="10" patternUnits="userSpaceOnUse">
              <path fill="#284b53" d="M3 4h1v1h1V3h1v2h1V4h1v1H7v1H4V5H3zm9 4h2v1h-2z" />
            </pattern>
          </defs>

          <g class="desk-clouds">
            <use href="#desk-cloud" x="-9" y="57" />
            <use href="#desk-cloud" x="267" y="42" />
            <use href="#desk-cloud" transform="translate(236 48) scale(.38)" />
            <use href="#desk-cloud" transform="translate(277 95) scale(.65)" />
            <use href="#desk-cloud" transform="translate(17 91) scale(.45)" />
          </g>

          <g fill="#162849">
            <use href="#desk-bird" x="56" y="32" />
            <use href="#desk-bird" x="43" y="27" />
            <use href="#desk-bird" x="49" y="36" />
          </g>

          <path
            fill="#6e90d8"
            d="M0 100h9v4h8v4h7v3h15v-3h6v-4h5v-3h8v-4h15v6h8v5h7v4h9v6h108
              v-8h10v-6h8v-3h9v-4h12v-4h10v4h6v4h9v4h12v4h13v-5h8v-4h9v-4h9v84H0z"
          />

          <path
            fill="#427e87"
            d="M0 119h16v-4h14v-4h12v4h17v3h11v5h18v4h88v-4h20v-5h17v-3h17v-3h22v5h21v-5h9v-3h11v-4h10v-2h17v77H0z"
          />

          <path
            fill="#7abb70"
            d="M0 123h25v2h20v4h21v3h24v4h20v2h80v-2h34v-4h27v-3h21v-3h23v-5h25v59H0z"
          />

          <path id="desk-bank" d="M0 141h18v3h26v3h28v4h23v3h114v-3h22v-3h24v-4h32v-4h33v40H0Z" />
          <use href="#desk-bank" fill="#4e9871" />
          <use href="#desk-bank" fill="url(#desk-grass)" opacity=".4" />
        </svg>

        <div class="desk-workspace">
          <div class="desk-window">
            <div class="desk-title">About me</div>

            <div class="desk-profile">
              <span class="portrait" role="img" aria-label={PROFILE.name} />

              <div>
                <p>Hi, I’m</p>
                <h1>{PROFILE.name}</h1>

                <p>
                  I’m a software engineer. Since {PROFILE.careerStartYear}, I’ve built backends for everything
                  from payroll systems to payment platforms.
                </p>

                <a href="#contact">Get in touch</a>
              </div>
            </div>
          </div>

          <nav aria-label="Desktop shortcuts">
            <a href="#experience">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3h10v4h5v1h1v13H1V8h1V7h5zm2 2v2h6V5z" fill-rule="evenodd" />
                <path fill="#f89052" d="M2 9h1V8h18v1h1v10H2z" />
                <path d="M2 13h20v1H2zm8-1h4v5h-4z" />
                <path fill="#ffdb48" d="M11 13h2v3h-2z" />
              </svg>

              <span>Experience</span>
            </a>

            <a href="#projects">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M1 4h9v1h1v1h10v4h3v3h-1v4h-1v4H0V5h1z" />
                <path fill="#edab42" d="M1 6h1V5h7v1h1v1h10v3H3v3H2v4H1z" />
                <path fill="#ffe877" d="M2 20v-3h1v-4h1v-2h19v2h-1v4h-1v3z" />
                <path fill="white" d="M4 11h19v1H4z" />
              </svg>

              <span>Projects</span>
            </a>

            <a href="#resume">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 1h12v2h2v2h2v18H4z" />
                <path fill="#fffef2" d="M5 2h10v4h4v16H5z" />
                <path fill="#507bea" d="M7 5h5v3H7zm0 6h10v1H7zm0 3h10v1H7zm0 3h7v1H7z" />
              </svg>

              <span>Résumé</span>
            </a>

            <a href="#stack">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 3h20v1h1v15h-9v1h5v2H5v-2h5v-1H1V4h1z" />
                <path fill="#fcf5dd" d="M2 4h20v14H2z" />
                <path d="M3 5h18v11H3z" />
                <path fill="#71fcc5" d="M5 7h2v1H5zm2 1h2v1H7zm2 1h2v1H9zm-2 1h2v1H7zm-2 1h2v1H5zm7 1h5v1h-5z" />
              </svg>

              <span>Tech stack</span>
            </a>
          </nav>
        </div>
      </section>

      <ProfileSections />
    </main>
  );
});
