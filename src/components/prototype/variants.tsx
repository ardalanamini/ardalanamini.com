import { component$, useSignal } from "@builder.io/qwik";
import { CONTACT, EXPERIENCES, PROFILE, REPOSITORIES, SOCIAL_LINKS, TECH_STACK } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import { GithubIcon } from "~/icons/github";
import { LinkedInIcon } from "~/icons/linkedin";
import { TelegramIcon } from "~/icons/telegram";
import { Sculpture } from "./sculpture";

const email = `mailto:${ CONTACT.email }`;
const [first, last] = PROFILE.name.split(" ");
// These four project summaries and wire sculptures share the original comparison order.
const { foxify, kutt, changelog, prototyped } = REPOSITORIES;
export const featuredProjects = [foxify, kutt, changelog, prototyped];
const summaries = [
  "A fast web framework for Node.js with built-in TypeScript support.",
  "A TypeScript client for shortening links with Kutt in Node.js and the browser.",
  "A GitHub Action that turns commit messages into release notes.",
  "TypeScript helpers and prototypes for server and browser applications.",
];
const names = ["Foxify", "Kutt.it", "Auto Changelog", "Prototyped.js"];

const Socials = component$(() => (
  <div class="socials">
    <a href={SOCIAL_LINKS.github.url} aria-label="GitHub">
      <GithubIcon />
    </a>

    <a href={SOCIAL_LINKS.linkedin.url} aria-label="LinkedIn">
      <LinkedInIcon />
    </a>

    <a href={SOCIAL_LINKS.telegram.url} aria-label="Telegram">
      <TelegramIcon />
    </a>
  </div>
));

export const Projects = component$(() => (
  <div class="repositories">
    {featuredProjects.map((project, index) => (
      <a href={project.link} key={project.title}>
        <div>
          <h3>{project.title}</h3>
          <p>{summaries[index]}</p>
        </div>

        <span>{project.details[0]}</span>
        <ArrowRightIcon class="diagonal" />
      </a>
    ))}
  </div>
));

const Career = component$(() => (
  <div class="career">
    {EXPERIENCES.map((job, index) => (
      <details key={job.company} open={index === 0}>
        <summary>
          <span>
            <strong>{job.company}</strong>
            {job.role}
          </span>

          <small>{job.period}</small>
        </summary>

        <div>
          <p>{job.description.join(" ")}</p>
          <p>{job.achievements.join("  ·  ")}</p>
        </div>
      </details>
    ))}
  </div>
));

const Stack = component$(() => (
  <dl class="tools">
    {TECH_STACK.map(group => (
      <div key={group.name}>
        <dt>{group.name}</dt>
        <dd>{group.items.join("  /  ")}</dd>
      </div>
    ))}
  </dl>
));

export const Background = component$(() => (
  <>
    <section class="block-inner" id="experience">
      <h2>Experience</h2>
      <Career />
    </section>

    <section class="block-inner" id="stack">
      <h2>Tech stack</h2>
      <Stack />
    </section>

    <footer class="block-inner" id="contact">
      <a href={email}>
        Get in touch
        <ArrowRightIcon class="diagonal" />
      </a>

      <Socials />
    </footer>
  </>
));

export const VariantA = component$(() => (
  <main class="signal">
    <div class="cover">
      <header class="wrap">
        <a href="#top" aria-label={PROFILE.name}>
          <svg viewBox="0 0 56 32" width="56" height="32" fill="currentColor" aria-hidden="true">
            <path d="M0 31 17 1h9L9 31zm15 0L32 1h9l15 30H46L36.5 11 25 31zm16 0 5.5-10L42 31z" />
          </svg>
        </a>

        <nav aria-label="Portfolio">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#stack">Tech stack</a>
        </nav>

        <a class="action" href={email}>
          Get in touch
          <ArrowRightIcon class="diagonal" />
        </a>
      </header>

      <div class="wrap intro" id="content">
        <div class="enter">
          <span class="availability">{PROFILE.availability}</span>

          <h1>
            {first}
            <br />
            {last}
            <span aria-hidden="true" />
          </h1>

          <p>
            <strong>Software engineer</strong>
            {" "}
            specializing in distributed systems and cloud infrastructure.
          </p>

          <div class="actions">
            <a href="#projects" class="action">
              View projects
              <ArrowRightIcon class="down" />
            </a>

            <Socials />
          </div>
        </div>
      </div>
    </div>

    <section class="block-inner" id="projects">
      <h2>Open source</h2>
      <Projects />
    </section>

    <Background />
  </main>
));

export const VariantB = component$(() => {
  const selected = useSignal(0);
  const project = featuredProjects[selected.value];

  return (
    <main class="source">
      <div class="showcase wrap">
        <header>
          <a class="identity" href="#top">
            <span class="portrait" />

            <span>
              {PROFILE.name}
              <small>Software Engineer</small>
            </span>
          </a>

          <nav aria-label="Portfolio">
            <a href="#experience">Experience</a>
            <a href="#stack">Tech stack</a>
          </nav>

          <a href={email}>
            Contact
            <ArrowRightIcon class="diagonal" />
          </a>
        </header>

        <div id="content" class="feature">
          <div key={project.link} class="enter" aria-live="polite">
            <div class="feature-label">
              Open source
              <span>0{selected.value + 1} / 0{featuredProjects.length}</span>
            </div>

            <h1 class={{ compact: selected.value !== 0 }}>{names[selected.value]}</h1>
            <p>{summaries[selected.value]}</p>

            <div class="metrics">
              {project.details.map(detail => <span key={detail}>{detail}</span>)}
            </div>

            <a href={project.link} class="action">
              <GithubIcon />
              View repository
              <ArrowRightIcon class="diagonal" />
            </a>
          </div>

          <Sculpture index={selected.value} />
        </div>

        <div class="selector" role="group" aria-label="Select a project">
          {featuredProjects.map((item, index) => (
            <button
              key={item.title}
              aria-pressed={selected.value === index}
              onClick$={() => {
                selected.value = index;
              }}
            >
              <span>0{index + 1}</span>
              {names[index]}
            </button>
          ))}
        </div>
      </div>

      <Background />
    </main>
  );
});

const rayAngle = 22.5;
const chapters = ["Experience", "Projects", "Tech stack"];

export const VariantC = component$(() => {
  const chapter = useSignal(chapters[0]);

  return (
    <main class="resume" id="content">
      <div class="wrap spread">
        <section class="bio enter">
          <div class="likeness">
            <div class="portrait" role="img" aria-label={PROFILE.name} />

            <svg viewBox="0 0 100 100" aria-hidden="true">
              {Array.from({ length: 8 }, (_, index) => (
                <path key={index} d="M50 0v100" transform={`rotate(${ index * rayAngle } 50 50)`} />
              ))}
            </svg>
          </div>

          <h1>
            {first}
            {" "}
            <em>{last}</em>
          </h1>

          <p>
            I’ve been a software engineer since {PROFILE.careerStartYear}. Most recently,
            I led the backend team at Xcoins.
          </p>

          <a href={email} class="action">
            Email me
            <ArrowRightIcon class="diagonal" />
          </a>

          <Socials />
        </section>

        <section class="chapters">
          <nav aria-label="Résumé sections">
            {chapters.map(item => (
              <button
                key={item}
                aria-pressed={item === chapter.value}
                onClick$={() => {
                  chapter.value = item;
                }}
              >
                {item}
              </button>
            ))}
          </nav>

          <div class="enter" key={chapter.value}>
            <h2 class="sr-only">{chapter.value}</h2>
            {chapter.value === "Experience" && <Career />}
            {chapter.value === "Projects" && <Projects />}
            {chapter.value === "Tech stack" && <Stack />}
          </div>
        </section>
      </div>
    </main>
  );
});
