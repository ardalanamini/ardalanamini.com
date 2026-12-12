import { component$ } from "@builder.io/qwik";
import { SOCIAL_LINKS } from "~/content/home";
import { GithubIcon } from "~/icons/github";
import { LinkedInIcon } from "~/icons/linkedin";
import { TelegramIcon } from "~/icons/telegram";

const icons = {
  GitHub  : GithubIcon,
  LinkedIn: LinkedInIcon,
  Telegram: TelegramIcon,
};

export const SocialLinks = component$(() => (
  <div class="social-links">
    {Object.values(SOCIAL_LINKS).map(({ label, url }) => {
      const Icon = icons[label];

      return (
        <a key={label} href={url} aria-label={label} rel="noopener noreferrer" target="_blank">
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </a>
      );
    })}
  </div>
));
