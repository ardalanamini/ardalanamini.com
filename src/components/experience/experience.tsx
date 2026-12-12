import { component$ } from "@builder.io/qwik";
import { EXPERIENCES, SECTIONS } from "~/content/home";

export const Experience = component$(() => (
  <section class="chapter" id="experience">
    <div>
      <h2>{SECTIONS.experience.title}</h2>
      <p>{SECTIONS.experience.description}</p>
    </div>

    <div>
      {EXPERIENCES.map((job, index) => (
        <details key={job.company} open={index === 0}>
          <summary>
            <span>
              <strong>{job.company}</strong>
              {job.role}
            </span>

            <small>{job.period}</small>
          </summary>

          <div>
            <p>{job.description}</p>
            <p class="skills">{job.achievements.join(" · ")}</p>
          </div>
        </details>
      ))}
    </div>
  </section>
));
