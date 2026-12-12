import { component$ } from "@builder.io/qwik";
import { SECTIONS, TECH_STACK } from "~/content/home";

export const TechStack = component$(() => (
  <section class="chapter" id="tech-stack">
    <div>
      <h2>{SECTIONS.techStack.title}</h2>
      <p>{SECTIONS.techStack.description}</p>
    </div>

    <dl>
      {TECH_STACK.map(group => (
        <div key={group.name}>
          <dt>{group.name}</dt>
          <dd>{group.items.join("  /  ")}</dd>
        </div>
      ))}
    </dl>
  </section>
));
