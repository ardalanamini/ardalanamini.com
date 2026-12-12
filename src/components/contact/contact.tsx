import { component$ } from "@builder.io/qwik";
import { SocialLinks } from "~/components/social-links/social-links";
import { CONTACT } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";

export const Contact = component$(() => (
  <section class="chapter" id="connect">
    <div>
      <h2>
        <a href={`mailto:${ CONTACT.email }`}>
          {CONTACT.title}
          <ArrowRightIcon class="diagonal" aria-hidden="true" />
        </a>
      </h2>

      <p>{CONTACT.description}</p>
    </div>

    <SocialLinks />
  </section>
));
