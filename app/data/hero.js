import { metrics } from "./metrics";

/**
 * Hero copy.
 *
 * AGENTS.md §2 requires copy to live here rather than inside the component, and
 * this is the section where ignoring that rule did real damage: the old hero
 * hardcoded, directly in the JSX, one of the stock phrasings this rewrite set
 * out to remove — where a sweep of the data files would never have found it.
 *
 * That list of phrasings is deliberately written down nowhere in this
 * repository, this file included, so that grepping for them stays a clean
 * signal: a hit means live copy slipped through, never that a comment quoted
 * one. Look them up outside the repo before editing this copy.
 *
 * The h1 leads with the role, the years, and the domain. This is the one screen
 * a visitor is guaranteed to read, and an earlier revision spent it on the
 * telecom years instead, which left level and stack below the fold in the
 * smallest type on the page and said nothing about what the work is. Career
 * totals used to be kept out of the h1 on the grounds that the case study below
 * repeats them; the total is the first thing a recruiter scans for, so it is
 * carried here, read from `metrics` so the h1 cannot drift from the metadata
 * and the social card.
 *
 * The lede then carries the specialisation, regulated systems where PII
 * handling and access control are requirements rather than features, and names
 * the individual delivery work: secure features, tests, and maintainable
 * frontend code.
 *
 * The telecom origin is deliberately absent here. About opens with it and
 * experience.js records it, so a third telling would spend the most valuable
 * line on the page on a job left in 2018.
 *
 * The meta line no longer repeats the job title, since the h1 carries it. It
 * states availability instead, which used to appear only in About's last
 * paragraph and in the page metadata, leaving a recruiter no signal above the
 * fold that the site is a job search.
 */

export const heroTitle = `Software engineer, ${metrics.yearsExperience.text} in, building banking platforms.`;

export const heroLede =
  "I build frontend features for a retail bank's account-opening platform, where PII masking, secure rendering, and role-based access control are compliance requirements rather than a checklist. My work focuses on individual delivery: secure implementation, automated tests, and maintainable React and TypeScript code.";

export const heroMeta =
  "React, TypeScript, AWS, Claude Code · Open to Software Engineer, Frontend Developer, and User Interface Engineer roles in Bengaluru (on-site/hybrid)";

/** The primary call to action. There used to be two (See my work, Download
 *  CV), and the CV then moved to the footer. It is out of the footer for now
 *  while the PDF is regenerated, so the work remains the primary action and
 *  the profile links below are deliberately secondary. */
export const heroCta = { label: "See the work →", href: "#work" };

/**
 * Profile actions shown beside the primary CTA. Labels only: the URLs stay in
 * `site.js`, so the hero, navigation, and footer cannot drift onto different
 * LinkedIn or GitHub accounts. Email and CV actions are intentionally absent
 * until the privacy and PDF-accuracy constraints documented in `site.js` are
 * resolved.
 */
export const heroProfileLinkLabels = ["LinkedIn", "GitHub"];
