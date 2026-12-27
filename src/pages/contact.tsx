import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import Layout from "@theme/Layout";
import styles from "./simple.module.css";

export default function Contact(): ReactNode {
  return (
    <Layout
      title={translate({ id: "contact.title", message: "Contact" })}
      description={translate({
        id: "contact.description",
        message: "How to reach the Termix team.",
      })}
    >
      <main className={styles.page}>
        <h1>
          <Translate id="contact.title">{"Contact"}</Translate>
        </h1>
        <p>
          <Translate
            id="contact.email"
            values={{
              email: (
                <Link href="mailto:mail@termix.site">mail@termix.site</Link>
              ),
            }}
          >
            {"Email {email} for business, sponsorship and anything else."}
          </Translate>
        </p>
        <p>
          <Translate
            id="contact.help"
            values={{
              issue: (
                <Link href="https://github.com/Termix-SSH/Termix/issues/new/choose">
                  <Translate id="contact.issue">{"issue on GitHub"}</Translate>
                </Link>
              ),
              discord: (
                <Link href="https://discord.gg/jVQGdvHDrf">Discord</Link>
              ),
              advisories: (
                <Link href="https://github.com/Termix-SSH/Termix/security/advisories/new">
                  <Translate id="contact.advisories">
                    {"GitHub security advisories"}
                  </Translate>
                </Link>
              ),
            }}
          >
            {
              "For bugs and feature requests, open an {issue}. For questions, join the {discord}. Report security problems privately through {advisories}."
            }
          </Translate>
        </p>{" "}
      </main>
    </Layout>
  );
}
