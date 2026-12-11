export const workspaces = [
  {
    name: 'Acme Logistics',
    project: 'North dock rollout',
    prefix: 'OPS',
    team: ['Mira Shah', 'Arun Das', 'Leah Park'],
    work: [
      'Inspect loading bay',
      'Reconcile delivery manifest',
      'Review route exceptions',
      'Issue dock access passes',
      'Close receiving checklist',
      'Verify safety signage',
    ],
  },
  {
    name: 'Northstar Technologies',
    project: 'Platform release',
    prefix: 'ENG',
    team: ['Dev Shah', 'Aria Lee', 'Noor Ali'],
    work: [
      'Verify staging release',
      'Review migration plan',
      'Triage integration errors',
      'Prepare release notes',
      'Publish test matrix',
      'Approve launch checklist',
    ],
  },
  {
    name: 'Meridian Retail',
    project: 'Store opening',
    prefix: 'RTL',
    team: ['Priya Roy', 'Milo Reed', 'Ira Sen'],
    work: [
      'Inspect shop floor',
      'Approve stock transfer',
      'Review opening roster',
      'Audit shelf labels',
      'Finish till setup',
      'Sign off fire exits',
    ],
  },
  {
    name: 'Personal Workspace',
    project: 'Personal projects',
    prefix: 'ME',
    team: ['Alex Morgan'],
    work: [
      'Review weekly goals',
      'Outline portfolio',
      'Schedule project review',
      'Update reading list',
      'Organize notes',
      'Publish first draft',
    ],
  },
] as const;
export const modules = [
  'Overview',
  'Work management',
  'Completion proof',
  'Intellix AI',
  'Attendance',
  'HRMS & payroll',
  'Automation',
  'Reports',
  'Field operations',
  'Client portal',
  'Access & governance',
  'Integrations',
  'Ideas',
] as const;
export type Module = (typeof modules)[number];
export const states = ['To do', 'In progress', 'In review', 'Done'] as const;
export type Status = (typeof states)[number];
export interface Task {
  id: string;
  title: string;
  owner: string;
  status: Status;
  priority: 'High' | 'Normal' | 'Low';
  day: number;
  checks: boolean[];
  dependency: string | null;
  archived: boolean;
  trashed?: boolean;
  proof: boolean;
}
export const stages = [
  'Capture voice brief',
  'Assign field task',
  'Check in at site',
  'Finish field checks',
  'Submit evidence',
  'Approve evidence',
  'Share client update',
  'Prepare payroll',
  'Generate report',
] as const;
export const evidenceNames = [
  'Before and after images',
  'Site location',
  'Digital signature',
  'Inspection form',
];
export const reviewers = ['Department lead', 'Quality reviewer', 'Client reviewer'] as const;
export const triggers = [
  'Task created',
  'Task overdue',
  'Task completed',
  'Attendance exception',
  'Scheduled event',
  'Incoming webhook',
] as const;
export const conditions = ['Urgent priority', 'Operations department', 'Pending status'] as const;
export const actions = [
  'Create task',
  'Reassign task',
  'Send email',
  'Send WhatsApp notification',
  'Trigger webhook',
  'Request approval',
] as const;
export type Shift = 'Off shift' | 'Working' | 'On break' | 'Checked out';
export type Proof = 'Draft' | 'Submitted' | 'Changes requested' | 'Approved';
export interface Space {
  tasks: Task[];
  savedView?: { search: string; priority: string; owner: string; sort: string };
  proof: Proof;
  evidence: boolean[];
  stage: number;
  shift: Shift;
  seconds: number;
  started: number | null;
  mode: string;
  outbox: number;
  requests: string[];
  payrollLocked: boolean;
  exception: boolean;
  workflow: number;
  log: string[];
  snapshots: string[];
  runLog: string[];
  needsReview: boolean;
  votes: string[];
  promotions: string[];
  draftKeys: string[];
  candidates: number;
  lifecycle: string[];
  tickets: number;
  resolvedTickets: number;
}
export function newSpace(index: number): Space {
  const w = workspaces[index];
  const tasks: Task[] = w.work.map((title, i) => ({
    id: w.prefix + '-' + (104 + i),
    title,
    owner: w.team[i % w.team.length],
    status: states[[1, 2, 0, 1, 3, 3][i]],
    priority: i % 3 === 0 ? 'High' : i % 3 === 1 ? 'Normal' : 'Low',
    day: 8 + i,
    checks: [i !== 2, i >= 4],
    dependency: i === 1 ? w.prefix + '-104' : null,
    archived: false,
    proof: i === 0,
  }));
  return {
    tasks,
    proof: 'Draft',
    evidence: [true, true, false, false],
    stage: 0,
    shift: 'Off shift',
    seconds: 0,
    started: null,
    mode: 'Field duty',
    outbox: 2,
    requests: [],
    payrollLocked: false,
    exception: true,
    workflow: -1,
    log: ['Workspace opened with sample records.'],
    snapshots: [],
    runLog: [],
    needsReview: false,
    votes: [],
    promotions: [],
    draftKeys: [],
    candidates: 0,
    lifecycle: [],
    tickets: 0,
    resolvedTickets: 0,
  };
}
export interface Model {
  index: number;
  spaces: Space[];
  module: Module;
  section: string;
  version: number;
}
export function initial(): Model {
  return {
    index: 0,
    spaces: workspaces.map((_, i) => newSpace(i)),
    module: 'Overview',
    section: '',
    version: 0,
  };
}
export function workflowTask(w: number, step: number): Task | null {
  if (step < 0) return null;
  const ws = workspaces[w];
  return {
    id: ws.prefix + '-FLOW',
    title: 'Verify customer site handover',
    status: step >= 5 ? 'Done' : step >= 3 ? 'In review' : step >= 1 ? 'In progress' : 'To do',
    owner: step < 1 ? 'Unassigned' : ws.team[1 % ws.team.length],
    priority: 'High',
    day: 14,
    checks: [step >= 3, step >= 4],
    proof: true,
    dependency: null,
    archived: false,
  };
}
export function visibleTasks(index: number, s: Space) {
  const extra = workflowTask(index, s.workflow);
  return [...s.tasks, ...(extra ? [extra] : [])].filter((t) => !t.archived && !t.trashed);
}
export function elapsed(s: Space, now: number) {
  return s.seconds + (s.started === null ? 0 : Math.max(0, Math.floor((now - s.started) / 1000)));
}
export type Event =
  | { type: 'workspace'; i: number }
  | { type: 'module'; name: Module; section?: string }
  | { type: 'reset' }
  | { type: 'step'; step: number }
  | { type: 'status'; id: string; status: Status }
  | { type: 'check'; id: string; i: number }
  | { type: 'archive'; ids: string[]; archived: boolean }
  | { type: 'trash'; id: string; restore: boolean }
  | { type: 'saveView'; view: NonNullable<Space['savedView']> }
  | { type: 'evidence'; i: number }
  | { type: 'submit' }
  | { type: 'review'; approve: boolean; actor: string }
  | { type: 'shift'; next: Shift; time: number }
  | { type: 'mode'; mode: string }
  | { type: 'sync' }
  | { type: 'request'; name: string }
  | { type: 'resolve' }
  | { type: 'lock' }
  | { type: 'draft'; key: string; titles: string[]; owner: string }
  | { type: 'vote'; name: string }
  | { type: 'promote'; name: string; project: boolean }
  | { type: 'snapshot'; summary: string }
  | { type: 'run'; trigger: string; conditions: string[]; all: boolean; action: string }
  | { type: 'authorize' }
  | { type: 'candidate' }
  | { type: 'lifecycle'; name: string }
  | { type: 'ticket'; resolve: boolean };
function note(s: Space, line: string): Space {
  return { ...s, log: [line, ...s.log].slice(0, 35) };
}
function changeTask(s: Space, id: string, fn: (t: Task) => Task) {
  return { ...s, tasks: s.tasks.map((t) => (t.id === id ? fn(t) : t)) };
}
function apply(s: Space, e: Event, index: number): Space {
  const w = workspaces[index];
  const nextId = (n: number) => w.prefix + '-' + (200 + s.tasks.length + n);
  switch (e.type) {
    case 'step':
      return { ...s, workflow: Math.max(-1, Math.min(8, e.step)) };
    case 'status': {
      const t = s.tasks.find((x) => x.id === e.id);
      if (!t || t.status === e.status) return s;
      if (
        e.status === 'Done' &&
        ((t.proof && s.proof !== 'Approved') ||
          (t.dependency && s.tasks.find((x) => x.id === t.dependency)?.status !== 'Done'))
      )
        return note(s, 'Finish the dependency and required proof before completing this task.');
      return note(
        changeTask(s, e.id, (x) => ({ ...x, status: e.status })),
        e.id + ' moved to ' + e.status + '.',
      );
    }
    case 'check':
      return changeTask(s, e.id, (t) => ({
        ...t,
        checks: t.checks.map((v, i) => (i === e.i ? !v : v)),
      }));
    case 'archive':
      return note(
        {
          ...s,
          tasks: s.tasks.map((t) => (e.ids.includes(t.id) ? { ...t, archived: e.archived } : t)),
        },
        e.archived ? 'Selection archived.' : 'Selection restored.',
      );
    case 'saveView':
      return note({ ...s, savedView: e.view }, 'Task filters saved for this workspace.');
    case 'trash':
      return note(
        changeTask(s, e.id, (t) => ({ ...t, trashed: !e.restore, archived: false })),
        e.restore ? 'Task recovered from trash.' : 'Task moved to trash.',
      );
    case 'evidence':
      if (s.proof === 'Submitted' || s.proof === 'Approved') return s;
      return { ...s, evidence: s.evidence.map((v, i) => (i === e.i ? !v : v)) };
    case 'submit':
      if (!s.evidence.every(Boolean) || !['Draft', 'Changes requested'].includes(s.proof)) return s;
      return note({ ...s, proof: 'Submitted', stage: 0 }, 'Evidence submitted to department lead.');
    case 'review': {
      if (s.proof !== 'Submitted' || e.actor !== reviewers[s.stage]) return s;
      const final = e.approve && s.stage === 2;
      const updated = final
        ? changeTask(s, s.tasks[0].id, (t) => ({ ...t, status: 'Done', checks: [true, true] }))
        : s;
      return note(
        {
          ...updated,
          proof: !e.approve ? 'Changes requested' : final ? 'Approved' : 'Submitted',
          stage: e.approve ? Math.min(2, s.stage + 1) : 0,
        },
        e.actor + (e.approve ? ' approved the evidence.' : ' requested revised evidence.'),
      );
    }
    case 'shift': {
      const allowed: Record<Shift, Shift[]> = {
        'Off shift': ['Working'],
        Working: ['On break', 'Checked out'],
        'On break': ['Working', 'Checked out'],
        'Checked out': ['Working'],
      };
      if (!allowed[s.shift].includes(e.next)) return s;
      return note(
        {
          ...s,
          seconds: s.shift === 'Checked out' ? 0 : elapsed(s, e.time),
          started: e.next === 'Working' ? e.time : null,
          shift: e.next,
        },
        'Attendance · ' + e.next,
      );
    }
    case 'mode':
      return { ...s, mode: e.mode };
    case 'sync':
      return note({ ...s, outbox: 0 }, 'Sample attendance outbox synchronized locally.');
    case 'request':
      return note(
        { ...s, requests: [e.name, ...s.requests] },
        e.name + ' submitted for manager review.',
      );
    case 'resolve':
      return note({ ...s, exception: false }, 'Missing attendance entry reviewed.');
    case 'lock':
      return s.exception ? s : note({ ...s, payrollLocked: true }, 'Attendance cutoff locked.');
    case 'draft': {
      if (s.draftKeys.includes(e.key)) return s;
      const added = e.titles.map((title, i) => ({
        ...s.tasks[0],
        title,
        id: nextId(i),
        owner: e.owner,
        priority: 'Normal' as const,
        proof: false,
        checks: [false, false],
        status: 'To do' as const,
        dependency: i ? nextId(i - 1) : null,
        archived: false,
      }));
      return note(
        { ...s, tasks: [...s.tasks, ...added], draftKeys: [...s.draftKeys, e.key] },
        'Confirmed ' + added.length + ' task drafts.',
      );
    }
    case 'vote':
      return {
        ...s,
        votes: s.votes.includes(e.name)
          ? s.votes.filter((x) => x !== e.name)
          : [...s.votes, e.name],
      };
    case 'promote': {
      const key = (e.project ? 'project:' : 'task:') + e.name;
      if (s.promotions.includes(key)) return s;
      return note(
        {
          ...s,
          promotions: [...s.promotions, key],
          tasks: [
            ...s.tasks,
            {
              ...s.tasks[0],
              id: nextId(0),
              title: e.project ? 'Kick off ' + e.name : e.name,
              checks: [false, false],
              status: 'To do',
              proof: false,
              dependency: null,
              archived: false,
            },
          ],
        },
        e.name + ' promoted to ' + (e.project ? 'project.' : 'task.'),
      );
    }
    case 'snapshot':
      return { ...s, snapshots: [e.summary, ...s.snapshots].slice(0, 8) };
    case 'run': {
      const facts: Record<string, boolean[]> = {
        'Task created': [false, true, true],
        'Task overdue': [true, true, true],
        'Task completed': [false, true, false],
        'Attendance exception': [true, false, true],
        'Scheduled event': [false, true, false],
        'Incoming webhook': [false, false, true],
      };
      const f = facts[e.trigger];
      if (!f) return s;
      const match = e.conditions.map((c) => f[conditions.findIndex((k) => k === c)]);
      const pass = e.all ? match.every(Boolean) : match.some(Boolean);
      const needsReview =
        pass && (e.trigger === 'Incoming webhook' || e.action === 'Request approval');
      const result = !pass
        ? 'Conditions did not match'
        : needsReview
          ? 'Waiting for human approval'
          : 'Would execute ' + e.action;
      return note(
        { ...s, needsReview, runLog: [e.trigger + ' → ' + result, ...s.runLog].slice(0, 10) },
        'Dry run · ' + result,
      );
    }
    case 'authorize':
      return s.needsReview
        ? note(
            {
              ...s,
              needsReview: false,
              runLog: ['Reviewer approved the simulated action.', ...s.runLog],
            },
            'Dry run approved.',
          )
        : s;
    case 'candidate':
      return { ...s, candidates: (s.candidates + 1) % 5 };
    case 'lifecycle':
      return {
        ...s,
        lifecycle: s.lifecycle.includes(e.name)
          ? s.lifecycle.filter((x) => x !== e.name)
          : [...s.lifecycle, e.name],
      };
    case 'ticket':
      return e.resolve
        ? { ...s, resolvedTickets: Math.min(s.tickets, s.resolvedTickets + 1) }
        : { ...s, tickets: s.tickets + 1 };
    default:
      return s;
  }
}
export function reducer(m: Model, e: Event): Model {
  if (e.type === 'reset') return { ...initial(), version: m.version + 1 };
  if (e.type === 'workspace') return workspaces[e.i] ? { ...m, index: e.i } : m;
  if (e.type === 'module') return { ...m, module: e.name, section: e.section || '' };
  const updated = apply(m.spaces[m.index], e, m.index);
  return { ...m, spaces: m.spaces.map((s, i) => (i === m.index ? updated : s)) };
}
export function salary(index: number) {
  const basic = 32000 + index * 4000,
    allowance = 12000 + index * 1400,
    arrears = 2500,
    reimbursement = 1200,
    pf = 1800,
    esic = 0,
    tds = 2100 + index * 350;
  const gross = basic + allowance + arrears;
  const deductions = pf + esic + tds;
  return {
    basic,
    allowance,
    arrears,
    reimbursement,
    pf,
    esic,
    tds,
    gross,
    deductions,
    net: gross + reimbursement - deductions,
  };
}
export function timeline(s: Space) {
  return [
    ...stages
      .slice(0, s.workflow + 1)
      .map((x, i) => 'Handover ' + (i + 1) + ' · ' + x)
      .reverse(),
    ...s.log,
  ];
}
