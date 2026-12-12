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

export const SocialLinks = component$(({ sunset = false }: { sunset?: boolean; }) => (
  <div class={sunset ? "flex items-center gap-[26px]" : "flex items-center gap-[26px] compact-nav:gap-0"}>
    {Object.values(SOCIAL_LINKS).map(({ label, url }) => {
      const Icon = icons[label];

      return (
        <a
          key={label}
          href={url}
          aria-label={label}
          rel="noopener noreferrer"
          target="_blank"
          class={sunset
            ? `map-action first:top-[58%] first:left-[18%] nth-2:top-[85%] nth-2:left-[52%]
              last:top-[55%] last:left-[81%] compact:nth-2:top-[calc(74%-env(safe-area-inset-bottom))]
              phone:first:top-[51%] phone:first:left-[max(19%,52px)] phone:last:top-[56%]
              phone:last:left-[min(80%,100%-58px)] entering:animate-hop entering:[animation-delay:var(--stagger)]`
            : `flex min-h-11 items-center gap-[7px] text-[15px] font-medium [&_svg]:size-[22px]
              compact-nav:w-11 compact-nav:justify-center compact-nav:[&_span]:hidden`}
        >
          <Icon aria-hidden="true" />
          <span>{label}</span>
        </a>
      );
    })}
  </div>
));
