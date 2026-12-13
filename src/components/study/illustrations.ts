import type { DocumentHeadValue, DocumentLink } from "@builder.io/qwik-city";
import room from "./room.webp";
import sunset from "../contact/sunset.webp";
import printer from "../resume/printer.webp";
import tools from "../tech-stack/books-and-tools.webp";
import guide from "../tech-stack/guide.webp";

// Widths are Cloudflare outputs. Slots are the largest CSS widths in each layout,
// including the full sprite sheets behind the tech stack icons.
const spriteSlots = (small: number, large: number): Record<string, number> => ({
  "width <= 600px": small,
  "600px < width" : large,
});

/* oxlint-disable no-magic-numbers */
const sprite = {
  original: 1000,
  widths  : [384, 512, 640, 768],
};
const illustrations = {
  room: {
    src     : room,
    original: 1536,
    widths  : [576, 768, 960, 1152],
    slots   : {
      "width <= 410px"          : 384,
      "410px < width <= 466px"  : 438,
      "466px < width <= 1050px" : 600,
      "1050px < width <= 1400px": 768,
      "1400px < width"          : 870,
    },
  },
  printer: {
    src     : printer,
    original: 1000,
    // Multiples of three keep the bottom edge aligned after Cloudflare rounds the height.
    widths  : [384, 768],
    slots   : {
      "width <= 560px"        : 280,
      "560px < width <= 860px": 355,
      "860px < width"         : 594,
    },
  },
  guide: {
    ...sprite,
    src  : guide,
    slots: spriteSlots(240, 344),
  },
  tools: {
    ...sprite,
    src  : tools,
    slots: spriteSlots(260, 372),
  },
  sunset: {
    src     : sunset,
    original: 2000,
    widths  : [1200, 1440],
    slots   : {
      "width <= 1200px"         : 1200,
      "1200px < width <= 1440px": 1440,
    },
  },
};
/* oxlint-enable no-magic-numbers */

const preload = {
  rel          : "preload",
  as           : "image",
  fetchPriority: "high",
};
const DENSITY_PRECISION = 1000;

export function illustrationHead(hostname: string): DocumentHeadValue {
  if (hostname !== "ardalanamini.com") {
    const link = {
      ...preload,
      href: room,
    };
    return { links: [link] };
  }

  const links: DocumentLink[] = [];
  const styles: string[] = [];
  for (const [name, { src, original, widths, slots }] of Object.entries(illustrations)) {
    for (const [range, slot] of Object.entries(slots)) {
      const media = `screen and (${ range })`;
      const candidates = [...widths.filter(width => width >= slot), original].map(width => ({
        url    : width === original ? src : `/cdn-cgi/image/width=${ width },format=auto,onerror=redirect${ src }`,
        density: `${ Math.floor(width / slot * DENSITY_PRECISION) / DENSITY_PRECISION }x`,
      }));

      const options = candidates.map(({ url, density }) => `url(${ url }) ${ density }`).join(",");
      const gradient = name === "sunset" ? "var(--sunset-gradient)," : "";
      styles.push(`@media ${ media }{.study{--background-image-${ name }:${ gradient }image-set(${ options })}}`);

      if (name === "room") {
        links.push({
          ...preload,
          media,
          key        : media,
          imagesrcset: candidates.map(({ url, density }) => `${ url } ${ density }`).join(", "),
        });
      }
    }
  }

  return {
    links,
    styles: [{ style: `@supports (background-image:image-set(url(a) 1x)){${ styles.join("") }}` }],
  };
}
