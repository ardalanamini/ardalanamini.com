import { component$, useSignal } from "@builder.io/qwik";
import { EXPERIENCES, SECTIONS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";

const markers = {
  coin: [
    "#ffb633",
    "M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2z",
    "M5 2h6v1H5zM3 4h2v1H3zM2 5h1v6H2z",
    "M7 3h2v1h2v2H7v1h4v5H9v1H7v-1H5v-2h4V9H5V4h2z",
  ],
  calendar: [
    "#f17d47",
    "M1 3h14v11H1zM4 2h1v2H4zM11 2h1v2h-1z",
    "M2 6h12v7H2z",
    "M4 7h2v2H4zM7 7h2v2H7zM10 7h2v2h-2zM4 10h2v2H4zM7 10h2v2H7z",
  ],
  camera: [
    "#8fb7b3",
    "M1 5h1V4h3V2h6v2h3v1h1v8H1z",
    "M2 5h3v1H2zM6 6h4v1h1v4h-1v1H6v-1H5V7h1z",
    "M7 7h2v1h1v2H9v1H7v-1H6V8h1zM12 5h2v2h-2z",
  ],
  briefcase: [
    "#cc7748",
    "M1 5h4V2h6v3h4v9H1zM6 3v2h4V3z",
    "M2 6h12v1H2zM7 8h2v3H7z",
    "M1 8h6v1H1zM9 8h6v1H9zM3 11h1v3H3zM12 11h1v3h-1z",
  ],
  folder: [
    "#ffc75e",
    "M1 3h6v1h1v1h7v9H1z",
    "M3 5h4v1h6v2H3z",
    "M1 7h14v1H1zM9 10h4v1H9z",
  ],
} as const;

export const Experience = component$(() => {
  const oldestFirst = useSignal(false);
  const roles = oldestFirst.value ? EXPERIENCES.toReversed() : EXPERIENCES;

  return (
    <section
      id="experience"
      class="chapter timeline screen:grid screen:wrap-anywhere grid-cols-[minmax(min-content,30%)_minmax(0,1fr)]
        gap-x-[2%] gap-y-8 screen:py-[clamp(56px,7vw,120px)] short-timeline:grid-cols-[100%] [--marker-size:48px]
        phone:[--marker-size:32px]"
    >
      <div class="screen:sticky top-[52px] self-start short-timeline:static">
        <h2>
          {SECTIONS.experience.title}
          <span aria-hidden="true">.</span>
        </h2>

        <p class="section-description max-w-[62ch]">{SECTIONS.experience.description}</p>

        <button
          aria-live="polite"
          class="mt-5 flex min-h-11 items-center gap-2.5 font-mono text-[14px] leading-[normal] font-semibold
            no-script:hidden print:hidden"
          type="button"
          title={oldestFirst.value ? "Show newest first" : "Show oldest first"}
          onClick$={() => {
            oldestFirst.value = !oldestFirst.value;
          }}
        >
          <ArrowRightIcon
            aria-hidden="true"
            class={[
              "size-5 bg-gold text-ink motion-safe:[transition:rotate_.32s_var(--ease-settle)]",
              oldestFirst.value ? "-rotate-90" : "rotate-90",
            ]}
          />

          {oldestFirst.value ? "Oldest first" : "Newest first"}
        </button>
      </div>

      <ol class={oldestFirst.value ? "print:flex print:flex-col-reverse" : ""}>
        {roles.map((job) => {
          const [color, shape, light, detail] = markers[job.marker];

          return (
            <li
              key={job.company}
              class="group/role relative screen:pl-[calc(var(--marker-size)+clamp(16px,2.5vw,44px))]
                screen:not-last:pb-[clamp(36px,4vw,64px)] screen:not-last:timeline-trail
                screen:motion-safe:data-[entrance=waiting]:opacity-0 entering:not-last:before:animate-draw
                print:break-inside-avoid print:py-[2pt]"
            >
              <svg
                class="absolute top-0.5 left-0 size-(--marker-size) role-entering:animate-marker"
                viewBox="0 0 16 16"
                shape-rendering="crispEdges"
                aria-hidden="true"
              >
                <path stroke="currentColor" stroke-width="2" d={shape} />
                <path fill={color} d={shape} />
                <path fill="#fff7cf" d={light} />
                <path fill="currentColor" d={detail} />
              </svg>

              <div
                class="role-entering:animate-slide print:flex print:flex-wrap print:items-baseline
                  print:gap-x-[8pt]"
              >
                <small
                  class="screen:mb-1 screen:block screen:font-mono screen:text-[14px] screen:font-medium
                    screen:tracking-[-.03em] screen:text-muted print:order-1 print:ml-auto print:text-[8pt]
                    print:whitespace-nowrap"
                >
                  {job.period}

                  {job.location && (
                    <span class="before:content-['_·_'] split-date:block split-date:before:content-none">
                      {job.location}
                    </span>
                  )}
                </small>

                <h3
                  class="screen:font-serif screen:text-[clamp(32px,3vw,46px)] screen:leading-[1.05] font-bold
                    screen:tracking-[-.045em]"
                >
                  {job.company}
                </h3>

                <strong class="screen:mt-2 screen:block screen:font-semibold print:font-normal">{job.role}</strong>
              </div>

              {job.description.map(line => <p key={line} class="role-description screen:text-muted">{line}</p>)}

              <p
                class="role-description screen:font-mono screen:text-[13px] screen:leading-[1.6] screen:text-accent
                  print:text-[9pt] print:text-[#444]"
              >
                {job.achievements.join(" · ")}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
});
