const stagger = 95;
const entryInset = 48;
const socialInset = 76;
const printerInset = 144;
const monitorFraction = 0.7;
const readingLine = 0.82;
const percent = 100;

// Only stagger siblings that arrive together, in their current reading order.
function reveal(entries: IntersectionObserverEntry[]): void {
  const order = new Map<Element | null, number>();
  for (const entry of entries) {
    const item = entry.target;
    if (!(item instanceof HTMLElement) || item.dataset.entrance === "shown") continue;
    if (!entry.isIntersecting) {
      if (entry.boundingClientRect.top > 0) item.dataset.entrance = "waiting";
      continue;
    }
    const group = item.parentElement;
    const index = order.get(group) ?? 0;
    order.set(group, index + 1);
    item.style.setProperty("--stagger", `${ index * stagger }ms`);
    item.dataset.entrance = "shown";
  }
}

function observeAt(inset: number): IntersectionObserver {
  return new IntersectionObserver(reveal, { rootMargin: `0px 0px -${ inset }px` });
}

// Keep the trigger reachable after a section link lands on a short screen.
function observeInSection(section: HTMLElement, target: HTMLElement, inset: number): IntersectionObserver {
  const offset = target.getBoundingClientRect().top - section.getBoundingClientRect().top;
  const available = Math.max(entryInset, globalThis.innerHeight - Math.ceil(offset) - 1);
  const observer = observeAt(Math.min(inset, available));
  observer.observe(target);
  return observer;
}

export function observeEntrances(root: HTMLElement): () => void {
  const items = observeAt(entryInset);
  const socials = observeAt(socialInset);
  const printButton = root.querySelector<HTMLElement>(".desk-printer button")!;
  const resume = root.querySelector<HTMLElement>("#resume")!;
  const monitor = root.querySelector<HTMLElement>(".crt-case")!;
  const projects = root.querySelector<HTMLElement>("#projects")!;
  const roles = [...root.querySelectorAll<HTMLElement>(".timeline li")];
  let printer: IntersectionObserver | undefined;
  let screen: IntersectionObserver | undefined;

  // Re-arm below the viewport, well outside the distance any entrance moves.
  const reset = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!(entry.target instanceof HTMLElement)) continue;
      if (entry.boundingClientRect.top >= globalThis.innerHeight) entry.target.dataset.entrance = "waiting";
    }
  }, { rootMargin: `${ root.scrollHeight }px 0px 0px` });

  const art = root.querySelectorAll<HTMLElement>(".study-scene .study-map, .tech-guide [data-icon], .postmark");
  const links = root.querySelectorAll<HTMLElement>(".sunset a");
  const targets = [...art, ...roles, ...links, printButton, monitor];
  for (const target of targets) reset.observe(target);
  for (const item of [...art, ...roles]) items.observe(item);
  for (const link of links) socials.observe(link);

  const trace = (): void => {
    const line = globalThis.innerHeight * readingLine;
    const bounds = roles.map(role => role.getBoundingClientRect());
    for (const [index, role] of roles.entries()) {
      const { top, height } = bounds[index];
      if (!height) continue;
      const fraction = Math.min(1, Math.max(0, (line - top) / height));
      const trail = `${ fraction * percent }%`;
      if (role.style.getPropertyValue("--trail") !== trail) role.style.setProperty("--trail", trail);
    }
  };

  // Re-observe in DOM order after changing timeline order or field guide layout.
  const layout = new MutationObserver((changes) => {
    for (const { target } of changes) {
      if (!(target instanceof HTMLElement)) continue;
      for (const item of target.querySelectorAll<HTMLElement>(":scope > *")) {
        items.unobserve(item);
        item.dataset.entrance = "waiting";
        items.observe(item);
      }
    }
    trace();
  });
  const groups = root.querySelectorAll(".timeline ol, .tech-guide dl");
  for (const group of groups) layout.observe(group, { attributeFilter: ["class"] });

  const measure = (): void => {
    printer?.disconnect();
    screen?.disconnect();
    printer = observeInSection(resume, printButton, printerInset);
    screen = observeInSection(projects, monitor, monitor.offsetHeight * monitorFraction);
    trace();
  };
  const resize = new ResizeObserver(measure);
  resize.observe(resume);
  resize.observe(projects);
  globalThis.addEventListener("resize", measure);
  globalThis.addEventListener("scroll", trace);

  return () => {
    resize.disconnect();
    layout.disconnect();
    for (const observer of [items, socials, printer, screen, reset]) observer?.disconnect();
    globalThis.removeEventListener("resize", measure);
    globalThis.removeEventListener("scroll", trace);
    for (const item of targets) {
      delete item.dataset.entrance;
      item.style.removeProperty("--stagger");
      item.style.removeProperty("--trail");
    }
  };
}
