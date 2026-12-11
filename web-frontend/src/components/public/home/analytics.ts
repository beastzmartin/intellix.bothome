import { visibleTasks, workspaces, type Model } from './model';
export const reportMetrics = [
  'Task completions',
  'Attendance hours',
  'Workload',
  'Project delivery',
  'Approval backlog',
  'Payroll readiness',
  'Exceptions',
] as const;
export type Metric = (typeof reportMetrics)[number];
type DailyRecord = {
  completed: number;
  hours: number;
  assigned: number;
  approved: number;
  pending: number;
  ready: number;
  exceptions: number;
};
// Each tuple is a historical employee-day in the fixture. The final day of
// the current week uses the editable workspace records in the simulator.
const history: DailyRecord[] = [
  { completed: 1, hours: 8, assigned: 3, approved: 1, pending: 2, ready: 1, exceptions: 0 },
  { completed: 2, hours: 7.5, assigned: 4, approved: 1, pending: 1, ready: 0, exceptions: 1 },
  { completed: 1, hours: 8, assigned: 4, approved: 2, pending: 2, ready: 1, exceptions: 0 },
  { completed: 3, hours: 8.5, assigned: 2, approved: 2, pending: 0, ready: 1, exceptions: 0 },
  { completed: 2, hours: 6, assigned: 3, approved: 1, pending: 1, ready: 0, exceptions: 1 },
  { completed: 0, hours: 0, assigned: 2, approved: 0, pending: 1, ready: 1, exceptions: 0 },
  { completed: 1, hours: 4, assigned: 2, approved: 1, pending: 0, ready: 1, exceptions: 0 },
];
const fields: Record<Metric, keyof DailyRecord> = {
  'Task completions': 'completed',
  'Attendance hours': 'hours',
  Workload: 'assigned',
  'Project delivery': 'approved',
  'Approval backlog': 'pending',
  'Payroll readiness': 'ready',
  Exceptions: 'exceptions',
};
export function reportSeries(model: Model, metric: Metric, previous: boolean, department: string) {
  const ws = workspaces[model.index],
    space = model.spaces[model.index],
    tasks = visibleTasks(model.index, space);
  const members = ws.team
    .map((name, index) => ({ name, index }))
    .filter(
      ({ index }) =>
        department === 'All' || (department === 'Operations' ? index === 0 : index > 0),
    );
  return Array.from({ length: 7 }, (_, day) =>
    members.reduce((total, { name, index }) => {
      const field = fields[metric];
      if (previous || day < 6)
        return (
          total + history[(day + index + model.index + (previous ? 3 : 0)) % history.length][field]
        );
      const owned = tasks.filter((task) => task.owner === name),
        completed = owned.filter((t) => t.status === 'Done').length;
      const current: DailyRecord = {
        completed,
        hours: index === 0 && space.shift === 'Off shift' ? 0 : history[(index + 3) % 7].hours,
        assigned: owned.filter((t) => t.status !== 'Done').length,
        approved: owned.filter((t) => t.proof && t.status === 'Done').length,
        pending: owned.filter((t) => t.status === 'In review').length,
        ready: index === 0 && space.exception ? 0 : 1,
        exceptions: index === 0 && space.exception ? 1 : 0,
      };
      return total + current[field];
    }, 0),
  );
}
