import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Hero from "../app/components/Hero";
import { labProjects } from "../app/data/projects";

vi.mock("next/image", () => ({
  // eslint-disable-next-line @next/next/no-img-element -- test double for next/image
  default: ({ alt }) => <img alt={alt} />,
}));

vi.mock("../profile.webp", () => ({
  default: { src: "/profile.webp" },
}));

describe("hero actions", () => {
  it("keeps the work primary and exposes canonical profile links", () => {
    render(<Hero />);

    expect(screen.getByRole("link", { name: "See the work →" }).getAttribute("href")).toBe("#work");

    const profileLinks = screen.getByRole("list", { name: "Profile links" });
    expect(
      within(profileLinks).getByRole("link", { name: "LinkedIn" }).getAttribute("href"),
    ).toBe("https://linkedin.com/in/murugesh-aravind-0ab64847");
    expect(
      within(profileLinks).getByRole("link", { name: "GitHub" }).getAttribute("href"),
    ).toBe("https://github.com/MurugeshAravind");

    for (const link of within(profileLinks).getAllByRole("link")) {
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }
  });
});

describe("FundScope links", () => {
  it("points to the Netlify deployment and public source, not the reused Vercel domain", () => {
    const fundscope = labProjects.find((project) => project.id === "fundscope");

    expect(fundscope?.live).toBe("https://fundscope.netlify.app");
    expect(fundscope?.live).not.toContain("fundscope-web.vercel.app");
    expect(fundscope?.repo).toBe(
      "https://github.com/MurugeshAravind/zustand-demo",
    );
  });
});
