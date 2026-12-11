'use client';
import { useState } from 'react';
import { AudioLines, Sparkles } from 'lucide-react';
import { useDemo, Choice, Rows, Tag, Tabs, Pane } from './Demo';
import { actions, conditions, triggers, visibleTasks } from './model';
const transcripts: Record<string, string> = {
  English:
    'Check the site entrance, then prepare the handover note. Assign both to the field lead.',
  Hindi: 'साइट का प्रवेश द्वार जाँचें। फिर हैंडओवर नोट तैयार करें। दोनों काम फील्ड लीड को दें।',
  Hinglish:
    'Site entrance check karo, phir handover note prepare karo. Dono field lead ko assign karo.',
  Assamese:
    'ছাইটৰ প্ৰৱেশদ্বাৰ পৰীক্ষা কৰক। তাৰ পিছত হস্তান্তৰৰ টোকা প্ৰস্তুত কৰক। দুয়োটা কাম ফিল্ড লীডক দিয়ক।',
};
export function Voice() {
  const { s, w, send } = useDemo();
  const [lang, setLang] = useState('English'),
    [draft, setDraft] = useState(false),
    [owner, setOwner] = useState('Select a member');
  const key = 'handover-brief';
  return (
    <>
      <div className="line">
        <div className="eyebrow">
          <AudioLines size={16} />
          VOICE TASK CREATOR
        </div>
        <Tag>Predefined transcript</Tag>
      </div>
      <Choice
        label="Language"
        value={lang}
        items={Object.keys(transcripts)}
        onChange={(v) => {
          setLang(v);
          setDraft(false);
        }}
      />
      <div className="transcript">
        <svg viewBox="0 0 330 36" aria-label="Sample voice waveform" role="img">
          {Array.from({ length: 66 }, (_, i) => {
            const h = 3 + Math.abs(Math.sin(i * 0.73) * Math.cos(i * 0.18)) * 29;
            return (
              <path
                key={i}
                d={'M' + (i * 5 + 2) + ' ' + (18 - h / 2) + 'v' + h}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <blockquote
          lang={{ English: 'en', Hindi: 'hi', Hinglish: 'hi-Latn', Assamese: 'as' }[lang]}
        >
          {transcripts[lang]}
        </blockquote>
      </div>
      <button
        className="quiet"
        onClick={() => setDraft(true)}
        disabled={draft || s.draftKeys.includes(key)}
      >
        <Sparkles size={15} />
        Review task drafts
      </button>
      {s.draftKeys.includes(key) ? (
        <p role="status">Two linked tasks are in Work management.</p>
      ) : (
        draft && (
          <>
            <Rows
              pairs={[
                ['Draft 1', 'Inspect site entrance'],
                ['Draft 2', 'Prepare handover note · Depends on draft 1'],
                ['Matched project', w.project],
                ['Needs review', 'Field lead is a role. Choose an assignee.'],
              ]}
            />
            <Choice
              label="Resolve assignee"
              value={owner}
              items={['Select a member', ...w.team]}
              onChange={setOwner}
            />
            <button
              className="btn primary small"
              disabled={owner === 'Select a member'}
              onClick={() =>
                send({
                  type: 'draft',
                  key,
                  titles: ['Inspect site entrance', 'Prepare handover note'],
                  owner,
                })
              }
            >
              Confirm two tasks
            </button>
          </>
        )
      )}
    </>
  );
}
const ideaSpaces = ['Sketchpad', 'Open Floor', 'Team Room'] as const;
export function Ideas() {
  const { s, send } = useDemo();
  const [space, setSpace] = useState<(typeof ideaSpaces)[number]>('Open Floor');
  const ideas = {
    Sketchpad: ['Personal shift notes', 'Private', 'Reduce missed handovers', 78],
    'Open Floor': [
      'Reusable site checklist',
      'Workspace-wide',
      'Standardize arrival checks across crews',
      86,
    ],
    'Team Room': [
      'Shared exception queue',
      'Department',
      'Give shift leads one queue to review',
      82,
    ],
  } as const;
  const [name, visibility, summary, score] = ideas[space];
  return (
    <>
      <Tabs label="Idea spaces" items={ideaSpaces} value={space} onChange={setSpace} />
      <Pane label="Idea spaces">
        <div className="line">
          <h3>{name}</h3>
          <Tag>{visibility}</Tag>
        </div>
        <p>{summary}.</p>
        <Rows
          pairs={[
            ['Category', 'Process improvement'],
            ['Feasibility', score + ' / 100 · sample assessment'],
            ['Duplicate check', 'Related suggestion IDE-09'],
            ['Discussion', 'C-12 requested a pilot. C-14 nominated a shift lead.'],
            ['Conversion preview', 'Next planning review · June 15'],
          ]}
        />
        <div className="buttons">
          <button
            className="quiet"
            aria-pressed={s.votes.includes(name)}
            onClick={() => send({ type: 'vote', name })}
          >
            Vote · {3 + Number(s.votes.includes(name))}
          </button>
          {[false, true].map((project) => (
            <button
              key={String(project)}
              className="quiet"
              disabled={s.promotions.includes((project ? 'project:' : 'task:') + name)}
              onClick={() => send({ type: 'promote', name, project })}
            >
              Promote to {project ? 'project' : 'task'}
            </button>
          ))}
        </div>
      </Pane>
    </>
  );
}
export function Automation() {
  const { s, send } = useDemo();
  const [trigger, setTrigger] = useState<string>(triggers[1]),
    [action, setAction] = useState<string>(actions[2]),
    [selected, setSelected] = useState<string[]>([conditions[0]]),
    [mode, setMode] = useState('ALL');
  return (
    <>
      <div className="rule-grid">
        <div>
          <span className="eyebrow">TRIGGER</span>
          <Choice label="Sample event" value={trigger} items={triggers} onChange={setTrigger} />
        </div>
        <div>
          <span className="eyebrow">CONDITION</span>
          <Choice label="Match" value={mode} items={['ALL', 'ANY']} onChange={setMode} />
          {conditions.map((k) => (
            <label key={k} className="check">
              <input
                type="checkbox"
                checked={selected.includes(k)}
                onChange={() =>
                  setSelected(
                    selected.includes(k) ? selected.filter((x) => x !== k) : [...selected, k],
                  )
                }
              />
              {k}
            </label>
          ))}
        </div>
        <div>
          <span className="eyebrow">ACTION</span>
          <Choice label="Proposed action" value={action} items={actions} onChange={setAction} />
        </div>
      </div>
      <div className="buttons">
        <button
          className="btn primary small"
          disabled={!selected.length}
          onClick={() =>
            send({ type: 'run', trigger, conditions: selected, all: mode === 'ALL', action })
          }
        >
          Run dry test
        </button>
        <Tag>Single pass · Loop protected</Tag>
      </div>
      {s.needsReview && (
        <button className="quiet" onClick={() => send({ type: 'authorize' })}>
          Approve simulated action
        </button>
      )}
      <h4>Execution log</h4>
      <ul className="ledger">
        {s.runLog.length ? (
          s.runLog.map((x, i) => <li key={i}>{x}</li>)
        ) : (
          <li>Ready for the first dry run.</li>
        )}
      </ul>
    </>
  );
}
const integrations: Record<string, [string, string, string]> = {
  'Google Calendar': ['Calendar API', 'Schedule a project milestone', 'Calendar-scoped access'],
  'WhatsApp Business Cloud': [
    'Message template',
    'Notify a field lead',
    'Approved recipients and templates',
  ],
  'Workspace SMTP': ['SMTP transport', 'Send a scheduled digest', 'Workspace-managed credentials'],
  Webhooks: ['HTTPS event', 'Route task status updates', 'Validate signed messages'],
  'Remote MCP servers': ['MCP tool client', 'Inspect an external tool', 'Review tool permissions'],
  'IntellixBot MCP': ['MCP endpoint', 'Review a task tool call', 'Human approval for changes'],
  'OpenRouter AI': ['Model gateway', 'Draft a task brief', 'Workspace budgets and feature limits'],
};
export function Integrations() {
  const { s, w, model } = useDemo();
  const [name, setName] = useState('IntellixBot MCP'),
    [tool, setTool] = useState('list_tasks'),
    [copied, setCopied] = useState(''),
    [review, setReview] = useState(false);
  const sample = visibleTasks(model.index, s)[0];
  const [type, purpose, security] = integrations[name];
  const read = tool === 'list_tasks';
  const payload = JSON.stringify(
    {
      method: 'tools/call',
      params: {
        name: tool,
        arguments: read
          ? { workspace: w.name }
          : tool === 'create_task'
            ? { title: 'Sample handover' }
            : tool === 'add_task_comment'
              ? { id: sample?.id, comment: 'Site checked' }
              : { id: sample?.id },
      },
    },
    null,
    2,
  );
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopied('Copied sample JSON.');
    } catch {
      setCopied('Select the JSON below to copy it manually.');
    }
  };
  return (
    <>
      <Choice
        label="Connection"
        value={name}
        items={Object.keys(integrations)}
        onChange={setName}
      />
      <Rows
        pairs={[
          ['Purpose', purpose],
          ['Connection type', type],
          ['Access consideration', security],
          ['Configuration preview', 'Sample workspace · Disabled'],
          ['Sample log', 'Fixture loaded · No connection opened'],
        ]}
      />
      {name.includes('MCP') && (
        <>
          <h4>POST /api/v1/mcp</h4>
          <Choice
            label="Tool"
            value={tool}
            items={['list_tasks', 'create_task', 'set_task_completed', 'add_task_comment']}
            onChange={(v) => {
              setTool(v);
              setReview(false);
              setCopied('');
            }}
          />
          <div className="two code-pair">
            <div>
              <small>REQUEST</small>
              <pre>{payload}</pre>
              <button className="quiet" onClick={copy}>
                Copy JSON
              </button>
              <small role="status">{copied}</small>
            </div>
            <div>
              <small>SAMPLE RESPONSE</small>
              <pre>
                {JSON.stringify(
                  read
                    ? { tasks: visibleTasks(model.index, s).map((t) => t.id) }
                    : {
                        preview: tool,
                        status: review ? 'approved locally' : 'awaiting human approval',
                      },
                  null,
                  2,
                )}
              </pre>
              {!read && (
                <button className="quiet" disabled={review} onClick={() => setReview(true)}>
                  Approve preview
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
