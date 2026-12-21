import React from "react";
import env from "@site/src/data/env.json";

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
          <th>Variable</th>
          <th>Default</th>
          <th>What it does</th>
        </tr>
      </thead>
      <tbody>
        {vars.map((v) => (
          <tr key={v.name} id={`env-${v.name.toLowerCase()}`}>
            <td>
              <code>{v.name}</code>
              {v.required && <> (required)</>}
              {v.docker && <> (Docker only)</>}
            </td>
            <td>{v.default ? <code>{v.default}</code> : null}</td>
            <td>{v.description}</td>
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
