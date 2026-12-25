import { describe, expect, it } from "vitest";
import { caseStudy } from "../app/data/work.js";
import { genaiWork } from "../app/data/genai.js";
import { knowledgeChunks } from "../lib/rag/knowledge-base.js";

describe("AI-assisted delivery copy", () => {
  it("describes individual Claude Code use without team-leadership claims", () => {
    const aiDelivery = genaiWork.find((item) => item.title === "AI-assisted delivery");
    const relevantChunks = knowledgeChunks.filter((chunk) =>
      ["work-oao-banking", "exp-cognizant-lead", "genai-craft-architecture"].includes(chunk.id)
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
});
