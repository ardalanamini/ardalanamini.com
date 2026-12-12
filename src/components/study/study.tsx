import { $, component$, useOnDocument, useSignal, useTask$ } from "@builder.io/qwik";
import { Contact } from "~/components/contact/contact";
import { Experience } from "~/components/experience/experience";
import { Footer } from "~/components/footer/footer";
import { Header } from "~/components/header/header";
import { Hero } from "~/components/hero/hero";
import { Projects } from "~/components/projects/projects";
import { Resume } from "~/components/resume/resume";
import { TechStack } from "~/components/tech-stack/tech-stack";
import { observeEntrances } from "./motion";

export const Study = component$(() => {
  const root = useSignal<HTMLElement>();
  const ready = useSignal(false);

  useOnDocument("qinit", $(() => {
    ready.value = true;
  }));

  useTask$((task) => {
    if (!task.track(() => ready.value)) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let stop: (() => void) | null = null;
    const sync = (): void => {
      stop?.();
      stop = motion.matches ? observeEntrances(root.value!) : null;
    };
    sync();
    motion.addEventListener("change", sync);
    task.cleanup(() => {
      motion.removeEventListener("change", sync);
      stop?.();
    });
  });

  return (
    <div class="study [--stagger:0ms]" id="top" ref={root}>
      <a
        class="fixed -top-25 left-[calc((100%-var(--page-width))/2)] z-1 bg-paper p-3 focus:top-2 print:hidden"
        href="#content"
      >
        Skip to content
      </a>

      <Header />

      <main id="content" class="print:flex print:flex-col">
        <Hero />
        <Resume />
        <Projects />
        <Experience />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
});
