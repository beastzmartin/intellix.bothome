'use client';
import { useState } from 'react';
import { Choice, Rows, Tag } from './Demo';
import { AccountLink } from './Navigation';
const options = ['Work management', 'Attendance', 'HRMS', 'Payroll', 'Automation', 'Intellix AI'];
export function Pricing() {
  const [scope, setScope] = useState('Organization'),
    [mode, setMode] = useState('Modular'),
    [frequency, setFrequency] = useState('Monthly'),
    [seats, setSeats] = useState(12),
    [mods, setMods] = useState(options.slice(0, 2));
  const personal = scope === 'Personal';
  const chosen = personal ? ['Personal tasks'] : mode === 'Plan-based' ? options : mods;
  return (
    <section className="pricing-chapter wrap" id="pricing">
      <div className="section-copy">
        <div className="eyebrow">
          <span className="eyeline" />
          PLANS & ONBOARDING
        </div>
        <h2>
          Build the workspace
          <br />
          your team needs.
        </h2>
        <p>
          Compare a personal workspace, an organization plan and individual modules with a sample
          configuration.
        </p>
        <ol className="onboard">
          {[
            'Create and verify your account',
            'Launch a workspace or join an invitation',
            'Choose a plan or individual modules',
            'Invite teammates, departments and clients',
          ].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
        <div className="buttons">
          <AccountLink className="text-link">Create account</AccountLink>
          <AccountLink className="text-link" path="/activate">
            Activate invitation
          </AccountLink>
        </div>
      </div>
      <div className="config-card">
        <div className="line">
          <h3>Workspace configuration</h3>
          <Tag>Sample</Tag>
        </div>
        <div className="toolbar">
          <Choice
            label="Workspace"
            value={scope}
            items={['Organization', 'Personal']}
            onChange={setScope}
          />
          {!personal && (
            <>
              <Choice
                label="Billing model"
                value={mode}
                items={['Modular', 'Plan-based']}
                onChange={setMode}
              />
              <Choice
                label="Frequency"
                value={frequency}
                items={['Monthly', 'Annual']}
                onChange={setFrequency}
              />
            </>
          )}
        </div>
        {!personal && (
          <>
            <label className="seat-control">
              <span>
                Seats <b>{seats}</b>
              </span>
              <input
                aria-label="Seat count"
                type="range"
                min="1"
                max="100"
                value={seats}
                onChange={(e) => setSeats(+e.target.value)}
              />
            </label>
            <div className="module-choices">
              {options.map((x) => (
                <label key={x}>
                  <input
                    type="checkbox"
                    disabled={mode === 'Plan-based'}
                    checked={chosen.includes(x)}
                    onChange={() =>
                      setMods(mods.includes(x) ? mods.filter((m) => m !== x) : [...mods, x])
                    }
                  />
                  {x}
                </label>
              ))}
            </div>
          </>
        )}
        <Rows
          pairs={[
            [
              'Summary',
              personal ? 'Free personal workspace' : seats + ' seats · ' + frequency.toLowerCase(),
            ],
            ['Modules', chosen.join(', ') || 'Select modules above'],
          ]}
        />
        <AccountLink path="/pricing" className="btn secondary small">
          View current pricing
        </AccountLink>
        <details>
          <summary>Billing capabilities</summary>
          <p>
            Plans, modular seats, payment verification, GST invoices and workspace wallet records
            are documented in the application. Official terms and amounts are available on the
            pricing page.
          </p>
        </details>
      </div>
    </section>
  );
}
