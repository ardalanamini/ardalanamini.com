import { component$ } from "@builder.io/qwik";
import { SocialLinks } from "~/components/social-links/social-links";

export const Header = component$(() => (
  <header class="page-width flex min-h-(--header-height) flex-wrap items-center justify-between print:hidden">
    <a
      href="#top"
      class="study-home flex min-h-11 items-center gap-3 font-mono text-[16px] leading-[normal] font-semibold
        tracking-[-.055em] phone:gap-1.5 phone:text-[min(4vw,14px)]"
    >
      <svg
        class="phone:w-[30px]"
        width="36"
        height="36"
        viewBox="0 0 18 18"
        shape-rendering="crispEdges"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0 9h2V7h2V5h2V3h2V1h2v2h2v2h1V3h2v4h1v2h2v2h-2v6H2v-6H0Z" />
        <path fill="#f37435" d="M2 9h2V7h2V5h2V3h2v2h2v2h2v2h2v1h-3V8h-2V6H7v2H5v2H2Z" />
        <path fill="#ffcf72" d="M4 11h2V9h2V7h2v2h2v2h2v5h-4v-5H7v5H4Z" />
      </svg>
      Ardalan’s study
    </a>

    <nav aria-label="Find me online">
      <SocialLinks />
    </nav>
  </header>
));
