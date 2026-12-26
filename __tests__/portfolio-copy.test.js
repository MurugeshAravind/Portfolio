import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { aboutParagraphs } from "../app/data/about.js";
import { awards } from "../app/data/awards.js";
import { botConfig } from "../app/data/bot.js";
import { experience } from "../app/data/experience.js";
import { genaiWork } from "../app/data/genai.js";
import { heroLede, heroMeta, heroTitle } from "../app/data/hero.js";
import { labProjects } from "../app/data/projects.js";
import { site } from "../app/data/site.js";
import { caseStudy, migration } from "../app/data/work.js";
import { knowledgeChunks } from "../lib/rag/knowledge-base.js";

const readRepoFile = (relativePath) => readFileSync(join(process.cwd(), relativePath), "utf8");

describe("honest career claims", () => {
  it("describes individual Claude Code use without team-leadership claims", () => {
    const aiDelivery = genaiWork.find((item) => item.title === "AI-assisted delivery");
    const relevantChunks = knowledgeChunks.filter((chunk) =>
      ["work-oao-banking", "exp-cognizant-software-engineer", "genai-craft-architecture"].includes(chunk.id)
    );
    const copy = [
      caseStudy.note,
      aiDelivery?.body,
      ...relevantChunks.flatMap((chunk) => [chunk.content, ...chunk.keywords]),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    expect(caseStudy.note).toContain("Claude Code");
    expect(aiDelivery?.body).toContain("Claude Code");
    expect(relevantChunks).toHaveLength(3);
    expect(copy).not.toContain("cursor");
    expect(copy).not.toContain("github copilot");
    expect(copy).not.toContain("sprint velocity");
    expect(copy).not.toContain("review turnaround");
    expect(copy).not.toContain("mentored junior developers");
    expect(copy).not.toContain("mentoring practice");
    expect(copy).not.toContain("code review standards");
    expect(copy).not.toContain("testing governance");
  });

  it("matches the honest CV and LinkedIn across rendered and chatbot surfaces", () => {
    const smartLeave = labProjects.find((project) => project.id === "smartleave-ai");
    const renderedAndChatbotCopy = [
      site.role,
      heroTitle,
      heroLede,
      heroMeta,
      ...aboutParagraphs,
      ...experience.flatMap((entry) => [entry.role, entry.body]),
      caseStudy.meta,
      ...caseStudy.paragraphs,
      caseStudy.note,
      migration.body,
      ...awards.map((award) => award.context),
      smartLeave?.kicker,
      smartLeave?.description,
      smartLeave?.stack,
      ...genaiWork.flatMap((item) => [item.title, item.body]),
      botConfig.title,
      botConfig.subtitle,
      botConfig.inputPlaceholder,
      ...botConfig.starterPrompts.flatMap((prompt) => [prompt.label, prompt.prompt]),
      ...knowledgeChunks.flatMap((chunk) => [
        chunk.title,
        chunk.contextHeader,
        chunk.content,
        ...chunk.verifiedMetrics,
        ...chunk.keywords,
      ]),
      readRepoFile("app/layout.js"),
      readRepoFile("app/opengraph-image.jsx"),
      readRepoFile("app/api/chat/route.js"),
      readRepoFile("lib/rag/guardrails.js"),
      readRepoFile("README.md"),
    ]
      .filter(Boolean)
      .join("\n")
      .toLowerCase();

    expect(site.role).toBe("Software Engineer");
    expect(experience[0].role).toBe("Software Engineer, Frontend");
    expect(heroMeta).toContain("Software Engineer, Frontend Developer, and User Interface Engineer");
    expect(smartLeave?.kicker).toContain("Frontend-led lab");
    expect(renderedAndChatbotCopy).toContain("claude code");
    expect(renderedAndChatbotCopy).toContain("langchain");
    expect(renderedAndChatbotCopy).toContain("inbox janitor");

    for (const forbidden of [
      "senior frontend engineer",
      "frontend tech lead",
      "tech lead",
      "senior associate, projects",
      "i lead the frontend",
      "leading that work",
      "leading this initiative",
      "led the end-to-end",
      "led code reviews",
      "mentoring practice",
      "mentored junior",
      "review standards",
      "code review standards",
      "test strategy",
      "testing strategy",
      "quality benchmark",
      "team benchmark",
      "coverage benchmark",
      "internal security reference",
      "sprint velocity",
      "review turnaround",
      "micro-frontends",
      "micro-frontend",
      "module federation",
      "full stack",
      "full-stack",
      "live production deployment",
      "production ai",
      "open to senior and lead",
      "senior or lead roles",
      "senior / lead frontend",
      "ui architecture roles",
      "zero production rollbacks",
    ]) {
      expect(renderedAndChatbotCopy).not.toContain(forbidden);
    }
  });
});
