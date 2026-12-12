import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { URL } from "node:url";

const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const links = [...html.matchAll(/<a [^>]*href="([^"]+)"/gu)].map(match => match[1]);

test("the homepage links directly to each section and every fragment has a target", () => {
  const sections = ["resume", "projects", "experience", "tech-stack", "connect"];
  for (const section of sections) assert.ok(links.includes(`#${ section }`), section);

  const fragments = links.filter(link => link.startsWith("#"));
  for (const href of fragments) assert.ok(html.includes(` id="${ href.slice(1) }"`), href);
});

test("the homepage preserves the email, social profiles and project repositories", () => {
  const destinations = [
    "mailto:ardalanamini22@gmail.com",
    "https://github.com/ardalanamini",
    "https://www.linkedin.com/in/ardalanamini/",
    "https://t.me/ardalanamini",
    "https://github.com/foxifyjs/foxify",
    "https://github.com/ardalanamini/node-kutt",
    "https://github.com/ardalanamini/auto-changelog",
    "https://github.com/ardalanamini/prototyped.js",
  ];

  for (const url of destinations) assert.ok(links.includes(url), url);
});

test("the project browser offers search and opens Foxify by default", () => {
  const projects = html.match(/<section [^>]*id="projects"[^>]*>(.*?)<\/section>/su)?.[1];
  assert.ok(projects);
  assert.match(projects, /<input [^>]*type="search"/u);

  const folders = [...projects.matchAll(/<button [^>]*aria-pressed="(true|false)"[^>]*>(.*?)<\/button>/gsu)];
  assert.deepEqual(folders.map(([, pressed, label]) => [pressed, label.replaceAll(/<[^>]+>/gu, "").trim()]), [
    ["true", "Foxify"],
    ["false", "Kutt.it Node.js Client"],
    ["false", "Github Automatic Changelog"],
    ["false", "Prototyped.js"],
  ]);
});

test("the experience timeline lists all roles newest first and offers a sort control", () => {
  const timeline = html.match(/<section [^>]*id="experience"[^>]*>(.*?)<\/section>/su)?.[1];
  assert.ok(timeline);
  assert.match(timeline, /<button [^>]*aria-live="polite"[^>]*>.*?Newest first.*?<\/button>/su);

  const companies = [...timeline.matchAll(/<h3[^>]*>([^<]+)<\/h3>/gu)].map(match => match[1]);
  assert.deepEqual(companies, ["Xcoins", "AdaKerja", "AInfluencer", "Chibaki", "Jahangostar Pars Raden"]);
});

test("the tech stack opens as a grid and offers a list of the same four categories", () => {
  const stack = html.match(/<section [^>]*id="tech-stack"[^>]*>(.*?)<\/section>/su)?.[1];
  assert.ok(stack);
  assert.match(stack, /<button (?=[^>]*aria-pressed="true")[^>]*aria-label="Grid"/u);
  assert.match(stack, /<button (?=[^>]*aria-pressed="false")[^>]*aria-label="List"/u);

  const groups = [...stack.matchAll(/<dt[^>]*>(.*?)<\/dt>\s*<dd[^>]*>(.*?)<\/dd>/gsu)];
  assert.deepEqual(groups.map(([, name, items]) => [
    name.replaceAll("&amp;", "&"),
    [...items.matchAll(/<li[^>]*>([^<]+)<\/li>/gu)].map(match => match[1]),
  ]), [
    ["Languages", ["TypeScript", "Go", "PHP", "C++"]],
    ["Databases & Storage", ["MongoDB", "PostgreSQL", "Redis", "S3"]],
    ["Infrastructure", ["Kubernetes", "Docker", "AWS", "Terraform"]],
    ["Security", ["OAuth2", "JWT", "TLS/SSL", "Pen-testing"]],
  ]);
});
