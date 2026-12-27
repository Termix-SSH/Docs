import React from "react";
import Link from "@docusaurus/Link";

import Translate from "@docusaurus/Translate";

import styles from "./styles.module.css";

const CORE_REPO = "https://github.com/Termix-SSH/Termix";

/** Where to get help. Plugin pages point at the plugin's own repo. */
export default function SupportFooter({
  repository,
}: {
  repository?: string;
}): React.ReactNode {
  const repo = repository ?? CORE_REPO;
  return (
    <aside className={styles.support}>
      <p className={styles.title}>
        <Translate id="support.title">{"Need help?"}</Translate>
      </p>
      <p className={styles.body}>
        <Translate
          id="support.body"
          values={{
            issue: (
              <Link to={`${repo}/issues/new/choose`}>
                <Translate id="support.issue">{"issue on GitHub"}</Translate>
              </Link>
            ),
            discord: <Link to="https://discord.gg/jVQGdvHDrf">Discord</Link>,
          }}
        >
          {
            "Found a bug or want something added? Open an {issue}. Questions are welcome in the {discord}."
          }
        </Translate>
      </p>
    </aside>
  );
}
