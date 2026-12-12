import { component$, useStyles$ } from "@builder.io/qwik";
import { CONTACT, EXPERIENCE_SUMMARY, PROFILE, SECTIONS, SOCIAL_LINKS } from "~/content/home";
import styles from "./resume.css?inline";

export const Resume = component$(() => {
  useStyles$(styles);
  const [beforeName, ...remainingParts] = PROFILE.biography.split(PROFILE.name);

  return (
    <section class="chapter" id="resume">
      <div class="resume-copy">
        <div class="resume-heading">
          <h2>
            {SECTIONS.resume.title}
            <span aria-hidden="true">.</span>
          </h2>

          <span class="resume-status">{PROFILE.availability}</span>
        </div>

        <h3>{PROFILE.name}</h3>

        <p>
          {beforeName}
          {remainingParts.length > 0 && <strong>{PROFILE.name}</strong>}
          {remainingParts.join(PROFILE.name)}
        </p>

        <p>{EXPERIENCE_SUMMARY}</p>

        <ul class="skills">
          {PROFILE.skills.map(skill => <li key={skill}>{skill}</li>)}
        </ul>

        <div class="resume-links">
          <a href={`mailto:${ CONTACT.email }`}>{CONTACT.email}</a>

          {Object.values(SOCIAL_LINKS).map(link => (
            <a key={link.label} href={link.url} rel="noopener noreferrer" target="_blank">{link.label}</a>
          ))}
        </div>
      </div>

      <div class="desk-printer">
        <button type="button" onClick$={() => globalThis.print()}>
          <span class="study-button">
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM16 11h3" />
            </svg>
            Print or save PDF
          </span>
        </button>
      </div>
    </section>
  );
});
