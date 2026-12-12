import { $, component$, useOnWindow, useSignal } from "@builder.io/qwik";
import { PROFILE } from "~/content/home";

export const Footer = component$(() => {
  const atTop = useSignal(true);

  useOnWindow(["scroll", "pageshow"], $(() => {
    atTop.value = globalThis.scrollY <= 0;
  }));

  return (
    <footer
      class="relative [--edge:clamp(16px,2.5vw,48px)]
        [--lift:calc(clamp(18px,2vw,36px)+env(safe-area-inset-bottom))] [@media(max-width:360px)]:[--edge:12px]
        print:hidden"
    >
      <div
        class="postmark perforated absolute bottom-(--lift) left-[max(var(--edge),env(safe-area-inset-left))] flex
          -rotate-2 items-center gap-3 bg-[#fff4d6] py-2.5 pr-4 pl-3 font-mono text-[13px] leading-[1.55] font-bold
          tracking-[-.02em] text-[#452919] motion-safe:data-[entrance=waiting]:opacity-0 entering:animate-stamp
          compact:gap-2 compact:px-3 compact:py-[9px] compact:text-[11px] [@media(max-width:360px)]:text-[10px]
          [@media(max-width:279px)]:gap-1 [@media(max-width:279px)]:px-1.5"
      >
        <svg
          class="h-auto w-12 border-2 compact:w-[38px] [@media(max-width:279px)]:w-6"
          width="48"
          height="38"
          viewBox="0 0 48 38"
          aria-hidden="true"
          shape-rendering="crispEdges"
        >
          <path fill="#ffb245" d="M0 0h48v38H0z" />
          <path fill="#ffdc79" d="M0 0h48v6H0zM0 8h12v2H0zM32 10h16v2H32z" />
          <path fill="#fff8d3" d="M17 9h6v2h2v2h2v6h-2v2h-2v2h-6v-2h-2v-2h-2v-6h2v-2h2z" />
          <path fill="#d96326" d="M0 12h4v2h4v2h4v2h4v2h4v2h4v2h4v-2h4v-4h4v-2h4v-2h8v24H0z" />
          <path fill="#583823" d="M0 20h8v2h6v2h6v2h10v-2h6v-4h6v-2h6v20H0z" />
          <path fill="#ffda72" d="M20 26h8v2h-6v2h6v2h4v2h-6v2h-4v2h-8v-2h6v-2h6v-2h-6z" />
          <path fill="#24291c" d="M0 30h4v-6H2l6-14 6 14h-4v6h6v8H0zM34 30h4v-4h-2l6-14 6 14h-4v4h4v8H34z" />
        </svg>

        <p class="border-l border-dashed border-[#a0794c] pl-3 compact:pl-2 [@media(max-width:279px)]:pl-1">
          {`© ${ new Date().getFullYear() } ${ PROFILE.name }`}
          <br />
          <span class="text-[.88em] font-medium text-[#785035]">// ALL RIGHTS RESERVED</span>
        </p>
      </div>

      <button
        type="button"
        aria-label="Back to top"
        title="Back to top"
        hidden={atTop.value}
        class="fixed right-[max(var(--edge),env(safe-area-inset-right))] bottom-(--lift) z-10 grid size-12
          place-items-center rounded-[7px] border-3 border-[#2d1c10] bg-[#ffc047] compact:size-11
          shadow-key hover:bg-[#ffdb65] hover:text-ink
          focus-visible:bg-[#ffdb65] focus-visible:shadow-[0_0_0_7px_var(--color-accent)] focus-visible:outline-3
          focus-visible:outline-offset-2 focus-visible:outline-white motion-safe:slide-from-bottom"
        onClick$={() => {
          if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
          document.querySelector<HTMLElement>(".study-home")?.focus({ preventScroll: true });
          globalThis.scrollTo({ top: 0 });
        }}
      >
        <svg width="24" height="24" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
          <path d="M5 1h2v1h1v1h1v1h1v1h1v2H9V6H8V5H7v6H5V5H4v1H3v1H1V5h1V4h1V3h1V2h1z" />
        </svg>
      </button>
    </footer>
  );
});
