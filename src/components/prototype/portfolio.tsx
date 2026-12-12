// Throwaway comparison on /?variant=A, B or C. Should the page lead with Ardalan, his code or his career?
import { $, component$, useOnWindow, useStyles$ } from "@builder.io/qwik";
import { useLocation, useNavigate } from "@builder.io/qwik-city";
import { ArrowLeftIcon } from "~/icons/arrow-left";
import { ArrowRightIcon } from "~/icons/arrow-right";
import styles from "./portfolio.css?inline";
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
    <div class="prototype" id="top">
      <a class="skip" href="#content">Skip to content</a>
      <Page />
      <PrototypeSwitcher index={index} />
    </div>
  );
});
