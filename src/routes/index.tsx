import { component$ } from "@builder.io/qwik";
import { type DocumentHead, useLocation } from "@builder.io/qwik-city";
import { Contact } from "~/components/contact/contact";
import { Experience } from "~/components/experience/experience";
import { Footer } from "~/components/footer/footer";
import { Header } from "~/components/header/header";
import { Hero } from "~/components/hero/hero";
import { Projects } from "~/components/projects/projects";
import { TechStack } from "~/components/tech-stack/tech-stack";
import { PROFILE } from "~/content/home";

const prototypes = import.meta.env.DEV ? await import("~/components/prototype/portfolio") : null;

export default component$(() => {
  const location = useLocation();

  if (prototypes && location.url.searchParams.has("variant")) return <prototypes.PortfolioPrototype />;

  return (
    <div class="grid-bg min-h-screen">
      <Header />
      <Hero />
      <Projects />
      <Experience />
      <TechStack />
      <Contact />
      <Footer />
    </div>
  );
});

export const head: DocumentHead = {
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
};
