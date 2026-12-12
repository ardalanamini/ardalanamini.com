import assert from "node:assert/strict";
import test from "node:test";
import { renderHomeMarkdown } from "../src/markdown/home.ts";

test("homepage Markdown includes the biography and project links", () => {
  const markdown = renderHomeMarkdown();

  assert.match(markdown, /^# Ardalan Amini\n/u);
  assert.match(markdown, /senior software engineer with over 10 years of experience/u);
  assert.match(markdown, /### \[Foxify\]\(https:\/\/github\.com\/foxifyjs\/foxify\)/u);
  assert.match(markdown, /Explore my open-source projects by name or technology\./u);
  assert.match(markdown, /### \[Diffest\]\(https:\/\/github\.com\/ardalanaminidotcom\/diffest\)/u);
  assert.match(markdown, /Desktop app · Dec 2026/u);
});

test("homepage Markdown preserves experience, skills, and contact details without UI decorations", () => {
  const markdown = renderHomeMarkdown();

  assert.match(markdown, /Open for Opportunities/u);
  assert.match(markdown, /I’ve built backends for payroll and payments/u);
  assert.match(markdown, /## Résumé\n/u);
  assert.match(markdown, /5 open-source projects\.\.\. Only one motivated software engineer!\n\n- Backend architecture/u);
  assert.match(markdown, /## Experience\n/u);
  assert.match(markdown, /### XCoins\n/u);
  assert.match(markdown, /Sep 2022 – Nov 2026 · Full-time · Remote · Malta/u);
  assert.match(markdown, /cut deployment time by 60%/u);
  assert.match(markdown, /Jahangostar Pars Raden/u);
  assert.match(markdown, /## Tech Stack\n/u);
  assert.match(markdown, /- C\+\+/u);
  assert.match(markdown, /\[Say hello\]\(mailto:ardalanamini22@gmail\.com\)/u);
  assert.match(markdown, /\[GitHub\]\(https:\/\/github\.com\/ardalanamini\)/u);
  assert.match(markdown, /\[LinkedIn\]\(https:\/\/www\.linkedin\.com\/in\/ardalanamini\/\)/u);
  assert.match(markdown, /\[Telegram\]\(https:\/\/t\.me\/ardalanamini\)/u);
  assert.doesNotMatch(markdown, /whoami|END_OF_LOG|\.config|<svg|<script/u);
});
