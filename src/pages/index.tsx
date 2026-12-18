import type { ReactNode } from "react";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import ThemedImage from "@theme/ThemedImage";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Sponsors from "../components/sponsors";
import { DockerRun } from "../components/install/Compose";

import styles from "./index.module.css";

const GOAL =
  "Connect to and look after your own servers from web, desktop and phone.";

const FEATURES: { text: string; to: string }[] = [
  {
    text: "SSH terminal with split screen, and your snippets, macros and history beside it",
    to: "/guide/terminal",
  },
  { text: "Files over SFTP, FTP, WebDAV and SMB", to: "/guide/files" },
  {
    text: "Remote desktop over RDP, VNC and Telnet",
    to: "/guide/remote-desktop",
  },
  { text: "Docker containers and stacks", to: "/guide/docker" },
  { text: "SSH tunnels that reconnect on their own", to: "/guide/tunnels" },
  { text: "Host status, stats and alerts", to: "/guide/stats" },
  { text: "Share hosts with other users, with roles", to: "/guide/sharing" },
  {
    text: "Sign in with SSO, authenticator codes or passkeys",
    to: "/guide/login",
  },
];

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
          <p className={styles.dim}>
            Free and open source. You run the server, then use it from a
            browser, the desktop app or the phone app.
          </p>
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
          <h2>Start it</h2>
          <p>On any machine with Docker:</p>
          <DockerRun />
          <p>
            Then open <code>http://your-server:8080</code> and make the admin
            account. Compose, Kubernetes and Proxmox are on the{" "}
            <Link to="/install">install page</Link>.
          </p>
        </section>

        <section className={styles.section}>
          <h2>What it does</h2>
          <ul className={styles.list}>
            {FEATURES.map((f) => (
              <li key={f.to}>
                <Link to={f.to}>{f.text}</Link>
              </li>
            ))}
          </ul>
          <p>
            Tools made by other people come as{" "}
            <Link to="/guide/plugins">plugins</Link> from the community
            registry.
          </p>
        </section>
      </main>
      <Sponsors />
    </Layout>
  );
}
