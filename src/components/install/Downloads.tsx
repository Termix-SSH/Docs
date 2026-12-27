import React from "react";
import Translate, { translate } from "@docusaurus/Translate";
import releases from "@site/src/data/releases.json";

type Platform = "windows" | "macos" | "linux";

const kindLabels = (): Record<string, string> => ({
  nsis: translate({ id: "downloads.exe", message: "Installer (.exe)" }),
  msi: translate({ id: "downloads.msi", message: "Installer (.msi)" }),
  portable: translate({ id: "downloads.portable", message: "Portable" }),
  dmg: translate({ id: "downloads.dmg", message: "Disk image (.dmg)" }),
  appimage: "AppImage",
  deb: translate({ id: "downloads.deb", message: "Debian package (.deb)" }),
  rpm: translate({ id: "downloads.rpm", message: "RPM package (.rpm)" }),
  flatpak: "Flatpak",
});

const archLabels = (): Record<string, string> => ({
  x64: "x64",
  ia32: translate({ id: "downloads.x86", message: "x86 (32-bit)" }),
  arm64: "ARM64",
  armv7l: "ARMv7",
  universal: translate({
    id: "downloads.universal",
    message: "Universal (Intel and Apple Silicon)",
  }),
});

function size(bytes: number): string {
  return `${Math.round(bytes / 1024 / 1024)} MB`;
}

/** Download links for the newest release, read from GitHub at build time. */
export default function Downloads({
  platform,
}: {
  platform: Platform;
}): React.ReactNode {
  const KIND_LABEL = kindLabels();
  const ARCH_LABEL = archLabels();
  const rows = releases.assets
    .map((asset) => {
      const m = /^termix_([a-z]+)_([a-z0-9]+)_(full_)?([a-z]+)\./.exec(
        asset.name,
      );
      if (!m || m[1] !== platform || m[3]) return null;
      // App Store builds and the desktop updater's own files are not downloads.
      if (m[4] === "mas" || m[4] === "update") return null;
      if (asset.name.endsWith(".blockmap")) return null;
      return { ...asset, arch: m[2], kind: m[4] };
    })
    .filter(Boolean) as {
    name: string;
    url: string;
    size: number;
    arch: string;
    kind: string;
  }[];

  if (rows.length === 0) {
    return (
      <p>
        <Translate
          id="downloads.latest"
          values={{
            release: (
              <a href="https://github.com/Termix-SSH/Termix/releases/latest">
                <Translate id="downloads.latestLink">
                  {"latest release"}
                </Translate>
              </a>
            ),
          }}
        >
          {"See the {release}."}
        </Translate>{" "}
      </p>
    );
  }

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>
              <Translate id="downloads.type">{"Type"}</Translate>
            </th>
            <th>
              <Translate id="downloads.cpu">{"CPU"}</Translate>
            </th>
            <th>
              <Translate id="downloads.file">{"File"}</Translate>
            </th>
            <th>
              <Translate id="downloads.size">{"Size"}</Translate>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>{KIND_LABEL[r.kind] ?? r.kind}</td>
              <td>{ARCH_LABEL[r.arch] ?? r.arch}</td>
              <td>
                <a href={r.url}>{r.name}</a>
              </td>
              <td>{size(r.size)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        <Translate
          id="downloads.from"
          values={{
            version: (
              <a href={releases.url}>
                {releases.tag.replace(/-tag$/, "").replace(/^release-/, "v")}
              </a>
            ),
            page: (
              <a href="https://github.com/Termix-SSH/Termix/releases">
                <Translate id="downloads.page">{"releases page"}</Translate>
              </a>
            ),
          }}
        >
          {"These are from {version}. Older versions are on the {page}."}
        </Translate>{" "}
      </p>
    </>
  );
}
