import { component$ } from "@builder.io/qwik";
import { PROJECTS, SECTIONS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";

export const Projects = component$(() => (
  <section class="chapter" id="projects">
    <div>
      <h2>{SECTIONS.projects.title}</h2>
      <p>{SECTIONS.projects.description}</p>
    </div>

    <ul>
      {PROJECTS.map(project => (
        <li key={project.title}>
          <a href={project.link} rel="noopener noreferrer" target="_blank">
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p class="skills">{project.tech.join(" · ")}</p>
            </div>

            <small>{project.metrics.join(" · ")}</small>
            <ArrowRightIcon class="diagonal" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  </section>
));
