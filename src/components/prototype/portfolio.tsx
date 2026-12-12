// Throwaway homepage study on /?variant=D through M. How should Ardalan introduce himself? A–C are the first round.
import { $, component$, useOnWindow, useStyles$ } from "@builder.io/qwik";
import { useLocation, useNavigate } from "@builder.io/qwik-city";
import { Study } from "~/components/study/study";
import { ArrowLeftIcon } from "~/icons/arrow-left";
import { ArrowRightIcon } from "~/icons/arrow-right";
import { VariantI } from "./book";
import { VariantF } from "./desktop";
import { VariantG } from "./dusk";
import { VariantM } from "./index-page";
import { VariantK } from "./interview";
import { VariantH } from "./letter";
import { VariantE } from "./orbit";
import { VariantL } from "./pass";
import styles from "./portfolio.css?inline";
import { VariantD } from "./poster";
import { VariantA, VariantB, VariantC } from "./variants";

const variants = [
  {
    key : "A",
    name: "Signal",
    page: VariantA,
  },
  {
    key : "B",
    name: "Open source",
    page: VariantB,
  },
  {
    key : "C",
    name: "Résumé",
    page: VariantC,
  },
  {
    key : "D",
    name: "Poster",
    page: VariantD,
  },
  {
    key : "E",
    name: "Orbit",
    page: VariantE,
  },
  {
    key : "F",
    name: "Desktop",
    page: VariantF,
  },
  {
    key : "G",
    name: "Dusk",
    page: VariantG,
  },
  {
    key : "H",
    name: "Letter",
    page: VariantH,
  },
  {
    key : "I",
    name: "Sketchbook",
    page: VariantI,
  },
  {
    key : "J",
    name: "Study",
    page: Study,
  },
  {
    key : "K",
    name: "Interview",
    page: VariantK,
  },
  {
    key : "L",
    name: "Pass",
    page: VariantL,
  },
  {
    key : "M",
    name: "Index",
    page: VariantM,
  },
];

const PrototypeSwitcher = component$(({ index }: { index: number; }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const cycle = $(async (step: number) => {
    const url = new URL(location.url);
    const next = (index + step + variants.length) % variants.length;

    url.hash = "";
    url.searchParams.set("variant", variants[next].key);

    return navigate(url, { replaceState: true });
  });

  useOnWindow("keydown", $((event: KeyboardEvent) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    if (event.target instanceof HTMLElement
      && (event.target.isContentEditable || event.target.closest("input, textarea, select, [contenteditable]"))) return;

    if (event.key === "ArrowLeft") void cycle(-1);
    if (event.key === "ArrowRight") void cycle(1);
  }));

  return (
    <nav class="prototype-switch" aria-label="Portfolio prototypes">
      <button aria-label="Previous design" onClick$={async () => cycle(-1)}>
        <ArrowLeftIcon />
      </button>

      <span aria-live="polite" aria-atomic="true">
        <b>{variants[index].key}</b>
        {variants[index].name}

        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
          <path stroke="currentColor" stroke-width="1.5" d="m1 2 5 5 5-5" />
        </svg>

        <select
          aria-label="Choose design"
          onChange$={async (_, select) => cycle(select.selectedIndex - index)}
        >
          {variants.map(variant => (
            <option key={variant.key} value={variant.key} selected={variant.key === variants[index].key}>
              {`${ variant.key } · ${ variant.name }`}
            </option>
          ))}
        </select>
      </span>

      <button aria-label="Next design" onClick$={async () => cycle(1)}>
        <ArrowRightIcon />
      </button>
    </nav>
  );
});

export const PortfolioPrototype = component$(() => {
  useStyles$(styles);
  const location = useLocation();
  const key = location.url.searchParams.get("variant");
  const index = Math.max(0, variants.findIndex(variant => variant.key === key));
  const Page = variants[index].page;

  return (
    <>
      {key === "J"
        ? <Page />
        : (
            <div class="prototype" id="top">
              <a class="skip" href="#content">Skip to content</a>
              <Page />
            </div>
          )}

      <div class="prototype">
        <PrototypeSwitcher index={index} />
      </div>
    </>
  );
});
