import { $, component$, useOnWindow, useSignal, useStyles$ } from "@builder.io/qwik";
import { PROFILE } from "~/content/home";
import styles from "./footer.css?inline";

export const Footer = component$(() => {
  useStyles$(styles);
  const atTop = useSignal(true);

  useOnWindow(["scroll", "pageshow"], $(() => {
    atTop.value = globalThis.scrollY <= 0;
  }));

  return (
    <footer>
      <div class="postmark">
        <svg width="48" height="38" viewBox="0 0 48 38" aria-hidden="true" shape-rendering="crispEdges">
          <path fill="#ffb245" d="M0 0h48v38H0z" />
          <path fill="#ffdc79" d="M0 0h48v6H0zM0 8h12v2H0zM32 10h16v2H32z" />
          <path fill="#fff8d3" d="M17 9h6v2h2v2h2v6h-2v2h-2v2h-6v-2h-2v-2h-2v-6h2v-2h2z" />
          <path fill="#d96326" d="M0 12h4v2h4v2h4v2h4v2h4v2h4v2h4v-2h4v-4h4v-2h4v-2h8v24H0z" />
          <path fill="#583823" d="M0 20h8v2h6v2h6v2h10v-2h6v-4h6v-2h6v20H0z" />
          <path fill="#ffda72" d="M20 26h8v2h-6v2h6v2h4v2h-6v2h-4v2h-8v-2h6v-2h6v-2h-6z" />
          <path fill="#24291c" d="M0 30h4v-6H2l6-14 6 14h-4v6h6v8H0zM34 30h4v-4h-2l6-14 6 14h-4v4h4v8H34z" />
        </svg>

        <p>
          {`© ${ new Date().getFullYear() } ${ PROFILE.name }`}
          <br />
          <span>// ALL RIGHTS RESERVED</span>
        </p>
      </div>

      <button
        type="button"
        aria-label="Back to top"
        title="Back to top"
        hidden={atTop.value}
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
