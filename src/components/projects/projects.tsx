import { component$, useSignal } from "@builder.io/qwik";
import { PROJECTS, SECTIONS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";

export const Projects = component$(() => {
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
    <section id="projects" class="chapter screen:wrap-anywhere screen:py-[clamp(56px,7vw,120px)] print:order-1">
      <h2>
        {SECTIONS.projects.title}
        <span aria-hidden="true">.</span>
      </h2>

      <p class="section-description mb-[clamp(24px,3vw,46px)]">{SECTIONS.projects.description}</p>

      <div
        class="crt-case group/crt [--crt-gap:clamp(16px,3vw,50px)] screen:rounded-[22px] screen:border-3
          screen:bg-[linear-gradient(125deg,#ffe5b1,#eac283_70%,#edca8f)] screen:p-[clamp(14px,2.4vw,38px)]
          screen:pb-0 screen:shadow-case"
      >
        <div
          class="screen:monitor-glass screen:relative screen:rounded-[20px] screen:border-6 screen:border-[#382918]
            screen:bg-[radial-gradient(ellipse_at_43%_34%,#19412e,#0e291f_85%)] screen:p-(--crt-gap) screen:pt-3
            screen:shadow-glass screen:font-mono
            screen:text-[clamp(15px,1.25vw,18px)] screen:leading-[1.6] screen:tracking-[-.025em]
            screen:text-[#cee9d2] screen:text-shadow-[0_0_8px_#4aff7b44]"
        >
          <label
            class="mb-(--crt-gap) flex items-center gap-3 border-b border-crt-line text-crt-bright
              focus-within:border-crt-bright no-script:hidden print:hidden"
          >
            <span aria-hidden="true">&gt;_</span>

            <input
              aria-label="Find a project or technology"
              bind:value={query}
              class="min-w-0 flex-1 py-3.5 text-[max(16px,1em)] scheme-dark outline-none outline-current
                placeholder:text-[#a3c5aa] narrow-crt:placeholder:text-[14px]"
              placeholder="Project or technology"
              type="search"
            />

            <span class="narrow-crt:hidden">{matches.length}/{PROJECTS.length}</span>
          </label>

          <div class="screen:flex screen:min-h-[18em] screen:gap-(--crt-gap) stack-crt:flex-col">
            {current && (
              <div
                aria-label={SECTIONS.projects.title}
                class="grid flex-[0_0_32%] content-start gap-1.5 border-r border-crt-line pr-(--crt-gap)
                  stack-crt:basis-auto stack-crt:grid-cols-2 stack-crt:border-r-0 stack-crt:border-b stack-crt:pr-0
                  stack-crt:pb-(--crt-gap) narrow-crt:grid-cols-[100%] narrow-crt:gap-0 no-script:hidden
                  print:hidden"
                role="group"
              >
                {matches.map(({ title }) => (
                  <button
                    key={title}
                    aria-pressed={title === current.title}
                    class="group/folder flex items-center gap-[.85em] p-[.75em] text-left leading-[1.35]
                      text-crt-bright hover:bg-[#a2ffb41f] hover:text-white focus-visible:outline-2
                      focus-visible:outline-offset-1 focus-visible:outline-crt-gold aria-pressed:bg-crt-bright
                      aria-pressed:text-[#10281f] stack-crt:min-h-11 stack-crt:gap-2 stack-crt:p-1.5
                      stack-crt:text-[14px] stack-crt:last:odd:col-span-full"
                    type="button"
                    onClick$={() => {
                      selected.value = title;
                    }}
                  >
                    <svg
                      aria-hidden="true"
                      class="w-[1.65em] flex-none crt-on:group-aria-pressed/folder:origin-[50%_90%]
                        crt-on:group-aria-pressed/folder:animate-hop"
                      shape-rendering="crispEdges"
                      viewBox="0 0 20 16"
                    >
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

            <div class="min-w-0 flex-1" aria-live="polite">
              {!current && <p class="print:hidden">No matching projects. Try a different name or technology.</p>}

              {/* Keep all repositories in the HTML so printing is independent of the filter. */}
              {PROJECTS.map(project => (
                <article
                  key={project.title}
                  class={[
                    "flex screen:flex-col screen:items-start print:flex-wrap print:items-baseline",
                    "print:gap-x-[10pt] print:break-inside-avoid print:py-[2pt]",
                    project.title === current?.title
                      ? "crt-on:animate-scan"
                      : "screen:hidden no-script:mt-[2em] no-script:flex",
                  ]}
                >
                  <h3
                    class="screen:my-[.32em] screen:text-[clamp(26px,3vw,48px)] screen:leading-[1.15] font-bold
                      screen:tracking-[-.04em] screen:text-crt-bright narrow-crt:text-[min(7vw,26px)] print:mr-auto"
                  >
                    {project.title}
                  </h3>

                  <p class="print:order-1 print:basis-full">{project.description}</p>

                  <p
                    class="screen:mt-[1.4em] screen:text-[.92em] screen:text-crt-bright print:text-[9pt]
                      print:text-[#444]"
                  >
                    {project.tech.join(" · ")}
                  </p>

                  <small
                    class="screen:-order-1 screen:text-[.92em] screen:text-crt-gold narrow-crt:text-[12px]
                      print:text-[9pt] print:text-[#444]"
                  >
                    {project.details.join(" · ")}
                  </small>

                  <a
                    class="screen:mt-[1.1em] screen:inline-flex screen:min-h-11 screen:items-center
                      screen:gap-[.6em] screen:font-semibold screen:text-crt-gold underline
                      screen:underline-offset-[.3em] screen:hover:text-white screen:focus-visible:text-white
                      screen:focus-visible:outline-crt-gold print:text-[9pt] print:text-[#444]"
                    href={project.link}
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label={`View repository for ${ project.title }`}
                  >
                    View repository
                    <ArrowRightIcon class="flex-none text-[1.2em] *:origin-center *:-rotate-45" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div
          class="flex items-center gap-[18px] px-2 pt-4 pb-[18px] font-mono text-[12px] leading-[1.2] font-semibold
            text-[#72492b] text-shadow-[0_1px_#feefc3] after:size-[13px] after:border-3 after:border-ink
            after:bg-[#89fe91] after:shadow-[inset_0_2px_#d3ffcb,0_2px_#fff0cb] narrow-crt:gap-3
            narrow-crt:text-[11px] narrow-crt:after:flex-none
            motion-safe:group-data-[entrance=shown]/crt:after:animate-led print:hidden"
        >
          <i
            class="h-3.5 w-12 bg-[linear-gradient(110deg,#e15224_32%,#ffae27_32%_64%,#438563_64%)]
              shadow-[0_2px_#fff0cb,0_-2px_#875b31]"
          />

          {SECTIONS.projects.bezelLabel}

          <b
            class="ml-auto h-[18px] w-[26%] max-w-60 narrow-crt:hidden
              bg-[repeating-linear-gradient(90deg,#513724_0_4px,#ffe1aa_4px_6px,transparent_6px_10px)]"
          />
        </div>
      </div>
    </section>
  );
});
