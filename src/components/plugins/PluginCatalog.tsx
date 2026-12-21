import React, { useMemo, useState } from "react";
import Link from "@docusaurus/Link";
import { byRisk, CAPABILITIES, COMMUNITY_PLUGINS } from "./data";
import { useLiveRegistry } from "./live";
import styles from "./plugins.module.css";

type Sort = "name" | "downloads";

interface Entry {
  id: string;
  name: string;
  description: string;
  category: string;
  author: string;
  latest: string;
  prerelease: boolean;
  capabilities: string[];
  docs: string;
  repository: string;
}

function formatCount(count: number): string {
  if (count < 1000) return String(count);
  if (count < 1_000_000)
    return `${(count / 1000).toFixed(count < 10_000 ? 1 : 0)}k`;
  return `${(count / 1_000_000).toFixed(1)}M`;
}

function isSevere(capability: string): boolean {
  const risk = CAPABILITIES.get(capability)?.risk;
  return risk === "critical" || risk === "high";
}

/** Every community plugin as a list, one row each. */
export default function PluginCatalog(): React.ReactNode {
  const live = useLiveRegistry();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("name");

  const entries = useMemo<Entry[]>(() => {
    return (live.community ?? COMMUNITY_PLUGINS).map((p) => ({
      ...p,
      capabilities: byRisk(p.capabilities),
    }));
  }, [live.community]);

  const categories = useMemo(
    () => [...new Set(entries.map((p) => p.category))].sort(),
    [entries],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const downloads = (p: Entry) => live.downloads.get(p.id) ?? 0;
    return entries
      .filter(
        (p) =>
          (!category || p.category === category) &&
          (!q ||
            p.name.toLowerCase().includes(q) ||
            p.id.includes(q) ||
            p.author.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)),
      )
      .sort((a, b) =>
        sort === "downloads"
          ? downloads(b) - downloads(a) || a.name.localeCompare(b.name)
          : a.name.localeCompare(b.name),
      );
  }, [entries, query, category, sort, live.downloads]);

  return (
    <div className={styles.catalog}>
      <h1>Plugins</h1>
      <p className={styles.intro}>
        Plugins made by the community. Install them from the Plugins tab in
        Termix.
      </p>

      <div className={styles.toolbar}>
        <label className={styles.search}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${entries.length} plugins`}
            aria-label="Search plugins"
          />
        </label>
        <div className={styles.toolbarEnd}>
          <select
            className={styles.select}
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            aria-label="Sort"
          >
            <option value="name">Name</option>
            <option value="downloads">Most downloaded</option>
          </select>
        </div>
      </div>

      <div className={styles.chips}>
        {[null, ...categories].map((c) => (
          <button
            key={c ?? "__all"}
            type="button"
            className={category === c ? styles.active : undefined}
            onClick={() => setCategory(c)}
          >
            {c ?? "All categories"}
          </button>
        ))}
      </div>

      {rows.length > 0 ? (
        <div className={styles.list}>
          {rows.map((p) => (
            <PluginRow
              key={p.id}
              plugin={p}
              downloads={live.downloads.get(p.id) ?? 0}
            />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>
          {entries.length === 0
            ? "No community plugins yet."
            : "Nothing matches that."}
        </p>
      )}

      <p className={styles.note}>
        Community plugins are reviewed before they are listed, but Termix does
        not make them. An admin turns them on in Termix under Plugins,
        Registries. <Link to="/develop/community-registry">Submit yours</Link>.
      </p>
    </div>
  );
}

function PluginRow({
  plugin,
  downloads,
}: {
  plugin: Entry;
  downloads: number;
}): React.ReactNode {
  const severe = plugin.capabilities.filter(isSevere);
  const facts = [
    plugin.author,
    plugin.latest && `v${plugin.latest}`,
    plugin.category,
    downloads > 0 &&
      `${formatCount(downloads)} ${downloads === 1 ? "download" : "downloads"}`,
    severe.length > 0
      ? (CAPABILITIES.get(severe[0])?.title ?? severe[0])
      : "No access to your servers",
  ].filter(Boolean) as string[];

  return (
    <div className={styles.row}>
      <div className={styles.rowTitle}>
        <Link
          to={plugin.docs}
          className={styles.rowName}
          target="_blank"
          rel="noopener noreferrer"
        >
          {plugin.name}
        </Link>
        {plugin.prerelease && <span className={styles.badge}>Beta</span>}
        <Link href={plugin.repository} className={styles.rowSource}>
          Source
        </Link>
      </div>
      <div className={styles.rowDesc}>{plugin.description}</div>
      <div className={styles.facts}>{facts.join(" | ")}</div>
    </div>
  );
}
