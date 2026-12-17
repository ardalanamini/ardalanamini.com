import { component$ } from "@builder.io/qwik";
import { SocialLinks } from "~/components/social-links/social-links";
import { CONTACT } from "~/content/home";
import { MailIcon } from "~/icons/mail";

export const Contact = component$(() => (
  <section id="connect" class="print:hidden">
    <div class="chapter relative z-1 pt-[clamp(44px,8svh,96px)] text-center phone:pt-8">
      <h2 class="text-[clamp(52px,6.3vw,100px)] phone:text-[min(14vw,54px)]">
        {CONTACT.title}
        <span aria-hidden="true">.</span>
      </h2>

      <p
        class="mx-auto mt-[18px] max-w-[45ch] text-[clamp(16px,1.32vw,20px)] text-balance text-muted phone:mt-3
          phone:text-[15px]"
      >
        {CONTACT.description}
      </p>

      <a class="primary-button mt-6" href={`mailto:${ CONTACT.email }`}>
        <MailIcon aria-hidden="true" />
        {CONTACT.emailLabel}
      </a>
    </div>

    <nav
      aria-label="Find me online"
      class="sunset relative isolate mt-[clamp(-104px,-6vw,-42px)] h-[clamp(280px,min(33vw,48svh),620px)]
        compact:h-[calc(350px+env(safe-area-inset-bottom))] before:absolute before:inset-0 before:-z-1
        before:bg-sunset before:bg-cover before:bg-position-[center_55%]
        before:mask-[linear-gradient(transparent,#0002_9%,black_40%)]"
    >
      <SocialLinks sunset />
    </nav>
  </section>
));
