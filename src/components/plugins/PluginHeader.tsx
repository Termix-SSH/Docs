import React from "react";
import Link from "@docusaurus/Link";
import PluginIcon from "./PluginIcon";
import { findPlugin, versionPath } from "./data";
import styles from "./plugins.module.css";

/** The top of every plugin page: name, what it does, version and links. */
export default function PluginHeader({
  id,
  version,
  overview,
}: {
  id: string;
  version: string;
  overview: boolean;
}): React.ReactNode {
  const plugin = findPlugin(id);
  if (!plugin) return null;
  const current = plugin.versions.find((v) => v.version === version);
  const isLatest = current?.latest ?? version === plugin.latest;
  const base = versionPath(id, version, isLatest);

  return (
    <header className={styles.header}>
      <p>This plugin is <Link to="/guide/plugins#no-longer-maintained">no longer maintained</Link>.</p>
      {overview ? (
        <>
          <div className={styles.titleRow}>
            <span className={styles.titleIcon}>
              <PluginIcon name={plugin.icon} size={22} />
            </span>
            <h1 className={styles.title}>{plugin.name}</h1>
          </div>
          <p className={styles.lede}>{plugin.description}</p>
        </>
      ) : (
        <Link to={base} className={styles.crumb}>
          <PluginIcon name={plugin.icon} size={14} /> {plugin.name}
        </Link>
      )}
      <div className={overview ? styles.meta : styles.metaSmall}>
        <span>v{version}</span>
        <span>{plugin.category}</span>
        <Link href={plugin.repository}>Source</Link>
        {plugin.apiPath && isLatest && <Link to={plugin.apiPath}>API</Link>}
        <Link to={`${base}#changelog`}>Changelog</Link>
      </div>
      {overview && plugin.videoId && /^[A-Za-z0-9_-]{11}$/.test(plugin.videoId) && (
        <div className={styles.video}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${plugin.videoId}?rel=0`}
            title={`${plugin.name} demo video`}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      )}
      {overview && isLatest && plugin.features.length > 0 && (
        <ul className={styles.features}>
          {plugin.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      )}
    </header>
  );
}
