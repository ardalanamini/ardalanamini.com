import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { URL } from "node:url";

function destinations(markup) {
  return [...markup.matchAll(/<a [^>]*href="([^"]+)"/gu)].map(match => match[1]);
}

const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const links = destinations(html);

test("the homepage preloads the room background and serves fonts on demand from local assets", async () => {
  const stylesheet = html.match(/<link [^>]*rel="stylesheet"[^>]*href="([^"]+)"/u)?.[1];
  assert.ok(stylesheet);
  const css = await readFile(new URL(`../dist${ stylesheet }`, import.meta.url), "utf8");
  assert.ok(!/fonts\.(?:googleapis|gstatic)\.com/u.test(html + css));

  const preloads = html.match(/<link [^>]*rel="preload"[^>]*>/gu) ?? [];
  const images = preloads.filter(link => link.includes('as="image"'));
  assert.equal(images.length, 1);
  assert.match(images[0], /fetchpriority="high"/iu);
  const room = images[0].match(/href="([^"]+-room\.webp)"/u)?.[1];
  assert.ok(room && css.includes(room));

  assert.ok(!preloads.some(link => link.includes('as="font"')));
  const faces = css.match(/@font-face\s*\{[^}]*\}/gu) ?? [];
  for (const family of ["Inter", "JetBrains Mono"]) assert.ok(faces.some(face => face.includes(family)), family);
  for (const face of faces) {
    assert.match(face, /src:\s*url\(["']?\/assets\/[^)]+\.woff2/u);
    assert.match(face, /font-display:\s*swap/u);
  }
});

function sectionHtml(id) {
  const section = html.match(new RegExp(`<section [^>]*id="${ id }"[^>]*>(.*?)</section>`, "su"))?.[1];
  assert.ok(section, `Missing homepage section #${ id }`);
  return section;
}

function labelText(markup) {
  return markup.replaceAll(/<[^>]+>/gu, "").trim();
}

function listItemTexts(markup) {
  return [...markup.matchAll(/<li[^>]*>([^<]+)<\/li>/gu)].map(match => match[1]);
}

test("the homepage links directly to each section and every fragment has a target", () => {
  const sections = ["resume", "projects", "experience", "tech-stack", "connect"];
  for (const section of sections) assert.ok(links.includes(`#${ section }`), section);

  const contactLink = html.match(/<a [^>]*href="#connect"[^>]*>(.*?)<\/a>/su)?.[1];
  assert.ok(contactLink);
  assert.equal(labelText(contactLink), "Get in Touch");

  const fragments = links.filter(link => link.startsWith("#"));
  for (const href of fragments) assert.ok(html.includes(` id="${ href.slice(1) }"`), href);
});

test("the introduction connects backend work to the range of open-source projects", () => {
  const intro = html.match(/<\/h1>\s*<p\b[^>]*>([^<]+)<\/p>/u)?.[1];
  assert.equal(intro, "I’m a senior software engineer and team lead. I’ve built backends for payroll and payments."
  + " My open-source projects range from a Node.js framework to a Git review app.");
});

test("the homepage preserves the project repository links", () => {
  const repositories = [
    "https://github.com/foxifyjs/foxify",
    "https://github.com/ardalanamini/node-kutt",
    "https://github.com/ardalanamini/auto-changelog",
    "https://github.com/ardalanaminidotcom/diffest",
    "https://github.com/ardalanamini/prototyped.js",
  ];

  for (const url of repositories) assert.ok(links.includes(url), url);
});

test("the résumé lists four skills and offers a printable copy with contact links", () => {
  const resume = sectionHtml("resume");
  const button = resume.match(/<button[^>]*>(.*?)<\/button>/su)?.[1];
  assert.ok(button);
  assert.equal(labelText(button), "Print or save PDF");

  const skills = listItemTexts(resume);
  assert.deepEqual(skills, ["Backend architecture", "Team leadership", "Service reliability", "Developer tools"]);
  assert.deepEqual(destinations(resume), destinations(sectionHtml("connect")));
});

test("the project browser explains search and lists releases newest first with Diffest selected", () => {
  const projects = sectionHtml("projects");
  assert.match(projects, /<\/h2>\s*<p\b[^>]*>Explore my open-source projects by name or technology\.<\/p>/u);
  assert.match(projects, /<input [^>]*type="search"/u);

  const folders = [...projects.matchAll(/<button [^>]*aria-pressed="(true|false)"[^>]*>(.*?)<\/button>/gsu)];
  assert.deepEqual(folders.map(([, pressed, label]) => [pressed, labelText(label)]), [
    ["true", "Diffest"],
    ["false", "GitHub Automatic Changelog"],
    ["false", "Kutt.it Node.js Client"],
    ["false", "Foxify"],
    ["false", "Prototyped.js"],
  ]);
  assert.ok(labelText(projects).includes("Desktop app · Dec 2026"));
});

test("the experience timeline lists all roles newest first and offers a sort control", () => {
  const timeline = sectionHtml("experience");
  assert.match(timeline, /<button [^>]*aria-live="polite"[^>]*>.*?Newest first.*?<\/button>/su);

  const companies = [...timeline.matchAll(/<h3[^>]*>([^<]+)<\/h3>/gu)].map(match => match[1]);
  assert.deepEqual(companies, ["XCoins", "AdaKerja", "AInfluencer", "Chibaki", "Jahangostar Pars Raden"]);
  assert.ok(labelText(timeline).includes("Full-time · Remote · Malta"));
  assert.ok(labelText(timeline).includes("cut deployment time by 60%"));
  assert.ok(labelText(timeline).includes("Nest.js · TypeScript · PostgreSQL · Docker · Kubernetes"));
  assert.doesNotMatch(timeline, /<details\b/u);
});

test("the tech stack opens as a grid and offers a list of the same six categories", () => {
  const stack = sectionHtml("tech-stack");
  assert.match(stack, /<button (?=[^>]*aria-pressed="true")[^>]*aria-label="Grid"/u);
  assert.match(stack, /<button (?=[^>]*aria-pressed="false")[^>]*aria-label="List"/u);

  const icons = [...stack.matchAll(/data-icon="([^"]+)"/gu)].map(match => match[1]);
  assert.deepEqual(icons, ["typewriter", "disks", "servers", "lock", "books", "toolbox"]);

  const groups = [...stack.matchAll(/<dt[^>]*>(.*?)<\/dt>\s*<dd[^>]*>(.*?)<\/dd>/gsu)];
  assert.deepEqual(groups.map(([, name, items]) => [
    name.replaceAll("&amp;", "&"),
    listItemTexts(items),
  ]), [
    ["Languages", ["TypeScript", "Go", "PHP", "C++", "Kotlin", "Rust", "CSS"]],
    ["Databases & Storage", ["MongoDB", "PostgreSQL", "Redis", "S3"]],
    ["Infrastructure", ["Kubernetes", "Docker", "AWS", "Terraform", "DigitalOcean", "Grafana", "Sentry"]],
    ["Security", ["OAuth2", "JWT", "TLS/SSL", "Pen-testing"]],
    [
      "Frameworks & Libraries",
      ["Nest.js", "Fiber", "Spring", "React.js", "Next.js", "Express", "Laravel", "JUnit", "Jest"],
    ],
    [
      "Tools",
      ["Jira", "GitHub", "GitLab", "Linear", "Trello", "Zed", "Visual Studio Code", "WebStorm", "GoLand", "Git"],
    ],
  ]);
});

test("Get in touch offers Say hello by email and three labeled social links", () => {
  const contact = sectionHtml("connect");
  const actions = [...contact.matchAll(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gsu)];
  assert.deepEqual(actions.map(([, href, label]) => [labelText(label), href]), [
    ["Say hello", "mailto:ardalanamini22@gmail.com"],
    ["GitHub", "https://github.com/ardalanamini"],
    ["LinkedIn", "https://www.linkedin.com/in/ardalanamini/"],
    ["Telegram", "https://t.me/ardalanamini"],
  ]);
});

test("the footer keeps the copyright and offers Back to top as a button", () => {
  const footer = html.match(/<footer\b[^>]*>(.*?)<\/footer>/su)?.[1];
  assert.ok(footer);
  assert.match(labelText(footer), /© \d{4} Ardalan Amini\s*\/\/ ALL RIGHTS RESERVED/u);
  assert.match(footer, /<button [^>]*aria-label="Back to top"/u);
  assert.ok(!destinations(footer).includes("#top"));
});
