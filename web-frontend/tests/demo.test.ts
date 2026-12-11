import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  elapsed,
  initial,
  reducer,
  reviewers,
  salary,
  timeline,
  visibleTasks,
  workspaces,
  type Event,
  type Model,
} from '../src/components/public/home/model.ts';

const run = (events: Event[], start = initial()): Model => events.reduce(reducer, start);
test('fixtures are repeatable and every task points to records within its workspace', () => {
  assert.deepEqual(initial(), initial());
  initial().spaces.forEach((s, i) => {
    assert.equal(new Set(s.tasks.map((t) => t.id)).size, s.tasks.length);
    for (const t of s.tasks) {
      assert.ok(workspaces[i].team.some((n) => n === t.owner));
      assert.ok(!t.dependency || s.tasks.some((d) => d.id === t.dependency));
    }
  });
});
test('workspace mutations survive switching without leaking to the next tenant', () => {
  const m = run([
    { type: 'check', id: 'OPS-104', i: 1 },
    { type: 'workspace', i: 1 },
  ]);
  assert.deepEqual(m.spaces[1], initial().spaces[1]);
  assert.equal(reducer(m, { type: 'workspace', i: 0 }).spaces[0].tasks[0].checks[1], true);
});
test('evidence and prerequisites block premature completion', () => {
  const s = run([
    { type: 'submit' },
    { type: 'status', id: 'OPS-104', status: 'Done' },
    { type: 'status', id: 'OPS-105', status: 'Done' },
  ]).spaces[0];
  assert.equal(s.proof, 'Draft');
  assert.notEqual(s.tasks[0].status, 'Done');
  assert.notEqual(s.tasks[1].status, 'Done');
});
const ready: Event[] = [{ type: 'evidence', i: 2 }, { type: 'evidence', i: 3 }, { type: 'submit' }];
test('self-review is refused, revision can be resubmitted, and all three approvals complete the task', () => {
  const m = run([...ready, { type: 'review', actor: 'Evidence author', approve: true }]);
  assert.equal(m.spaces[0].stage, 0);
  const revision = run([{ type: 'review', actor: reviewers[0], approve: false }], m);
  assert.equal(revision.spaces[0].proof, 'Changes requested');
  const s = run(
    [
      { type: 'submit' },
      ...reviewers.map((actor) => ({ type: 'review' as const, actor, approve: true })),
    ],
    revision,
  ).spaces[0];
  assert.equal(s.proof, 'Approved');
  assert.equal(s.tasks[0].status, 'Done');
  assert.deepEqual(s.tasks[0].checks, [true, true]);
  assert.equal(s.log[0], 'Client reviewer approved the evidence.');
});
test('archive, trash and recovery preserve identity', () => {
  const id = 'OPS-106';
  const m = run([
    { type: 'archive', ids: [id], archived: true },
    { type: 'trash', id, restore: false },
  ]);
  assert.ok(!visibleTasks(0, m.spaces[0]).some((t) => t.id === id));
  assert.ok(
    visibleTasks(0, reducer(m, { type: 'trash', id, restore: true }).spaces[0]).some(
      (t) => t.id === id,
    ),
  );
});
test('confirming a voice brief twice creates one dependency-ordered pair', () => {
  const event: Event = {
    type: 'draft',
    key: 'brief',
    titles: ['Inspect site', 'Prepare note'],
    owner: 'Arun Das',
  };
  const s = run([event, event]).spaces[0];
  assert.equal(s.tasks.length, 8);
  assert.equal(s.tasks[7].dependency, s.tasks[6].id);
  assert.equal(s.tasks[6].owner, s.tasks[7].owner);
});
test('pausing and checking out exclude break time and a new shift starts at zero', () => {
  const s = run([
    { type: 'shift', next: 'Working', time: 1000 },
    { type: 'shift', next: 'On break', time: 6000 },
    { type: 'shift', next: 'Working', time: 10000 },
    { type: 'shift', next: 'Checked out', time: 18000 },
  ]);
  assert.equal(elapsed(s.spaces[0], 90000), 13);
  const m = reducer(s, { type: 'shift', next: 'Working', time: 100000 });
  assert.equal(elapsed(m.spaces[0], 102000), 2);
});
test('cutoff and sample payslips use consistent totals', () => {
  assert.equal(run([{ type: 'lock' }]).spaces[0].payrollLocked, false);
  assert.equal(run([{ type: 'resolve' }, { type: 'lock' }]).spaces[0].payrollLocked, true);
  for (let i = 0; i < 3; i++) {
    const p = salary(i);
    assert.equal(p.gross, p.basic + p.allowance + p.arrears);
    assert.equal(p.deductions, p.pf + p.esic + p.tds);
    assert.equal(p.net, p.gross + p.reimbursement - p.deductions);
  }
});
test('automation can skip, execute a dry run, or wait for human approval', () => {
  const base = {
    type: 'run' as const,
    conditions: ['Urgent priority'],
    all: true,
    action: 'Send email',
  };
  assert.match(run([{ ...base, trigger: 'Task created' }]).spaces[0].runLog[0], /did not match/);
  assert.match(run([{ ...base, trigger: 'Task overdue' }]).spaces[0].runLog[0], /Would execute/);
  const m = run([{ ...base, trigger: 'Task overdue', action: 'Request approval' }]);
  assert.equal(m.spaces[0].needsReview, true);
  assert.equal(reducer(m, { type: 'authorize' }).spaces[0].needsReview, false);
});
test('direct workflow navigation is reversible, idempotent and leaves manual edits intact', () => {
  const base = run([{ type: 'status', id: 'OPS-106', status: 'Done' }]);
  const completed = run(
    [
      { type: 'step', step: 8 },
      { type: 'step', step: 8 },
    ],
    base,
  );
  const s = completed.spaces[0];
  assert.equal(visibleTasks(0, s).filter((t) => t.id === 'OPS-FLOW').length, 1);
  assert.equal(visibleTasks(0, s).at(-1)?.status, 'Done');
  assert.match(timeline(s)[0], /Generate report/);
  assert.deepEqual(run([{ type: 'step', step: -1 }], completed).spaces, base.spaces);
});
test('reset restores all data domains, the workspace and the initial module', () => {
  const changed = run([
    { type: 'workspace', i: 2 },
    { type: 'module', name: 'Automation' },
    { type: 'step', step: 6 },
    { type: 'vote', name: 'Site checks' },
    { type: 'request', name: 'Overtime' },
    { type: 'ticket', resolve: false },
  ]);
  const m = reducer(changed, { type: 'reset' });
  assert.deepEqual({ ...m, version: 0 }, initial());
  assert.equal(m.version, 1);
});
test('voting can be undone and promotions are not duplicated', () => {
  const s = run([
    { type: 'vote', name: 'X' },
    { type: 'vote', name: 'X' },
    { type: 'promote', name: 'X', project: false },
    { type: 'promote', name: 'X', project: false },
  ]).spaces[0];
  assert.equal(s.votes.length, 0);
  assert.equal(s.promotions.length, 1);
  assert.equal(s.tasks.length, 7);
});
