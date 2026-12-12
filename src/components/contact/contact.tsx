import { component$, useStyles$ } from "@builder.io/qwik";
import { SocialLinks } from "~/components/social-links/social-links";
import { CONTACT } from "~/content/home";
import { MailIcon } from "~/icons/mail";
import styles from "./contact.css?inline";

export const Contact = component$(() => {
  useStyles$(styles);

  return (
    <section id="connect">
      <div class="chapter">
        <h2>
          {CONTACT.title}
          <span aria-hidden="true">.</span>
        </h2>

        <p>{CONTACT.description}</p>

        <a class="study-button" href={`mailto:${ CONTACT.email }`}>
          <MailIcon aria-hidden="true" />
          {CONTACT.emailLabel}
        </a>
      </div>

      <nav class="study-map sunset" aria-label="Find me online">
        <SocialLinks />
      </nav>
    </section>
  );
});
