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
    // A slow script must never hide and replay content the visitor is already reading.
    if (!entry.isIntersecting || !(item instanceof HTMLElement) || item.dataset.entrance !== "waiting") continue;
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

function roomBelowHeading(section: HTMLElement, target: HTMLElement): number {
  const offset = target.getBoundingClientRect().top - section.getBoundingClientRect().top;
  return Math.max(entryInset, globalThis.innerHeight - Math.ceil(offset) - 1);
}

export function observeEntrances(root: HTMLElement): () => void {
  const items = observeAt(entryInset);
  const socials = observeAt(socialInset);
  const printButton = root.querySelector<HTMLElement>(".desk-printer button")!;
  const resume = root.querySelector<HTMLElement>("#resume")!;
  const monitor = root.querySelector<HTMLElement>(".crt-case")!;
  const projects = root.querySelector<HTMLElement>("#projects")!;
  const roles = [...root.querySelectorAll<HTMLElement>(".timeline li")];
  let printerObserver: IntersectionObserver | undefined;
  let monitorObserver: IntersectionObserver | undefined;
  let openingProjects = projects.matches(":target");

  // Re-arm below the viewport, well outside the distance any entrance moves.
  const reset = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!(entry.target instanceof HTMLElement)) continue;
      // The browser may already be scrolling to the original heading before we can adjust the landing.
      if (openingProjects && entry.target === monitor && projects.style.scrollMarginTop) continue;
      if (entry.boundingClientRect.top >= globalThis.innerHeight) entry.target.dataset.entrance = "waiting";
    }
    openingProjects = false;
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

  // Restore stagger order after a layout change without replaying visible items.
  const layout = new MutationObserver((changes) => {
    for (const { target } of changes) {
      if (!(target instanceof HTMLElement)) continue;
      for (const item of target.querySelectorAll<HTMLElement>(":scope > *")) {
        items.unobserve(item);
        if (item.getBoundingClientRect().top >= globalThis.innerHeight) item.dataset.entrance = "waiting";
        else delete item.dataset.entrance;
        items.observe(item);
      }
    }
    trace();
  });
  const groups = root.querySelectorAll(".timeline ol, .tech-guide dl");
  for (const group of groups) layout.observe(group, { attributeFilter: ["class"] });

  const measure = (): void => {
    printerObserver?.disconnect();
    monitorObserver?.disconnect();
    printerObserver = observeAt(Math.min(printerInset, roomBelowHeading(resume, printButton)));
    printerObserver.observe(printButton);

    // Land on the monitor when the heading would push the boot beam below the fold.
    const room = roomBelowHeading(projects, monitor);
    const short = room < monitor.offsetHeight / 2;
    const available = short ? globalThis.innerHeight - 1 : room;
    projects.style.scrollMarginTop = short ? `${ room - available }px` : "";
    monitorObserver = observeAt(Math.min(monitor.offsetHeight * monitorFraction, available));
    monitorObserver.observe(monitor);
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
    projects.style.removeProperty("scroll-margin-top");
    for (const observer of [items, socials, printerObserver, monitorObserver, reset]) observer?.disconnect();
    globalThis.removeEventListener("resize", measure);
    globalThis.removeEventListener("scroll", trace);
    for (const item of targets) {
      delete item.dataset.entrance;
      item.style.removeProperty("--stagger");
      item.style.removeProperty("--trail");
    }
  };
}
