import { component$, useSignal, useStyles$ } from "@builder.io/qwik";
import { PROJECTS, SECTIONS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import styles from "./projects.css?inline";

export const Projects = component$(() => {
  useStyles$(styles);
  const query = useSignal("");
  const selected = useSignal(PROJECTS[0].title);
  const term = query.value.replaceAll(/[\s·]+/gu, " ").trim()
    .toLowerCase();
  const matches = PROJECTS.filter(({ title, description, tech, details }) => (
    [title, description, ...tech, ...details].join(" ").toLowerCase()
      .includes(term)
  ));
  const current = matches.find(project => project.title === selected.value) ?? matches.at(0);

  return (
    <section class="chapter project-browser" id="projects">
      <h2>
        {SECTIONS.projects.title}
        <span aria-hidden="true">.</span>
      </h2>

      <p>{SECTIONS.projects.description}</p>

      <div class="crt-case">
        <div class="crt-screen">
          <label class="crt-search">
            <span aria-hidden="true">&gt;_</span>

            <input
              aria-label="Find a project or technology"
              bind:value={query}
              placeholder="Project or technology"
              type="search"
            />

            <span>{matches.length}/{PROJECTS.length}</span>
          </label>

          <div class="crt-files">
            {current && (
              <div aria-label={SECTIONS.projects.title} class="crt-directory" role="group">
                {matches.map(({ title }) => (
                  <button
                    key={title}
                    aria-pressed={title === current.title}
                    type="button"
                    onClick$={() => {
                      selected.value = title;
                    }}
                  >
                    <svg aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 20 16">
                      <path d="M0 1h1V0h6v1h1v1h9v1h1v11H0z" fill="#e9953c" />
                      <path d="M2 3h13v1h1v6H2z" fill="#fff3bf" />
                      <path d="M0 15v-4h1V8h1V5h18v5h-1v3h-1v2h-1v1H1v-1z" fill="#b96631" />
                      <path d="M0 14v-3h1V8h1V5h18v2h-1v3h-1v3h-1v1z" fill="#ffc34c" />
                      <path d="M2 5h18v1H2z" fill="#ffdf87" />
                    </svg>

                    {title}
                  </button>
                ))}
              </div>
            )}

            <div class="crt-record" aria-live="polite">
              {!current && <p class="empty">No matching projects. Try a different name or technology.</p>}

              {/* Keep all repositories in the HTML so printing is independent of the filter. */}
              {PROJECTS.map(project => (
                <article key={project.title} class={{ selected: project.title === current?.title }}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p class="crt-tools">{project.tech.join(" · ")}</p>
                  <small>{project.details.join(" · ")}</small>

                  <a
                    class="crt-link"
                    href={project.link}
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label={`View repository for ${ project.title }`}
                  >
                    View repository
                    <ArrowRightIcon class="diagonal" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div class="crt-bezel">
          <i />
          {SECTIONS.projects.bezelLabel}
          <b />
        </div>
      </div>
    </section>
  );
});
