'use client';
import { useEffect, useState } from 'react';
import {
  AudioLines,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileText,
  GitBranch,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Share2,
  ShieldCheck,
  Smartphone,
  UsersRound,
} from 'lucide-react';
import { Choice, Rows, Tag, jump, useDemo, usePlayback } from './Demo';
import { EvidenceGraphic } from './EvidenceGraphic';
import { stages, visibleTasks, workflowTask } from './model';
const steps = [
  [
    'Voice brief',
    'A manager turns a spoken site inspection into a task.',
    'Transcript',
    'Inspect the customer site and prepare a handover.',
    AudioLines,
  ],
  [
    'Assignment',
    'The field lead receives the job and its evidence requirements.',
    'Assignment',
    'Field lead · Site inspection',
    UsersRound,
  ],
  [
    'Site arrival',
    'The employee checks in at the fictional service zone.',
    'Verification',
    'In zone · 4 m sample accuracy',
    MapPin,
  ],
  [
    'Field checks',
    'The employee finishes the inspection and records the result.',
    'Checklist',
    'Site inspected · Outcome recorded',
    ClipboardCheck,
  ],
  [
    'Evidence packet',
    'Proof moves into the department review queue.',
    'Evidence',
    'Two images · Site reading · Signature',
    FileText,
  ],
  [
    'Manager approval',
    'An independent reviewer signs off on the evidence.',
    'Decision',
    'Approved · Department lead',
    ShieldCheck,
  ],
  [
    'Client handover',
    'The approved milestone becomes visible in the client portal.',
    'Client update',
    'Handover accepted · Shared with client',
    Share2,
  ],
  [
    'Payroll readiness',
    'The attendance entry is ready for the next cut-off.',
    'Field attendance',
    'Approved for payroll review',
    CalendarCheck,
  ],
  [
    'Management report',
    'The final step prepares an operations summary.',
    'Report',
    'Site handover · Evidence accepted · Ready for review',
    GitBranch,
  ],
] as const;
export function WorkflowSection() {
  const { s, w, send, model } = useDemo();
  const step = s.workflow;
  const [play, setPlay] = useState(false);
  useEffect(() => setPlay(false), [model.index, model.version]);
  const ref = usePlayback(play, 2200, () => {
    if (step >= 7) setPlay(false);
    send({ type: 'step', step: step + 1 });
  });
  function select(n: number) {
    setPlay(false);
    send({ type: 'step', step: n });
  }
  const t = workflowTask(model.index, step);
  const n = Math.max(0, step),
    Icon = steps[n][4];
  return (
    <section className="chapter wrap workflow-chapter" id="workflow" ref={ref}>
      <div className="section-copy">
        <div className="eyebrow">
          <span className="eyeline" />
          CONNECTED WORKFLOW
        </div>
        <h2>
          One action.
          <br />
          An entire workflow.
        </h2>
        <p>
          Follow a site handover from a voice brief to a client update and a payroll-ready
          attendance record.
        </p>
        <div className="buttons">
          <button
            className="btn primary small"
            onClick={() => {
              if (play) setPlay(false);
              else {
                if (step < 0 || step === 8) send({ type: 'step', step: 0 });
                setPlay(true);
              }
            }}
          >
            {play ? <Pause size={15} /> : <Play size={15} />} {play ? 'Pause' : 'Play workflow'}
          </button>
          <button
            className="icon-button outlined"
            aria-label="Restart workflow"
            onClick={() => select(-1)}
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>
      <div className="workflow-console">
        <div className="line">
          <Tag>Sample workflow</Tag>
          <span className="mono">{Math.max(0, step + 1)} / 9</span>
        </div>
        <div className="step-strip">
          {steps.map(([title], i) => (
            <button
              key={title}
              title={title}
              aria-label={'Step ' + (i + 1) + ' · ' + title}
              aria-pressed={step === i}
              className={step >= i ? 'passed' : ''}
              onClick={() => select(i)}
            >
              {i < step ? <Check size={14} /> : i + 1}
            </button>
          ))}
        </div>
        <div className="workflow-preview">
          <div className="workflow-icon">
            <Icon size={24} />
          </div>
          <div className="eyebrow">{step < 0 ? 'READY FOR HANDOVER' : stages[step]}</div>
          <h3>{step < 0 ? 'Site handover' : steps[n][0]}</h3>
          <p>
            {step < 0 ? 'Start the sample or select a step to inspect its record.' : steps[n][1]}
          </p>
          {step >= 0 && (
            <div className="workflow-widget">
              {step === 0 ? (
                <>
                  <AudioLines size={25} />
                  <span>VOICE DRAFT</span>
                  <b>Verify customer site handover</b>
                </>
              ) : step === 1 ? (
                <>
                  <UsersRound size={23} />
                  <span>ASSIGNEE</span>
                  <b>{t?.owner}</b>
                </>
              ) : step === 2 ? (
                <>
                  <MapPin size={23} />
                  <span>SITE CHECK-IN</span>
                  <b>09:15 · Service depot</b>
                </>
              ) : step === 3 ? (
                <>
                  <ClipboardCheck size={23} />
                  <span>FIELD CHECKLIST</span>
                  <b>2 of 2 items recorded</b>
                </>
              ) : step === 4 ? (
                <EvidenceGraphic kind={0} />
              ) : step === 5 ? (
                <>
                  <ShieldCheck size={23} />
                  <span>REVIEW DECISION</span>
                  <b>Approved by department lead</b>
                </>
              ) : step === 6 ? (
                <>
                  <Share2 size={23} />
                  <span>CLIENT MILESTONE</span>
                  <b>Handover released</b>
                </>
              ) : step === 7 ? (
                <>
                  <CalendarCheck size={23} />
                  <span>ATTENDANCE LEDGER</span>
                  <b>1 approved field entry</b>
                </>
              ) : (
                <>
                  <FileText size={23} />
                  <span>REPORT SNAPSHOT</span>
                  <b>1 site visit · 1 approved handover</b>
                </>
              )}
            </div>
          )}
          <Rows
            pairs={[
              [step < 0 ? 'Workspace' : steps[n][2], step < 0 ? w.name : steps[n][3]],
              ['Task record', t ? t.id + ' · ' + t.status : 'Created at the first step'],
            ]}
          />
        </div>
        <div className="line">
          <button className="quiet" disabled={step < 0} onClick={() => select(step - 1)}>
            <ChevronLeft size={14} />
            Previous
          </button>
          <button className="quiet" disabled={step === 8} onClick={() => select(step + 1)}>
            Next step
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}
const industries = {
  'Logistics & field services': [
    'Field crews arrive before dispatch can verify site readiness.',
    'Verify the visit',
    'Check in → inspect site → approve evidence',
    'Field operations',
    'Completion proof',
  ],
  'IT & software': [
    'Release work stalls behind unresolved dependencies.',
    'Prepare the release',
    'Draft tasks → assign owners → unblock release',
    'Work management',
    'Intellix AI',
  ],
  'Retail & multi-location': [
    'A shift change leaves a store opening without cover.',
    'Cover the opening',
    'Review roster → log adjustment → confirm attendance',
    'Attendance',
    'HRMS & payroll',
  ],
  'Agencies & services': [
    'A client approval sits outside the delivery plan.',
    'Release the deliverable',
    'Finish work → review internally → publish to client',
    'Client portal',
    'Work management',
  ],
  Manufacturing: [
    'A production checklist closes before quality signs off.',
    'Pass quality review',
    'Inspect station → collect proof → obtain QA approval',
    'Completion proof',
    'Automation',
  ],
  'Enterprise HR': [
    'Attendance corrections delay the monthly pay run.',
    'Prepare payroll',
    'Review exceptions → lock cutoff → preview payslip',
    'HRMS & payroll',
    'Reports',
  ],
} as const;
export function Solutions() {
  const { send } = useDemo();
  const [industry, setIndustry] = useState<keyof typeof industries>('Logistics & field services');
  const [problem, title, flow, a, b] = industries[industry];
  return (
    <section id="solutions" className="chapter wrap">
      <div className="section-copy">
        <div className="eyebrow">
          <span className="eyeline" />
          INDUSTRY SOLUTIONS
        </div>
        <h2>
          Start with the
          <br />
          work in front of you.
        </h2>
        <p>Choose an operating environment to see how a team handles a specific handoff.</p>
        <Choice
          label="Industry"
          value={industry}
          items={Object.keys(industries)}
          onChange={(v) => setIndustry(v as keyof typeof industries)}
        />
      </div>
      <div className="solution-card">
        <div className="line">
          <span className="eyebrow">{industry}</span>
          <Tag>Sample case</Tag>
        </div>
        <h3>{title}</h3>
        <p>{problem}</p>
        <div className="case-flow">
          {flow.split(' → ').map((x, i) => (
            <div key={x}>
              <span>{i + 1}</span>
              {x}
            </div>
          ))}
        </div>
        <div className="buttons">
          {[a, b].map((x) => (
            <button className="quiet" onClick={() => jump(x, send)} key={x}>
              {x}
              <ChevronRight size={14} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
const phoneTabs = ['Home', 'Tasks', 'Approvals', 'Projects', 'More'] as const;
export function Platform() {
  const { s, model, w, send } = useDemo();
  const [tab, setTab] = useState<(typeof phoneTabs)[number]>('Home');
  const tasks = visibleTasks(model.index, s);
  const mobileTask = tasks.find((t) => !t.proof && !t.dependency && t.status !== 'Done');
  const bins = [
    ['Tasks', tasks.length],
    ['Done', tasks.filter((x) => x.status === 'Done').length],
    ['Proof', s.proof],
  ];
  return (
    <section className="platform-shelf wrap" id="governance">
      <div className="platform-copy">
        <div className="eyebrow">
          <span className="eyeline" />
          DESKTOP & MOBILE
        </div>
        <h2>
          One workspace.
          <br />
          Two ways to work.
        </h2>
        <p>
          Complete a task on the phone. Its status updates in the desktop workspace in the same
          session.
        </p>
        <div className="mini-desktop">
          <div className="line">
            <b>Desktop summary</b>
            <Tag>Sample data</Tag>
          </div>
          <div className="mini-stats">
            {bins.map(([k, v]) => (
              <div key={k}>
                <small>{k}</small>
                <b>{v}</b>
              </div>
            ))}
          </div>
        </div>
        <button className="text-link" onClick={() => jump('Access & governance', send)}>
          <ShieldCheck size={16} />
          Explore access and governance
        </button>
      </div>
      <div className="phone">
        <div className="phone-top">
          <Smartphone size={15} />
          <small>Graphite mobile · Demo</small>
        </div>
        <h3>{w.name}</h3>
        <div className="phone-body">
          <div className="eyebrow">{tab}</div>
          {tab === 'Home' ? (
            <>
              <div className="phone-shift">
                <CalendarCheck />
                <b>{s.shift}</b>
                <small>{s.mode} · Shift clock</small>
              </div>
              <button className="record" onClick={() => jump('Intellix AI', send)}>
                <AudioLines size={16} />
                Voice task preview
                <ChevronRight size={14} />
              </button>
            </>
          ) : tab === 'Tasks' ? (
            <>
              {mobileTask ? (
                <>
                  <h4>{mobileTask.title}</h4>
                  <Tag>{mobileTask.status}</Tag>
                  <button
                    className="quiet"
                    onClick={() => send({ type: 'status', id: mobileTask.id, status: 'Done' })}
                  >
                    Complete task
                  </button>
                </>
              ) : (
                <p>No independent tasks remain.</p>
              )}
            </>
          ) : tab === 'Approvals' ? (
            <>
              <h4>Completion proof</h4>
              <Tag>{s.proof}</Tag>
              <button className="quiet" onClick={() => jump('Completion proof', send)}>
                Open review chain
              </button>
            </>
          ) : tab === 'Projects' ? (
            <>
              <h4>{w.project}</h4>
              <p>
                {tasks.filter((t) => t.status === 'Done').length} / {tasks.length} tasks complete
              </p>
            </>
          ) : (
            <>
              <h4>Offline outbox</h4>
              <p>{s.outbox} queued sample events.</p>
              <button className="quiet" disabled={!s.outbox} onClick={() => send({ type: 'sync' })}>
                Sync sample queue
              </button>
            </>
          )}
        </div>
        <div className="phone-nav">
          {phoneTabs.map((x) => (
            <button key={x} aria-pressed={x === tab} onClick={() => setTab(x)}>
              {x}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
