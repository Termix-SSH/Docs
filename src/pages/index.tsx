import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Translate, { translate } from "@docusaurus/Translate";
import Layout from "@theme/Layout";
import ThemedImage from "@theme/ThemedImage";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Sponsors from "../components/sponsors";
import { Compose, DockerRun } from "../components/install/Compose";

import styles from "./index.module.css";

export default function Home(): ReactNode {
  const goal = translate({
    id: "home.goal",
    message: "Connect to and manage your servers from web, desktop and phone.",
  });
  return (
    <Layout
      title={goal}
      description={translate(
        {
          id: "home.description",
          message: "Termix is free and open source. {goal}",
        },
        { goal },
      )}
    >
      <main className={styles.page}>
        <section className={styles.top}>
          <h1 className={styles.title}>Termix</h1>
          <p className={styles.goal}>{goal}</p>
          <p className={styles.dim}>
            <Translate id="home.free">{"Free and open source."}</Translate>
          </p>
          <div className={styles.links}>
            <Link className={styles.main} to="/install">
              <Translate id="home.install">{"Install"}</Translate>
            </Link>
            <Link className={styles.button} to="/intro">
              <Translate id="home.docs">{"Docs"}</Translate>
            </Link>
            <Link className={styles.button} href="https://demo.termix.site/">
              <Translate id="home.demo">{"Demo"}</Translate>
            </Link>
            <Link className={styles.button} to="/install#apps">
              <Translate id="home.downloads">{"Downloads"}</Translate>
            </Link>
          </div>
        </section>

        <ThemedImage
          className={styles.shot}
          alt={translate({
            id: "home.shot",
            message: "Termix with two terminals side by side",
          })}
          width={1440}
          height={900}
          sources={{
            light: useBaseUrl("/img/home/app-light.png"),
            dark: useBaseUrl("/img/home/app-dark.png"),
          }}
        />

        <section className={styles.section}>
          <h2>
            <Translate id="home.install">{"Install"}</Translate>
          </h2>
          <Compose />
          <p>
            <Translate
              id="home.compose"
              values={{ command: <code>docker compose up -d</code> }}
            >
              {"Run {command}. Or without Compose:"}
            </Translate>{" "}
          </p>
          <DockerRun />
          <p>
            <Translate
              id="home.open"
              values={{
                address: <code>http://your-server:8080</code>,
                page: (
                  <Link to="/install">
                    <Translate id="home.installPage">
                      {"install page"}
                    </Translate>
                  </Link>
                ),
              }}
            >
              {
                "Then open {address} and make the admin account. Other ways are on the {page}."
              }
            </Translate>{" "}
          </p>
        </section>
      </main>
      <Sponsors />
    </Layout>
  );
}
