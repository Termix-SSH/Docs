import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import ThemedImage from "@theme/ThemedImage";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Sponsors from "../components/sponsors";
import { Compose, DockerRun } from "../components/install/Compose";

import styles from "./index.module.css";

const GOAL = "Connect to and manage your servers from web, desktop and phone.";

export default function Home(): ReactNode {
  return (
    <Layout
      title={GOAL}
      description={`Termix is free and open source. ${GOAL}`}
    >
      <main className={styles.page}>
        <section className={styles.top}>
          <h1 className={styles.title}>Termix</h1>
          <p className={styles.goal}>{GOAL}</p>
          <p className={styles.dim}>Free and open source.</p>
          <div className={styles.links}>
            <Link className={styles.main} to="/install">
              Install
            </Link>
            <Link className={styles.button} to="/intro">
              Docs
            </Link>
            <Link className={styles.button} href="https://demo.termix.site/">
              Demo
            </Link>
            <Link className={styles.button} to="/install#apps">
              Downloads
            </Link>
          </div>
        </section>

        <ThemedImage
          className={styles.shot}
          alt="Termix with two terminals side by side"
          width={1440}
          height={900}
          sources={{
            light: useBaseUrl("/img/home/app-light.png"),
            dark: useBaseUrl("/img/home/app-dark.png"),
          }}
        />

        <section className={styles.section}>
          <h2>Install</h2>
          <Compose />
          <p>
            Run <code>docker compose up -d</code>. Or without Compose:
          </p>
          <DockerRun />
          <p>
            Then open <code>http://your-server:8080</code> and make the admin
            account. Other ways are on the{" "}
            <Link to="/install">install page</Link>.
          </p>
        </section>
      </main>
      <Sponsors />
    </Layout>
  );
}
