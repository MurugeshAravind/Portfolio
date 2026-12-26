import { metrics } from "./metrics";

/**
 * The two pieces of work that get written as prose rather than as cards.
 *
 * The case study structure is deliberate: what it was, what was actually hard
 * about it, what shipped, and the award. Numbers live inside the sentences —
 * there are no metric badges anywhere on this site by design, because a row of
 * three stat tiles under a heading is the most reliable tell that a portfolio
 * was generated rather than written.
 */

export const caseStudy = {
  id: "open-account-online",
  title: "Open Account Online",
  meta: "Cognizant, Aug 2022 to present · Banking onboarding",
  paragraphs: [
    "OAO is the customer onboarding platform for a major retail bank. Thousands of customers open accounts through it every day, and I build and maintain frontend features for it in React and TypeScript, as I have since August 2022.",
    "Banking compliance is not a checklist you bolt on at the end. PII masking, secure rendering, and role-based access control all had to be correct before a single line reached production, which is a different kind of pressure from shipping a feature and watching the graphs. I implement those controls as part of my individual feature delivery and verify them with automated tests.",
    `What shipped: page loads and Core Web Vitals improved by 25% through lazy loading, memoization, and Redux Toolkit state management; automated tests I contributed that helped covered areas reach ${metrics.testCoverage.text} coverage; and maintainable code other engineers can pick up.`,
  ],
  quote: {
    text: "Recognised with the 'Doing The Right Thing' award for delivery quality on the OAO platform.",
    attribution: "Cognizant, 2025",
  },
  note: "I use Claude Code in my delivery workflow for planning, implementation, debugging, and tests, and I review its output before it reaches the codebase.",
};

export const migration = {
  id: "angular-react-migration",
  title: "Red Hat Process Automation Manager",
  subtitle: "Angular to React migration",
  meta: "Infosys · Jun 2020 to Apr 2022",
  body: `I contributed to the migration of a ${metrics.usersServed.text}-user workflow platform, helping rework the single-page app for scalability and maintainability. Load times came down ${metrics.loadTimeReduction.text} and Lighthouse scores rose 20 points through code-splitting, lazy loading, tree-shaking, and Webpack bundle optimization. Daily active users grew 15% in the six months after release. Insta Award, Infosys 2021.`,
};
