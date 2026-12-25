import Image from "next/image";
import profileImg from "../../profile.webp";
import {
  heroTitle,
  heroLede,
  heroMeta,
  heroCta,
  heroProfileLinkLabels,
} from "../data/hero";
import { site } from "../data/site";

/**
 * A statement, one primary way out of it, and the person making it.
 *
 * What was removed here and why: three stat cards, ten stack pills, a second
 * competing call to action, and three staggered entrance animations. Each is
 * a recognisable template signature, and together they were the loudest part
 * of the page — the visitor met a wall of badges before a single sentence
 * about the work. LinkedIn and GitHub sit beside the primary action as quiet
 * text links so a recruiter does not have to reach the footer to verify the
 * profile, without turning the hero back into a badge wall.
 *
 * The portrait moved up from About. It gives the first screen a human subject
 * instead of leaving two thirds of it empty, and it stops the About section
 * from opening with an oversized headshot beside an oversized paragraph.
 */
export default function Hero() {
  const profileLinks = heroProfileLinkLabels
    .map((label) => site.links.find((link) => link.label === label))
    .filter(Boolean);

  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-content">
        <h1 className="hero-title">{heroTitle}</h1>
        <p className="hero-lede">{heroLede}</p>
        <p className="hero-meta">{heroMeta}</p>
        <div className="hero-actions">
          <a className="hero-cta" href={heroCta.href}>
            {heroCta.label}
          </a>
          <ul className="hero-profile-links" aria-label="Profile links">
            {profileLinks.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <figure className="hero-portrait">
        <div className="hero-portrait-frame">
          <Image
            src={profileImg}
            alt={`Portrait of ${site.name}`}
            width={280}
            height={280}
            className="hero-portrait-image"
            priority
          />
        </div>
        <figcaption>{site.location}</figcaption>
      </figure>
    </section>
  );
}
