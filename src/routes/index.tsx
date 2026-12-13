import type { DocumentHead } from "@builder.io/qwik-city";
import { illustrationHead } from "~/components/study/illustrations";
import { PROFILE } from "~/content/home";

export { Study as default } from "~/components/study/study";

export const head: DocumentHead = ({ url }) => ({
  ...illustrationHead(url.hostname),
  title: PROFILE.name,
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
});
