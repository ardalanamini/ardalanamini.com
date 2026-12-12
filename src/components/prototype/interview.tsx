import { component$, useSignal, useStyles$ } from "@builder.io/qwik";
import { PROFILE } from "~/content/home";
import { ArrowRightIcon } from "~/icons/arrow-right";
import styles from "./interview.css?inline";
import { ProfileSections } from "./profile";

const [first, last] = PROFILE.name.split(" ");
const interview = [
  {
    question: "How would you introduce yourself?",
    answer  : "I’m a software engineer. I got my start building HR software."
      + " These days I focus on distributed systems.",
    link: "See my experience",
    href: "#experience",
  },
  {
    question: "Where did you start?",
    answer  : `My first role was in ${ PROFILE.careerStartYear }. I worked on software that helped HR teams handle`
      + " contracts, attendance and pay.",
    link: "Read my résumé",
    href: "#resume",
  },
  {
    question: "What do you build on your own?",
    answer  : "I make tools for other developers. One of them turns Git commit messages into a changelog.",
    link    : "Explore my projects",
    href    : "#projects",
  },
  {
    question: "What tools have you used?",
    answer  : "My team at Xcoins used TypeScript and Nest.js with PostgreSQL, Docker and Kubernetes.",
    link    : "See my tech stack",
    href    : "#stack",
  },
];

export const VariantK = component$(() => {
  useStyles$(styles);
  const current = useSignal(0);
  const item = interview[current.value];

  return (
    <main class="interview" id="content">
      <section class="wrap interview-cover">
        <header>
          <div>
            <span aria-hidden="true">“</span>
            In conversation with
          </div>

          <nav aria-label="Profile">
            <a href="#resume">Résumé</a>

            <a href="#contact">
              Contact
              <ArrowRightIcon />
            </a>
          </nav>
        </header>

        <h1 class="enter">
          {first}
          <span class="portrait" />
          <em>{last}</em>
        </h1>

        <div class="interview-page">
          <div role="group" aria-label="Questions">
            {interview.map(({ question }, index) => (
              <button
                key={question}
                aria-controls="answer"
                aria-pressed={index === current.value}
                onClick$={() => {
                  current.value = index;
                }}
              >
                <span>0{index + 1}</span>
                {question}
                <ArrowRightIcon />
              </button>
            ))}
          </div>

          <div id="answer" aria-live="polite" aria-atomic="true">
            <p key={item.question} class="enter">{item.answer}</p>

            <a href={item.href}>
              {item.link}
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </section>

      <ProfileSections />
    </main>
  );
});
