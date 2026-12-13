import type { DocumentHead } from "@builder.io/qwik-city";
import room from "~/components/study/room.webp";
import { PROFILE } from "~/content/home";

export { Study as default } from "~/components/study/study";

const roomPreload = {
  rel          : "preload",
  as           : "image",
  href         : room,
  fetchPriority: "high",
};

export const head: DocumentHead = {
  title: PROFILE.name,
  links: [roomPreload],
  meta : [
    {
      name   : "description",
      content: `${ PROFILE.name } Personal Website`,
    },

    // Twitter Meta Tags
    {
      name   : "twitter:card",
      content: "summary_large_image",
    },
    {
      name   : "twitter:title",
      content: PROFILE.name,
    },
    {
      name   : "twitter:description",
      content: `${ PROFILE.name } Personal Website`,
    },
    {
      name   : "twitter:image",
      content: "https://ardalanamini.com/og.webp",
    },

    // Facebook Meta Tags
    {
      property: "og:url",
      content : "https://ardalanamini.com/",
    },
    {
      property: "og:type",
      content : "website",
    },
    {
      property: "og:title",
      content : PROFILE.name,
    },
    {
      property: "og:description",
      content : `${ PROFILE.name } Personal Website`,
    },
    {
      property: "og:image",
      content : "https://ardalanamini.com/og.webp",
    },
    {
      property: "og:image:alt",
      content : PROFILE.name,
    },
  ],
};
