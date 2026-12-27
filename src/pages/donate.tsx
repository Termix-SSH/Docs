import type { ReactNode } from "react";
import Translate, { translate } from "@docusaurus/Translate";
import Layout from "@theme/Layout";
import DonatePage from "@site/src/components/DonatePage";
import MonthlyDonations from "@site/src/components/MonthlyDonations";
import styles from "./simple.module.css";

export default function Donate(): ReactNode {
  return (
    <Layout
      title={translate({ id: "donate.title", message: "Donate" })}
      description={translate({
        id: "donate.description",
        message: "Help pay for Termix with a crypto donation.",
      })}
    >
      <main className={styles.page}>
        <h1>
          <Translate id="donate.title">{"Donate"}</Translate>
        </h1>
        <p>
          <Translate id="donate.intro">
            {
              "Termix is free with no paid tier. If it saves you money or time, a donation helps pay for hosting and keeps it going. Scan a code or copy an address."
            }
          </Translate>{" "}
        </p>
        <MonthlyDonations />
        <DonatePage />
        <p className={styles.muted}>
          <Translate
            id="donate.sponsor"
            values={{
              email: <a href="mailto:mail@termix.site">mail@termix.site</a>,
            }}
          >
            {
              "A company that wants a paid sponsor spot in the README can email {email}."
            }
          </Translate>{" "}
        </p>
      </main>
    </Layout>
  );
}
