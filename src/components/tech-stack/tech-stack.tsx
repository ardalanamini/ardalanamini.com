import { component$, useSignal } from "@builder.io/qwik";
import { SECTIONS, TECH_STACK } from "~/content/home";

export const TechStack = component$(() => {
  const listView = useSignal(false);

  return (
    <section
      id="tech-stack"
      class="chapter screen:wrap-anywhere tech-guide screen:pt-[clamp(36px,7svh,84px)]
        screen:pb-[clamp(56px,7vw,120px)] small-guide:pt-8 print:order-2"
    >
      <div class="screen:grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4">
        <h2 class="screen:text-[clamp(42px,4.6vw,76px)] small-guide:text-[min(10.5vw,42px)]">
          {SECTIONS.techStack.title}
          <span aria-hidden="true">.</span>
        </h2>

        <p class="section-description col-start-1 max-w-[60ch] small-guide:col-span-full">
          {SECTIONS.techStack.description}
        </p>

        <div
          role="group"
          aria-label="Tech stack layout"
          class="col-start-2 row-[1/3] flex overflow-hidden rounded-[6px] border-2 [box-shadow:0_3px_var(--color-ink)]
            small-guide:row-[1] no-script:hidden print:hidden"
        >
          <button
            type="button"
            aria-label="Grid"
            class="layout-button"
            aria-pressed={!listView.value}
            onClick$={() => {
              listView.value = false;
            }}
          >
            <svg class="w-[19px] fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M1 1h8v8H1zM11 1h8v8h-8zM1 11h8v8H1zM11 11h8v8h-8z" />
            </svg>
          </button>

          <button
            type="button"
            aria-label="List"
            class="layout-button border-l-2 border-ink"
            aria-pressed={listView.value}
            onClick$={() => {
              listView.value = true;
            }}
          >
            <svg class="w-[19px] fill-current" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M1 2h3v3H1zM7 2h12v3H7zM1 9h3v3H1zM7 9h12v3H7zM1 16h3v3H1zM7 16h12v3H7z" />
            </svg>
          </button>
        </div>
      </div>

      <dl
        class={listView.value
          ? "guide-list screen:mt-[30px]"
          : `guide-grid screen:mt-[clamp(28px,5svh,72px)] screen:grid grid-cols-3
            two-column:grid-cols-2 small-guide:mt-5`}
      >
        {TECH_STACK.map(group => (
          <div
            key={group.name}
            data-icon={group.icon}
            class="screen:guide-icon tiles:guide-tile rows:guide-row
              screen:motion-safe:data-[entrance=waiting]:opacity-0 entering:animate-rise
              print:flex print:justify-between print:break-inside-avoid print:py-[2pt]"
          >
            <dt
              class="screen:font-serif screen:leading-[1.2] font-bold screen:tracking-[-.04em] print:flex-none
                tiles:self-center tiles:text-[clamp(23px,2vw,32px)] tiles:text-balance rows:flex-none
                rows:text-[clamp(23px,2.05vw,34px)] small-guide:text-[clamp(18px,4.8vw,22px)]"
            >
              {group.name}
            </dt>

            <dd
              class="screen:font-mono screen:text-[clamp(14px,1.14vw,18px)] screen:leading-[1.8] screen:font-medium
                screen:tracking-[-.035em] screen:text-muted print:text-right print:text-[9pt] tiles:mt-2.5
                tiles:small-guide:text-[clamp(12px,3.4vw,14px)] tiles:small-guide:leading-[1.55] rows:ml-auto
                rows:two-column:ml-0 rows:small-guide:text-[clamp(12px,3.5vw,14px)]"
            >
              <ul
                class="tiles:text-balance rows:flex rows:flex-wrap rows:justify-end rows:two-column:justify-start
                  rows:small-guide:grid rows:small-guide:grid-cols-2 rows:small-guide:gap-x-2"
              >
                {group.items.map(item => (
                  <li
                    key={item}
                    class="tiles:inline-block tiles:max-w-full tiles:px-[.55em] tiles:small-guide:px-[.4em]
                      rows:not-first:before:content-['·'] rows:not-first:before:text-accent
                      rows:not-first:before:px-3 rows:small-guide:before:hidden print:inline
                      print:not-first:before:content-['_/_']"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
});
