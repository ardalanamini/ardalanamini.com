import { component$ } from "@builder.io/qwik";
import { CONTACT, PROFILE, SECTIONS, SOCIAL_LINKS } from "~/content/home";

export const Resume = component$(() => {
  const [beforeName, ...remainingParts] = PROFILE.biography.split(PROFILE.name);

  return (
    <section
      id="resume"
      class="chapter screen:wrap-anywhere screen:grid grid-cols-[43%_51%] items-center justify-between gap-x-[2%]
        screen:py-[clamp(38px,7svh,90px)] narrow:gap-y-9 stacked:grid-cols-[100%] stacked:gap-6 phone:gap-4
        phone:py-7"
    >
      <div class="stacked:w-[min(100%,580px)] stacked:justify-self-center">
        <div
          class="flex flex-wrap items-center gap-x-[26px] gap-y-2.5 stacked:justify-between stacked:gap-2.5
            phone:flex-col print:hidden"
        >
          <h2 class="text-[clamp(48px,5.6vw,90px)] phone:text-[min(12vw,48px)]">
            {SECTIONS.resume.title}
            <span aria-hidden="true">.</span>
          </h2>

          <span
            class="flex items-center gap-2.5 font-mono text-[clamp(13px,1vw,16px)] leading-[1.4] font-medium
              tracking-[-.045em] text-[#315943] before:ml-0.5 before:size-2.5 before:flex-none before:bg-[#86c744]
              before:shadow-[inset_2px_2px_#c0e478,0_0_0_2px_#284b28]"
          >
            {PROFILE.availability}
          </span>
        </div>

        <h3 class="screen:hidden print:text-[19pt]">{PROFILE.name}</h3>

        <p
          class="screen:mt-[22px] screen:max-w-[64ch] screen:text-[clamp(16px,1.24vw,19px)] screen:text-pretty
            screen:text-muted phone:mt-3 phone:text-[15px]"
        >
          {beforeName}

          {remainingParts.length > 0 && (
            <strong class="font-semibold screen:text-ink print:font-normal">{PROFILE.name}</strong>
          )}

          {remainingParts.join(PROFILE.name)}
        </p>

        <ul
          class="screen:mt-6 screen:grid grid-cols-[1fr_1fr] gap-x-5 gap-y-2.5 screen:font-mono
            screen:text-[clamp(14px,1.06vw,17px)] screen:font-medium screen:tracking-[-.045em] stacked:mt-4
            phone:gap-2 phone:text-[13px] print:text-[9pt] print:text-[#444]"
        >
          {PROFILE.skills.map(skill => (
            <li
              key={skill}
              class="screen:flex items-center gap-2.5 screen:before:size-2 screen:before:flex-none
                screen:before:bg-[#ce4d20] phone:items-baseline phone:gap-[7px] print:inline
                print:not-first:before:content-['_·_']"
            >
              {skill}
            </li>
          ))}
        </ul>

        <div class="screen:hidden print:mt-[4pt] print:flex print:gap-[14pt]">
          <a href={`mailto:${ CONTACT.email }`}>{CONTACT.email}</a>

          {Object.values(SOCIAL_LINKS).map(link => (
            <a key={link.label} href={link.url} rel="noopener noreferrer" target="_blank">{link.label}</a>
          ))}
        </div>
      </div>

      <div
        class="desk-printer steam @container relative aspect-3/2 w-[min(100%,max(260px,76svh))] justify-self-center
          bg-printer bg-contain bg-center bg-no-repeat [grid-area:1/1] before:bottom-[70%] before:left-[21%]
          before:w-[5.2%] before:[animation-duration:2.2s]
          before:bg-[linear-gradient(#eab16d88,#dc9347_65%,#e7b271)] stacked:w-[min(74%,max(260px,40svh),355px)]
          phone:w-[min(90%,max(245px,36svh),280px)] print:hidden"
      >
        <button
          type="button"
          class="map-action top-[calc(55.5%-13px)] left-(--bubble-x) [--switch-x:70.9cqw]
            [--bubble-x:min(var(--switch-x),100cqw-70px)] after:left-[calc(50%+var(--switch-x)-var(--bubble-x))]
            entering:animate-print no-script:hidden"
          onClick$={() => globalThis.print()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6zM16 11h3" />
          </svg>
          Print or save PDF
        </button>
      </div>
    </section>
  );
});
