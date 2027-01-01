---
title: Dependencies and scan findings
description: How Termix picks, gets and tracks libraries, and when a scan finding blocks a release.
---

# Dependencies and scan findings

This applies to every Termix repo that ships code.

## Picking a library

A new library has to be needed, maintained, and under a license that lets Termix ship it under Apache 2.0. A maintainer checks this when it is added, and prefers code already in Termix or a small own implementation over a new package.

## Getting it

- npm packages come only from the npm registry, over HTTPS, with a SHA-512 hash in the lockfile. CI fails on anything else.
- Rust crates come from crates.io, pinned in `Cargo.lock`.
- New versions wait at least 3 days before they are used. Security fixes skip the wait.
- Install scripts of dependencies are off, apart from a short list of native modules.
- GitHub Actions are pinned by commit, except the project's own shared workflows. Docker base images are pinned by digest.

## Tracking it

`package.json`, the lockfiles and `Cargo.lock` list everything. Dependabot opens updates, GitHub's dependency alerts watch for new advisories, and osv-scanner runs on every pull request. Releases carry an SBOM, see [verify your download](verify.md).

## Vulnerabilities in dependencies

- A known vulnerability with a fixed version, or a package reported as malicious, fails CI and the release gate. It is updated before the next release.
- Critical and high ones that affect users are fixed and released within 30 days, medium and low ones within 60.
- One with no fixed version is listed as a warning. If it affects users we work around it or replace the library.
- One that does not affect Termix is recorded in `openvex.json` in that repo (an [OpenVEX](https://openvex.dev/) document with the reason) and in `osv-scanner.toml` with a date to look at it again. CI fails if the two disagree in repos with an `openvex.json`.

The files: [Termix](https://github.com/Termix-SSH/Termix/blob/main/openvex.json), [Mobile](https://github.com/Termix-SSH/Mobile/blob/main/openvex.json), [Docs](https://github.com/Termix-SSH/Docs/blob/main/openvex.json).

## The Docker image

The image is built again under the same version when Debian, Node or nginx get security fixes. Scanners like Trivy or Grype still list findings in its Debian packages, mostly ones Debian has no fix for yet. One that Debian fixed goes away with the next build, so pull the image again.

## Licenses

Libraries that end up in a release must be under an OSI approved license that fits with Apache 2.0, like MIT, ISC, BSD, Apache 2.0, MPL 2.0, or LGPL when it is loaded as a separate library. Fonts may be under the OFL. GPL, AGPL, source available and non commercial licenses are not linked into Termix. A library that breaks this is removed or replaced before the next release. System packages in the Docker image keep their own licenses.

## Code scanning

- CodeQL scans the main branch and pull requests to it. zizmor scans the workflows and fails a pull request on a high finding.
- A release is refused while there is a new high or critical CodeQL alert. An alert is fixed, or closed with a written reason why it cannot be used.
- Medium and low findings are fixed as part of normal work.
