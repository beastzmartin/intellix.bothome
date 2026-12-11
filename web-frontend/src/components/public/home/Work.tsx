'use client';
import { useState } from 'react';
import {
  Check,
  ChevronRight,
  ClipboardCheck,
  FileSignature,
  MapPin,
  PanelTop,
  Search,
} from 'lucide-react';
import { useDemo, Tabs, Pane, Choice, Rows, Tag, Dialog } from './Demo';
import { EvidenceGraphic } from './EvidenceGraphic';
import {
  states,
  visibleTasks,
  evidenceNames,
  reviewers,
  timeline,
  type Status,
  type Task,
} from './model';
const views = ['List', 'Board', 'Calendar', 'Timeline', 'Project hub'] as const;
export function TaskDetail({ task, close }: { task: Task; close: () => void }) {
  const { s, send } = useDemo();
  const linked = task.id.endsWith('-FLOW');
  return (
    <Dialog title={task.title} close={close}>
      <div className="meta">
        {task.id} · {task.owner}
      </div>
      <Rows
        pairs={[
          ['Priority', task.priority],
          ['Due date', 'June ' + task.day],
          ['Dependency', s.tasks.find((t) => t.id === task.dependency)?.title ?? 'Independent'],
          ['Completion gate', task.proof ? (linked ? 'Workflow review' : s.proof) : 'Standard'],
          ['Recurrence', task.day % 3 === 0 ? 'Weekly inspection' : 'Once'],
          ['Custom site field', task.proof ? 'Dock A' : 'Main office'],
          ['Tracked time', task.checks.filter(Boolean).length * 25 + ' min'],
        ]}
      />
      {task.trashed ? (
        <button
          className="quiet"
          onClick={() => {
            send({ type: 'trash', id: task.id, restore: true });
            close();
          }}
        >
          Recover task
        </button>
      ) : linked ? (
        <p>Control this handover in the connected workflow below.</p>
      ) : (
        <>
          <Choice
            label="Task status"
            value={task.status}
            items={states}
            onChange={(v) => send({ type: 'status', id: task.id, status: v as Status })}
          />
          <details open>
            <summary>
              Subtasks · {task.checks.filter(Boolean).length}/{task.checks.length}
            </summary>
            {task.checks.map((v, i) => (
              <label key={i} className="check">
                <input
                  type="checkbox"
                  checked={v}
                  onChange={() => send({ type: 'check', id: task.id, i })}
                />
                {['Verify requirements', 'Record outcome'][i]}
              </label>
            ))}
          </details>
          <button
            className="quiet"
            onClick={() => {
              send({ type: 'archive', ids: [task.id], archived: !task.archived });
              close();
            }}
          >
            {task.archived ? 'Restore' : 'Archive'} task
          </button>
          {task.archived && (
            <button
              className="quiet"
              onClick={() => {
                send({ type: 'trash', id: task.id, restore: false });
                close();
              }}
            >
              Move to trash
            </button>
          )}
        </>
      )}
      <small role="status">{s.log[0]}</small>
    </Dialog>
  );
}
export function Work() {
  const { model, w, s, send } = useDemo();
  const [view, setView] = useState<(typeof views)[number]>('List'),
    [search, setSearch] = useState(''),
    [priority, setPriority] = useState('All'),
    [owner, setOwner] = useState('All'),
    [sort, setSort] = useState('Due date'),
    [bucket, setBucket] = useState('Active'),
    [selected, setSelected] = useState(''),
    [ids, setIds] = useState<string[]>([]);
  const all = visibleTasks(model.index, s),
    rows = (
      bucket === 'Trash'
        ? s.tasks.filter((t) => t.trashed)
        : bucket === 'Archived'
          ? s.tasks.filter((t) => t.archived && !t.trashed)
          : all
    )
      .filter(
        (t) =>
          t.title.toLowerCase().includes(search.toLowerCase()) &&
          (priority === 'All' || t.priority === priority) &&
          (owner === 'All' || t.owner === owner),
      )
      .sort((a, b) => (sort === 'Title' ? a.title.localeCompare(b.title) : a.day - b.day));
  const task = [...all, ...s.tasks].find((x) => x.id === selected);
  const taskButton = (t: Task) => (
    <button className="task-link" onClick={() => setSelected(t.id)}>
      <small>{t.id}</small>
      {t.title}
    </button>
  );
  return (
    <>
      <Tabs label="Task views" items={views} value={view} onChange={setView} />
      <Pane label="Task views">
        <div className="toolbar">
          <label className="searchbox">
            <Search size={15} />
            <input
              aria-label="Search tasks"
              placeholder="Search tasks"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <Choice
            label="Priority"
            value={priority}
            items={['All', 'High', 'Normal', 'Low']}
            onChange={setPriority}
          />
          <Choice label="Assignee" value={owner} items={['All', ...w.team]} onChange={setOwner} />
          <Choice label="Sort" value={sort} items={['Due date', 'Title']} onChange={setSort} />
        </div>
        <div className="toolbar">
          <Choice
            label="Task collection"
            value={bucket}
            items={['Active', 'Archived', 'Trash']}
            onChange={(v) => {
              setBucket(v);
              setIds([]);
            }}
          />
          <button
            className="quiet"
            onClick={() => send({ type: 'saveView', view: { search, priority, owner, sort } })}
          >
            Save filters
          </button>
          <button
            className="quiet"
            disabled={!s.savedView}
            onClick={() => {
              if (s.savedView) {
                setSearch(s.savedView.search);
                setPriority(s.savedView.priority);
                setOwner(s.savedView.owner);
                setSort(s.savedView.sort);
              }
            }}
          >
            Load saved filters
          </button>
          {bucket !== 'Trash' && ids.length > 0 && (
            <button
              onClick={() => {
                send({
                  type: 'archive',
                  ids: rows.filter((t) => ids.includes(t.id)).map((t) => t.id),
                  archived: bucket === 'Active',
                });
                setIds([]);
              }}
              className="quiet"
            >
              {bucket === 'Active' ? 'Archive' : 'Restore'} selected
            </button>
          )}
        </div>
        {!rows.length ? (
          <p className="empty">No tasks match this view.</p>
        ) : view === 'List' ? (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Select</th>
                  <th>Task</th>
                  <th>Assignee</th>
                  <th>Status</th>
                  <th>Due</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((t) => (
                  <tr key={t.id}>
                    <td>
                      <input
                        type="checkbox"
                        aria-label={'Select ' + t.title}
                        disabled={t.id.endsWith('-FLOW')}
                        checked={ids.includes(t.id)}
                        onChange={() =>
                          setIds(
                            ids.includes(t.id) ? ids.filter((x) => x !== t.id) : [...ids, t.id],
                          )
                        }
                      />
                    </td>
                    <td>{taskButton(t)}</td>
                    <td>{t.owner}</td>
                    <td>
                      <Tag>{t.status}</Tag>
                    </td>
                    <td>Jun {t.day}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : view === 'Board' ? (
          <div className="kanban">
            {states.map((st) => (
              <div key={st}>
                <h4>{st}</h4>
                {rows
                  .filter((t) => t.status === st)
                  .map((t) => (
                    <article key={t.id}>
                      {taskButton(t)}
                      <small>
                        {t.priority} · {t.owner}
                      </small>
                    </article>
                  ))}
              </div>
            ))}
          </div>
        ) : view === 'Calendar' ? (
          <div className="calendar">
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i}>
                <small>JUN {i + 8}</small>
                {rows
                  .filter((t) => t.day === i + 8)
                  .map((t) => (
                    <div key={t.id}>{taskButton(t)}</div>
                  ))}
              </div>
            ))}
          </div>
        ) : view === 'Timeline' ? (
          <div className="timeline-tasks">
            {rows.map((t) => (
              <div key={t.id}>
                {taskButton(t)}
                <div className="track">
                  <i style={{ marginLeft: (t.day - 8) * 10 + '%', width: '30%' }} />
                </div>
                <small>Jun {t.day}</small>
              </div>
            ))}
          </div>
        ) : (
          <>
            <h3>{w.project}</h3>
            <Rows
              pairs={[
                ['Milestone', 'June 14 handover'],
                ['Completed', rows.filter((t) => t.status === 'Done').length + ' / ' + rows.length],
                ['Timezone', 'Asia/Kolkata'],
                [
                  'Workload',
                  w.team
                    .map((n) => n.split(' ')[0] + ' ' + rows.filter((t) => t.owner === n).length)
                    .join(' · '),
                ],
                [
                  'Promoted projects',
                  s.promotions
                    .filter((x) => x.startsWith('project:'))
                    .map((x) => x.slice(8))
                    .join(', ') || 'None',
                ],
              ]}
            />
          </>
        )}
      </Pane>
      {task && <TaskDetail task={task} close={() => setSelected('')} />}
    </>
  );
}
export function Proof() {
  const { s, send, w } = useDemo();
  const [actor, setActor] = useState('Department lead'),
    [sample, setSample] = useState('');
  return (
    <>
      <div className="line">
        <div>
          <div className="eyebrow">COMPLETION GATE</div>
          <h3>{s.tasks[0].title}</h3>
        </div>
        <Tag>{s.proof}</Tag>
      </div>
      <div className="two">
        <div>
          <h4>Required evidence</h4>
          {evidenceNames.map((name, i) => (
            <div className="evidence-row" key={name}>
              <label className="check">
                <input
                  type="checkbox"
                  disabled={['Submitted', 'Approved'].includes(s.proof)}
                  checked={s.evidence[i]}
                  onChange={() => send({ type: 'evidence', i })}
                />
                {name}
              </label>
              <button
                aria-label={'Inspect ' + name}
                className="icon-button"
                onClick={() => setSample(name)}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
          <button
            className="btn primary small"
            disabled={
              !s.evidence.every(Boolean) || !['Draft', 'Changes requested'].includes(s.proof)
            }
            onClick={() => send({ type: 'submit' })}
          >
            Submit for approval
          </button>
        </div>
        <div className="inset">
          <h4>Review chain</h4>
          <ol className="ledger">
            {reviewers.map((r, i) => (
              <li key={r}>
                {r}
                <small>
                  {s.proof === 'Approved' || (s.proof === 'Submitted' && i < s.stage)
                    ? 'Approved'
                    : s.proof === 'Submitted' && i === s.stage
                      ? 'Awaiting review'
                      : 'Pending'}
                </small>
              </li>
            ))}
          </ol>
          <Choice
            label="Review as"
            value={actor}
            items={['Evidence author', ...reviewers]}
            onChange={setActor}
          />
          <div className="buttons">
            <button
              className="quiet"
              disabled={s.proof !== 'Submitted' || actor !== reviewers[s.stage]}
              onClick={() => send({ type: 'review', approve: true, actor })}
            >
              Approve
            </button>
            <button
              className="quiet"
              disabled={s.proof !== 'Submitted' || actor !== reviewers[s.stage]}
              onClick={() => send({ type: 'review', approve: false, actor })}
            >
              Request changes
            </button>
          </div>
          {actor === 'Evidence author' && (
            <small>Independent reviewer required in this sample.</small>
          )}
        </div>
      </div>
      <details>
        <summary>Activity timeline</summary>
        {timeline(s).map((x, i) => (
          <p key={i}>{x}</p>
        ))}
      </details>
      {sample && (
        <Dialog title={sample} close={() => setSample('')}>
          <EvidenceGraphic kind={evidenceNames.indexOf(sample)} />
          <div className="evidence-display">
            {sample === evidenceNames[0] ? (
              <>
                <PanelTop />
                <span>Before · Bay unsecured</span>
                <Check />
                <span>After · Safety markings applied</span>
              </>
            ) : sample === evidenceNames[1] ? (
              <>
                <MapPin />
                Sample position · 4 m accuracy inside a 60 m geofence
              </>
            ) : sample === evidenceNames[2] ? (
              <>
                <FileSignature />
                Sample signatory · {w.team[0]}
              </>
            ) : (
              <>
                <ClipboardCheck />
                Bay inspected · Hazard cleared · Handover recorded
              </>
            )}
          </div>
          <p>Fictional evidence record for {s.tasks[0].id}.</p>
        </Dialog>
      )}
    </>
  );
}
