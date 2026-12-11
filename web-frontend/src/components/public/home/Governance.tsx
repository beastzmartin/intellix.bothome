'use client';
import { useState } from 'react';
import { Choice, Rows, Tabs, Pane, useDemo, Tag } from './Demo';
import { workspaces } from './model';
const roles = [
  'Organization owner',
  'Workspace administrator',
  'Department manager',
  'Team member',
  'External client',
];
const resources = [
  'Internal tasks',
  'Payroll',
  'Attendance records',
  'Client reports',
  'Automation settings',
];
const access = [
  ['Allowed', 'Allowed', 'Allowed', 'Allowed', 'Allowed'],
  ['Allowed', 'Additional permission required', 'Allowed', 'Allowed', 'Allowed'],
  ['Allowed', 'Restricted', 'Allowed', 'Allowed', 'Additional permission required'],
  ['Allowed', 'Restricted', 'Additional permission required', 'Restricted', 'Restricted'],
  ['Restricted', 'Restricted', 'Restricted', 'Allowed', 'Restricted'],
];
const security = {
  Identity: [
    'Email or WhatsApp verification',
    'Password and Google sign-in',
    'TOTP and recovery codes',
  ],
  Protection: ['Tenant-scoped records', 'Confidential employee fields', 'Protected file access'],
  Governance: ['Granular roles and delegation', 'Audit history', 'Retention settings'],
  Resilience: ['Database backups', 'Recovery procedures', 'Administrative controls'],
};
export function Governance() {
  const { w } = useDemo();
  const [role, setRole] = useState(roles[2]),
    [resource, setResource] = useState(resources[0]),
    [focus, setFocus] = useState('Operations'),
    [group, setGroup] = useState<keyof typeof security>('Identity');
  const chain = [
    'Global account',
    w.name,
    'Operations',
    'Regional services',
    'Field team',
    w.project,
    'Delivery list',
    'Inspection task',
    'Verify entrance',
  ];
  const i = chain.indexOf(focus);
  function branch(index: number): React.ReactNode {
    if (index >= chain.length) return null;
    const name = chain[index];
    return (
      <details key={name} open={index < 3 || undefined}>
        <summary onClick={() => setFocus(name)}>{name}</summary>
        {branch(index + 1)}
      </details>
    );
  }
  return (
    <>
      <div className="two">
        <div className="tree">
          <h4>Workspace hierarchy</h4>
          {branch(0)}
          <details>
            <summary>Other workspaces</summary>
            {workspaces
              .filter((x) => x.name !== w.name)
              .map((x) => (
                <button key={x.name} className="node-button" onClick={() => setFocus(x.name)}>
                  {x.name}
                </button>
              ))}
          </details>
        </div>
        <div className="inset">
          <h4>{focus}</h4>
          <Rows
            pairs={[
              ['Parent', i > 0 ? chain[i - 1] : i === 0 ? 'Account root' : 'Global account'],
              [
                'Scope',
                i < 0
                  ? 'Separate workspace'
                  : i < 2
                    ? 'Tenant boundary'
                    : 'Inherited workspace scope',
              ],
              ['Members', i < 0 ? 'Isolated membership' : w.team.join(', ')],
              ['Resource', i < 0 ? 'Workspace records' : w.project],
            ]}
          />
        </div>
      </div>
      <h4>Permission simulator</h4>
      <div className="toolbar">
        <Choice label="Role" value={role} items={roles} onChange={setRole} />
        <Choice label="Resource" value={resource} items={resources} onChange={setResource} />
        <Tag>{access[roles.indexOf(role)][resources.indexOf(resource)]}</Tag>
      </div>
      <p>
        Entitlement → seat → enabled module → role and delegation. This sample illustrates an access
        decision.
      </p>
      <Tabs
        label="Architecture domains"
        items={Object.keys(security) as (keyof typeof security)[]}
        value={group}
        onChange={setGroup}
      />
      <Pane label="Architecture domains">
        <ul>
          {security[group].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </Pane>
    </>
  );
}
