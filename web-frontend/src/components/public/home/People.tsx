'use client';
import { useState } from 'react';
import { Fingerprint, MapPin, QrCode, ScanFace, ShieldCheck } from 'lucide-react';
import { useDemo, usePlayback, Tabs, Pane, Choice, Rows, Tag, Dialog } from './Demo';
import { elapsed, salary } from './model';
const attendanceViews = ['Shift', 'Calendar', 'Requests', 'Offline outbox'] as const;
const modes = ['Office', 'Field duty', 'In transit', 'On-site waiting', 'Remote work'];
const calendarModes = [
  'Status',
  'Hours',
  'Late and overtime',
  'Verification',
  'Shift',
  'Work mode',
];
const requestTypes = [
  'Regularization',
  'Dispute',
  'Overtime',
  'Comp-off',
  'Shift swap',
  'Work mode change',
  'Time correction',
];
export function Attendance() {
  const { s, send } = useDemo();
  const [tab, setTab] = useState<(typeof attendanceViews)[number]>('Shift'),
    [view, setView] = useState('Status'),
    [type, setType] = useState(requestTypes[0]),
    [now, setNow] = useState(0),
    [selected, setSelected] = useState('');
  const clock = usePlayback(s.started !== null, 1000, () => setNow(Date.now()));
  const seconds = elapsed(s, now);
  const timer = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((v) => String(v).padStart(2, '0'))
    .join(':');
  const inShift = ['Working', 'On break'].includes(s.shift);
  return (
    <>
      <Tabs label="Attendance tools" items={attendanceViews} value={tab} onChange={setTab} />
      <Pane label="Attendance tools">
        {tab === 'Shift' ? (
          <div className="two">
            <div className="timer-card" ref={clock}>
              <small>GRAPHITE / SHIFT CLOCK</small>
              <strong>{timer}</strong>
              <span>
                {s.shift} · {s.mode}
              </span>
              <progress aria-label="Shift progress" max={28800} value={seconds} />
              <div className="buttons">
                {!inShift ? (
                  <button
                    className="quiet"
                    onClick={() => send({ type: 'shift', next: 'Working', time: Date.now() })}
                  >
                    Check in
                  </button>
                ) : (
                  <>
                    <button
                      className="quiet"
                      onClick={() =>
                        send({
                          type: 'shift',
                          next: s.shift === 'Working' ? 'On break' : 'Working',
                          time: Date.now(),
                        })
                      }
                    >
                      {s.shift === 'Working' ? 'Take break' : 'Resume'}
                    </button>
                    <button
                      className="quiet"
                      onClick={() => send({ type: 'shift', next: 'Checked out', time: Date.now() })}
                    >
                      Check out
                    </button>
                  </>
                )}
              </div>
            </div>
            <div>
              <Choice
                label="Work mode"
                value={s.mode}
                items={modes}
                onChange={(mode) => send({ type: 'mode', mode })}
              />
              <h4>Verification checks</h4>
              {[MapPin, ScanFace, QrCode, Fingerprint].map((Icon, i) => {
                const name = ['GPS zone', 'Selfie liveness', 'Office QR', 'Trusted device'][i];
                return (
                  <button className="record compact" onClick={() => setSelected(name)} key={name}>
                    <Icon size={16} />
                    {name}
                    <small>{inShift ? 'Sample verified' : 'Inspect'}</small>
                  </button>
                );
              })}
            </div>
          </div>
        ) : tab === 'Calendar' ? (
          <>
            <Choice
              label="Calendar measure"
              value={view}
              items={calendarModes}
              onChange={setView}
            />
            <div className="calendar">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                <div key={day}>
                  <small>
                    {day} · {8 + i}
                  </small>
                  <b>
                    {i > 4
                      ? 'Off'
                      : view === 'Status'
                        ? 'Present'
                        : view === 'Hours'
                          ? [8, 7.5, 8, 8.5, 8][i] + ' h'
                          : view === 'Late and overtime'
                            ? ['On time', '30m late', 'On time', '30m OT', 'On time'][i]
                            : view === 'Verification'
                              ? 'Verified'
                              : view === 'Shift'
                                ? '09–17'
                                : modes[i]}
                  </b>
                </div>
              ))}
            </div>
          </>
        ) : tab === 'Requests' ? (
          <>
            <Choice label="Request type" value={type} items={requestTypes} onChange={setType} />
            <button className="quiet" onClick={() => send({ type: 'request', name: type })}>
              Submit sample request
            </button>
            <ul className="ledger">
              {s.requests.map((r, i) => (
                <li key={i}>
                  {r}
                  <small>Pending manager approval</small>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <Rows
              pairs={[
                ['Queued events', s.outbox],
                ['Event types', 'Check-in · Site verification'],
                ['Delivery', s.outbox ? 'Local queue' : 'Sample events applied'],
              ]}
            />
            <button className="quiet" disabled={!s.outbox} onClick={() => send({ type: 'sync' })}>
              Simulate synchronization
            </button>
          </>
        )}
      </Pane>
      {selected && (
        <Dialog title={selected} close={() => setSelected('')}>
          <ShieldCheck size={28} />
          <p>
            {
              {
                'GPS zone': 'Sample point is 18 m inside the site boundary.',
                'Selfie liveness': 'The fixture records a successful liveness result.',
                'Office QR': 'The fixture associates a sample code with the office.',
                'Trusted device': 'The sample shift is linked to a registered demo device.',
              }[selected]
            }
          </p>
        </Dialog>
      )}
    </>
  );
}
const cash = (n: number) => '₹' + n.toLocaleString('en-IN');
const hrViews = [
  'Payroll',
  'Directory',
  'Recruitment',
  'Roster & leave',
  'Lifecycle',
  'Performance',
  'Helpdesk',
] as const;
export function People() {
  const { s, w, send, model } = useDemo();
  const [tab, setTab] = useState<(typeof hrViews)[number]>(
      hrViews.find((view) => view === model.section) ?? 'Payroll',
    ),
    [employee, setEmployee] = useState<string>(w.team[0]),
    [slip, setSlip] = useState(false),
    [roster, setRoster] = useState('Weekly'),
    [life, setLife] = useState('Onboarding');
  const index = w.team.findIndex((x) => x === employee);
  const p = salary(Math.max(0, index));
  const payslip: [string, string][] = [
    ['Basic salary', cash(p.basic)],
    ['Allowances', cash(p.allowance)],
    ['Arrears', cash(p.arrears)],
    ['Gross earnings', cash(p.gross)],
    ['PF · sample', cash(p.pf)],
    ['ESIC · sample', cash(p.esic)],
    ['TDS · sample', cash(p.tds)],
    ['Total deductions', cash(p.deductions)],
    ['Reimbursements', cash(p.reimbursement)],
    ['Net payable', cash(p.net)],
  ];
  return (
    <>
      <Tabs label="People operations" items={hrViews} value={tab} onChange={setTab} />
      <Pane label="People operations">
        <Choice label="Employee" value={employee} items={w.team} onChange={setEmployee} />
        {tab === 'Payroll' ? (
          <>
            <div className="stats three">
              {[
                ['Gross earnings', p.gross],
                ['Deductions', p.deductions],
                ['Net payable', p.net],
              ].map(([n, v]) => (
                <div key={n}>
                  <small>{n}</small>
                  <b>{cash(Number(v))}</b>
                </div>
              ))}
            </div>
            <div className="line">
              <Tag>
                {s.payrollLocked
                  ? 'Cutoff locked'
                  : s.exception
                    ? 'Attendance exception'
                    : 'Ready to lock'}
              </Tag>
              <button className="quiet" onClick={() => setSlip(true)}>
                Preview payslip
              </button>
            </div>
            <Rows
              pairs={[
                ['Period', 'June · Sample pay run'],
                ['Attendance exception', s.exception ? 'Missing entry on June 9' : 'Reviewed'],
                [
                  'Field handover',
                  s.workflow >= 7 ? 'Attendance validated' : 'Awaiting workflow handover',
                ],
              ]}
            />
            <div className="buttons">
              <button
                className="quiet"
                disabled={!s.exception}
                onClick={() => send({ type: 'resolve' })}
              >
                Resolve sample exception
              </button>
              <button
                className="quiet"
                disabled={s.exception || s.payrollLocked}
                onClick={() => send({ type: 'lock' })}
              >
                Lock attendance cutoff
              </button>
            </div>
            <details>
              <summary>Pay run stages</summary>
              <ol>
                {[
                  'Attendance cutoff',
                  'Resolve exceptions',
                  'Salary structure',
                  'Statutory deductions',
                  'Calculation',
                  'Review and approval',
                  'Payment reconciliation',
                  'Publish payslips',
                ].map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            </details>
          </>
        ) : tab === 'Directory' ? (
          <Rows
            pairs={[
              ['Employee', employee],
              ['Employee ID', 'EMP-' + (301 + index)],
              ['Department', index % 2 ? 'Field services' : 'Operations'],
              ['Manager', index ? w.team[0] : 'Workspace director'],
              ['Employment', 'Full time'],
              ['Assigned asset', 'Mobile device ' + (41 + index)],
              ['Documents', 'Employment letter · Policy receipt'],
              ['Confidential file', 'Restricted to HR reviewers'],
            ]}
          />
        ) : tab === 'Recruitment' ? (
          <>
            <h3>Operations coordinator</h3>
            <Rows
              pairs={[
                ['Candidate', 'Ash Carter'],
                ['Careers preview', 'Open role · Operations'],
                ['Stage', ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'][s.candidates]],
              ]}
            />
            <button className="quiet" onClick={() => send({ type: 'candidate' })}>
              {s.candidates === 4 ? 'Restart sample candidate' : 'Advance candidate'}
            </button>
          </>
        ) : tab === 'Roster & leave' ? (
          <>
            <Choice
              label="Roster"
              value={roster}
              items={['Weekly', 'Monthly']}
              onChange={setRoster}
            />
            <Rows
              pairs={[
                ['Coverage', roster === 'Weekly' ? 'June 8–14 · 5 shifts' : 'June · 22 shifts'],
                ['Rotation', 'Day shift · 09:00–17:00'],
                ['Leave balance', 10 + index + ' days'],
                ['Comp-off ledger', 'Oldest credit first · 1 day'],
                ['Attendance conflict', s.exception ? 'June 9 · Review required' : 'Cleared'],
              ]}
            />
          </>
        ) : tab === 'Lifecycle' ? (
          <>
            <Choice
              label="Process"
              value={life}
              items={['Onboarding', 'Offboarding']}
              onChange={setLife}
            />
            {(life === 'Onboarding'
              ? ['Collect documents', 'Allocate device', 'Grant workspace access']
              : ['Return device', 'Reassign open tasks', 'Review account access']
            ).map((name) => {
              const key = employee + ' ' + name;
              return (
                <label key={key} className="check">
                  <input
                    type="checkbox"
                    checked={s.lifecycle.includes(key)}
                    onChange={() => send({ type: 'lifecycle', name: key })}
                  />
                  {name}
                </label>
              );
            })}
          </>
        ) : tab === 'Performance' ? (
          <>
            <Rows
              pairs={[
                ['Goal', 'Complete shift handovers'],
                ['Result', 8 + index + ' / 12 reviewed'],
                ['Skills', 'Field inspection · Level ' + (2 + index)],
                ['Training', 'Safety induction · 3 / 4 lessons'],
              ]}
            />
            <label className="check">
              <input
                type="checkbox"
                checked={s.lifecycle.includes(employee + ' policy')}
                onChange={() => send({ type: 'lifecycle', name: employee + ' policy' })}
              />
              Policy acknowledged
            </label>
          </>
        ) : (
          <>
            <Rows
              pairs={[
                ['Queue', 'Confidential HR casework'],
                ['Open cases', s.tickets - s.resolvedTickets],
                ['Resolved', s.resolvedTickets],
                ['Escalation owner', 'HR lead'],
              ]}
            />
            <div className="buttons">
              <button className="quiet" onClick={() => send({ type: 'ticket', resolve: false })}>
                Create sample grievance
              </button>
              <button
                className="quiet"
                disabled={s.tickets === s.resolvedTickets}
                onClick={() => send({ type: 'ticket', resolve: true })}
              >
                Resolve oldest case
              </button>
            </div>
          </>
        )}
      </Pane>
      {slip && (
        <Dialog title={'June payslip · ' + employee} close={() => setSlip(false)}>
          <Tag>Illustrative amounts</Tag>
          <Rows pairs={payslip} />
        </Dialog>
      )}
    </>
  );
}
