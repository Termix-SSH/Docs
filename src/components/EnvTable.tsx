import React from "react";
import Translate, { translate } from "@docusaurus/Translate";
import env from "@site/src/data/env.json";

// scripts/i18n.mjs adds the descriptions, so Docusaurus must not look for them.
const lookup = translate;

interface EnvVar {
  name: string;
  description: string;
  default?: string;
  required?: boolean;
  secret?: boolean;
  docker?: boolean;
  deprecated?: string;
}

function Rows({ vars }: { vars: EnvVar[] }): React.ReactNode {
  return (
    <table className="env-table">
      <thead>
        <tr>
          <th>
            <Translate id="env.variable">{"Variable"}</Translate>
          </th>
          <th>
            <Translate id="env.default">{"Default"}</Translate>
          </th>
          <th>
            <Translate id="env.description">{"What it does"}</Translate>
          </th>
        </tr>
      </thead>
      <tbody>
        {vars.map((v) => (
          <tr key={v.name} id={`env-${v.name.toLowerCase()}`}>
            <td>
              <code>{v.name}</code>
              {v.required && (
                <>
                  {" "}
                  <Translate id="env.required">{"(required)"}</Translate>
                </>
              )}
              {v.docker && (
                <>
                  {" "}
                  <Translate id="env.docker">{"(Docker only)"}</Translate>
                </>
              )}
            </td>
            <td>{v.default ? <code>{v.default}</code> : null}</td>
            <td>{lookup({ id: `env.${v.name}`, message: v.description })}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Core env vars in one group, from env.catalog.json in the Termix repo. */
export function CoreEnv({ group }: { group: string }): React.ReactNode {
  const vars = (env.core as EnvVar[]).filter(
    (v) => (v as EnvVar & { group: string }).group === group,
  );
  return vars.length ? <Rows vars={vars} /> : null;
}
