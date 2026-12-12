import { component$, useSignal, useStyles$ } from "@builder.io/qwik";
import { SECTIONS, TECH_STACK } from "~/content/home";
import styles from "./tech-stack.css?inline";

export const TechStack = component$(() => {
  useStyles$(styles);
  const listView = useSignal(false);

  return (
    <section class="chapter tech-guide" id="tech-stack">
      <div class="guide-heading">
        <h2>
          {SECTIONS.techStack.title}
          <span aria-hidden="true">.</span>
        </h2>

        <p>{SECTIONS.techStack.description}</p>

        <div role="group" aria-label="Tech stack layout">
          <button
            type="button"
            aria-label="Grid"
            aria-pressed={!listView.value}
            onClick$={() => {
              listView.value = false;
            }}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M1 1h8v8H1zM11 1h8v8h-8zM1 11h8v8H1zM11 11h8v8h-8z" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="List"
            aria-pressed={listView.value}
            onClick$={() => {
              listView.value = true;
            }}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M1 2h3v3H1zM7 2h12v3H7zM1 9h3v3H1zM7 9h12v3H7zM1 16h3v3H1zM7 16h12v3H7z" />
            </svg>
          </button>
        </div>
      </div>

      <dl class={listView.value ? "guide-list" : "guide-grid"}>
        {TECH_STACK.map(group => (
          <div key={group.name} data-icon={group.icon}>
            <dt>{group.name}</dt>

            <dd>
              <ul>
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
});
