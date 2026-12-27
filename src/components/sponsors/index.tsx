import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Translate from "@docusaurus/Translate";
import Heading from "@theme/Heading";
import sponsorsData from "../../../static/sponsors.json";
import styles from "./styles.module.css";

type Sponsor = {
  name: string;
  href: string;
  logo: string;
};

const SponsorList: Sponsor[] = sponsorsData.sponsors;

export default function Sponsors(): ReactNode {
  return (
    <section className={styles.sponsors}>
      <div className={styles.inner}>
        <Heading as="h2" className={styles.sponsorsTitle}>
          <Translate id="sponsors.title">{"Sponsors"}</Translate>
        </Heading>
        <p className={styles.sponsorsSubtitle}>
          <Translate
            id="sponsors.placement"
            values={{
              email: <a href="mailto:mail@termix.site">mail@termix.site</a>,
            }}
          >
            {
              "Interested in a paid placement to support development? Email {email}."
            }
          </Translate>{" "}
        </p>
        <div className={styles.sponsorsGrid}>
          {SponsorList.map((sponsor) => (
            <a
              key={sponsor.name}
              className={styles.sponsorLink}
              href={sponsor.href}
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              <img
                className={styles.sponsorLogo}
                src={sponsor.logo}
                alt={sponsor.name}
              />
            </a>
          ))}
        </div>
        <p className={styles.sponsorsFootnote}>
          <Translate
            id="sponsors.vps"
            values={{
              sponsor: (
                <a
                  href="https://ginernet.com/"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                >
                  GINERNET
                </a>
              ),
              guide: (
                <Link to="/install/ginernet">
                  <Translate id="sponsors.guide">
                    {"deployment guide"}
                  </Translate>
                </Link>
              ),
            }}
          >
            {
              "Want to run Termix on a cloud VPS instead of your own hardware? Our sponsor {sponsor} is one option, with a step-by-step {guide} in the docs."
            }
          </Translate>{" "}
        </p>
      </div>
    </section>
  );
}
