import { component$ } from "@builder.io/qwik";
import { CONTACT, PROFILE, SECTIONS } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import { MailIcon } from "~/icons/mail";

export const Hero = component$(() => (
  <section
    class="study-scene page-width grid min-h-[calc(100svh-var(--header-height))] items-center
      grid-cols-[minmax(min-content,35%)_1fr] gap-x-[2%] pt-10 pb-[max(100px,13svh)] stacked:flex stacked:flex-col
      stacked:justify-center stacked:gap-10 stacked:pt-6 stacked:pb-16 print:hidden"
  >
    <div class="stacked:text-center">
      <h1
        class="font-serif text-[clamp(78px,8.8vw,142px)] leading-[.87] font-bold tracking-[-.055em]
          stacked:text-[min(13vw,94px)]"
      >
        <small
          class="mb-[.55em] block font-mono text-[.23em] leading-[1.4] font-medium tracking-[-.06em]
            stacked:text-[clamp(18px,3vw,24px)]"
        >
          Hi, I’m
        </small>

        {" "}
        {PROFILE.name}
        <span class="text-dot">.</span>
      </h1>

      <p
        class="mt-[26px] mb-8 max-w-[34ch] text-[clamp(16px,1.27vw,20px)] text-pretty text-muted stacked:mx-auto
          stacked:mt-5 stacked:mb-6 stacked:max-w-[42ch] stacked:text-balance"
      >
        {PROFILE.introduction}
      </p>

      <div
        class="flex flex-wrap items-center gap-7 stacked:justify-center phone:gap-5 tight-actions:gap-3.5
          tight-actions:text-[14px]"
      >
        <a class="primary-button tight-actions:px-3" href="#connect">
          <MailIcon aria-hidden="true" />
          {CONTACT.heroLabel}
        </a>

        <a class="flex min-h-12 items-center gap-2.5 font-semibold" href="#resume">
          {SECTIONS.resume.title}
          <ArrowRightIcon class="size-5 rotate-90" aria-hidden="true" />
        </a>
      </div>
    </div>

    <nav
      aria-label="Explore my study"
      class="study-map group/room relative aspect-3/2 bg-paper bg-room bg-contain bg-center bg-no-repeat
        bg-blend-multiply stacked:w-[min(100%,600px)] phone:w-[104%] [--projects-y:37%] steam sleeping-cat
        before:bottom-[45.5%] before:left-[35.5%] before:w-[2.3%] before:bg-[#fff3c3]"
    >
      <a class="room-link top-(--projects-y) left-[37%] phone:left-[30%]" href="#projects">
        {SECTIONS.projects.title}
      </a>

      <a
        class="room-link top-[16%] left-[67%] phone:top-[min(11%,var(--projects-y)-3em)]
          [--stagger:120ms]"
        href="#experience"
      >
        {SECTIONS.experience.title}
      </a>

      <a
        class="room-link top-[max(52%,var(--projects-y)+3em)] left-[min(84%,100%-4.5em)]
          [--stagger:240ms]"
        href="#tech-stack"
      >
        {SECTIONS.techStack.title}
      </a>
    </nav>
  </section>
));
