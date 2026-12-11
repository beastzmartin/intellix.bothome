'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  Bell,
  Blocks,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  ChartNoAxesCombined,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Compass,
  FileCheck2,
  LayoutDashboard,
  Lightbulb,
  Map,
  MonitorCog,
  Moon,
  PanelLeft,
  RotateCcw,
  Search,
  ShieldCheck,
  SquareCheckBig,
  Sun,
  UsersRound,
  Workflow,
} from 'lucide-react';
import { Dialog, Tag, useDemo } from './Demo';
import { visibleTasks, modules, timeline, workspaces, type Module } from './model';
import { reportSeries } from './analytics';
import { Chart } from './Insights';
const Work = dynamic(() => import('./Work').then((x) => x.Work)),
  Proof = dynamic(() => import('./Work').then((x) => x.Proof)),
  Voice = dynamic(() => import('./Intelligence').then((x) => x.Voice)),
  Automation = dynamic(() => import('./Intelligence').then((x) => x.Automation)),
  Ideas = dynamic(() => import('./Intelligence').then((x) => x.Ideas)),
  Integrations = dynamic(() => import('./Intelligence').then((x) => x.Integrations)),
  Attendance = dynamic(() => import('./People').then((x) => x.Attendance)),
  People = dynamic(() => import('./People').then((x) => x.People)),
  Reports = dynamic(() => import('./Insights').then((x) => x.Reports)),
  Field = dynamic(() => import('./Insights').then((x) => x.Field)),
  Client = dynamic(() => import('./Insights').then((x) => x.Client)),
  Governance = dynamic(() => import('./Governance').then((x) => x.Governance));
const items = {
  Overview: LayoutDashboard,
  'Work management': SquareCheckBig,
  'Completion proof': FileCheck2,
  'Intellix AI': AudioLines,
  Attendance: CalendarCheck,
  'HRMS & payroll': UsersRound,
  Automation: Workflow,
  Reports: ChartNoAxesCombined,
  'Field operations': Map,
  'Client portal': BriefcaseBusiness,
  'Access & governance': ShieldCheck,
  Integrations: Blocks,
  Ideas: Lightbulb,
};
const views = {
  'Work management': Work,
  'Completion proof': Proof,
  'Intellix AI': Voice,
  Attendance,
  'HRMS & payroll': People,
  Automation,
  Reports,
  'Field operations': Field,
  'Client portal': Client,
  'Access & governance': Governance,
  Integrations,
  Ideas,
};
function Overview() {
  const { s, w, model, send } = useDemo();
  const [period, setPeriod] = useState('This week');
  const tasks = visibleTasks(model.index, s);
  const done = tasks.filter((t) => t.status === 'Done').length;
  const waiting = tasks.filter((t) => t.status === 'In review').length;
  const values = reportSeries(model, 'Task completions', period === 'Last week', 'All');
  return (
    <>
      <div className="dash-intro">
        <div>
          <div className="eyebrow">WORKSPACE OVERVIEW</div>
          <h3>Operations overview</h3>
          <p>
            {w.project} <span> / </span> {period === 'This week' ? 'June 8–14' : 'June 1–7'}
          </p>
        </div>
        <label className="period">
          <CalendarCheck size={15} />
          <select
            aria-label="Overview reporting period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            <option>This week</option>
            <option>Last week</option>
          </select>
        </label>
      </div>
      <div className="stats">
        {(
          [
            ['Active tasks', tasks.length - done, 'Work management', SquareCheckBig],
            ['In review', waiting, 'Completion proof', FileCheck2],
            ['Team members', w.team.length, 'HRMS & payroll', UsersRound],
            ['Completed', done, 'Reports', CheckCheck],
          ] as const
        ).map(([n, v, m, Icon]) => (
          <button key={n} onClick={() => send({ type: 'module', name: m })}>
            <span>
              <Icon size={15} />
              {n}
            </span>
            <b>{String(v).padStart(2, '0')}</b>
          </button>
        ))}
      </div>
      <div className="overview-split">
        <div className="box chart-card">
          <div className="line">
            <h4>Delivery activity</h4>
            <span className="key">Completed tasks</span>
          </div>
          <Chart
            values={values}
            labels={['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']}
            unit="Daily completed tasks"
          />
        </div>
        <div className="box">
          <div className="line">
            <h4>Work queue</h4>
            <Tag>{tasks.length}</Tag>
          </div>
          {tasks
            .filter((t) => t.status !== 'Done')
            .slice(0, 3)
            .map((t) => (
              <button
                className="queue"
                key={t.id}
                onClick={() =>
                  send({ type: 'module', name: t.proof ? 'Completion proof' : 'Work management' })
                }
              >
                <span className="avatar">
                  {t.owner
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <span>
                  <b>{t.title}</b>
                  <small>
                    {t.id} · {t.status}
                  </small>
                </span>
                <ChevronRight size={14} />
              </button>
            ))}
        </div>
      </div>
    </>
  );
}
function Environment() {
  const { model, w, s, send } = useDemo();
  const [modal, setModal] = useState(''),
    [search, setSearch] = useState(''),
    [drawer, setDrawer] = useState(false),
    [theme, setTheme] = useState<'light' | 'dark' | undefined>();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearch('');
        setModal('Command palette');
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
  function select(m: Module) {
    send({ type: 'module', name: m });
    setModal('');
    setDrawer(false);
  }
  const Panel = model.module === 'Overview' ? Overview : views[model.module];
  const list = modules.filter((m) => m.toLowerCase().includes(search.toLowerCase()));
  return (
    <div
      className={'product-frame ' + (theme === 'light' ? 'demo-light' : '')}
      ref={root}
      data-theme={theme}
    >
      <div className="frame-bar">
        <div className="line">
          <span className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="mono">workspace / {w.name.toLowerCase().replaceAll(' ', '-')}</span>
        </div>
        <div className="sample">
          <i />
          Interactive demo · Sample data
        </div>
      </div>
      <div className="dashboard">
        <aside className={'sidebar ' + (drawer ? 'shown' : '')} id="module-sidebar">
          <label className="switcher">
            <span className="ws-icon">
              <Building2 size={18} />
            </span>
            <span>
              <small>WORKSPACE</small>
              <select
                aria-label="Switch workspace"
                value={w.name}
                onChange={(e) => {
                  send({
                    type: 'workspace',
                    i: workspaces.findIndex((x) => x.name === e.target.value),
                  });
                  setDrawer(false);
                }}
              >
                {workspaces.map((x) => (
                  <option key={x.name}>{x.name}</option>
                ))}
              </select>
            </span>
          </label>
          <div className="side-label">WORKSPACE</div>
          {modules.slice(0, 7).map((m) => {
            const Icon = items[m];
            return (
              <button
                key={m}
                className={model.module === m ? 'active' : ''}
                aria-current={model.module === m ? 'page' : undefined}
                onClick={() => select(m)}
              >
                <Icon size={16} />
                {m}
              </button>
            );
          })}
          <details open={modules.slice(7).some((m) => m === model.module) || undefined}>
            <summary>
              More modules <ChevronDown size={14} />
            </summary>
            {modules.slice(7).map((m) => {
              const Icon = items[m];
              return (
                <button
                  key={m}
                  className={model.module === m ? 'active' : ''}
                  onClick={() => select(m)}
                >
                  <Icon size={16} />
                  {m}
                </button>
              );
            })}
          </details>
          <div className="side-foot">
            <ShieldCheck size={14} /> Isolated workspace
          </div>
        </aside>
        <div className="desktop-canvas">
          <div className="app-bar">
            <div>
              <button
                className="icon-button app-menu"
                aria-label="Toggle module navigation"
                aria-expanded={drawer}
                aria-controls="module-sidebar"
                onClick={() => setDrawer(!drawer)}
              >
                <PanelLeft size={16} />
              </button>
              <Compass size={15} />
              <span>Workspace</span>
              <ChevronRight size={13} />
              <b>{model.module}</b>
            </div>
            <div>
              <button
                className="command-button"
                aria-label="Open command palette"
                onClick={() => {
                  setModal('Command palette');
                  setSearch('');
                }}
              >
                <Search size={14} />
                <kbd>⌘ K</kbd>
              </button>
              <button
                className="icon-button"
                aria-label="Switch demo theme"
                onClick={() =>
                  setTheme(
                    (theme ?? document.documentElement.dataset.theme) === 'dark' ? 'light' : 'dark',
                  )
                }
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button
                className="icon-button"
                aria-label="Activity notifications"
                onClick={() => setModal('Activity notifications')}
              >
                <Bell size={16} />
              </button>
              <button
                className="avatar"
                aria-label="Sample profile"
                onClick={() => setModal('Sample profile')}
              >
                {w.team[0]
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </button>
            </div>
          </div>
          <div className="app-content" key={model.index + '-' + model.module + '-' + model.section}>
            {model.module !== 'Overview' && (
              <div className="panel-head">
                <div className="eyebrow">{w.name}</div>
                <h3>{model.module}</h3>
              </div>
            )}
            <Panel />
          </div>
        </div>
      </div>
      <div className="frame-foot">
        <span>
          <CircleDot size={13} />
          Browser-local session
        </span>
        <button onClick={() => send({ type: 'reset' })}>
          <RotateCcw size={13} />
          Reset demo
        </button>
      </div>
      {modal && (
        <Dialog title={modal} close={() => setModal('')}>
          {modal === 'Command palette' ? (
            <>
              <input
                autoFocus
                className="full-input"
                aria-label="Find a module"
                placeholder="Find a module…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {list.map((m) => (
                <button key={m} className="record" onClick={() => select(m)}>
                  {m}
                  <ChevronRight size={14} />
                </button>
              ))}
              {!list.length && <p>No matching modules.</p>}
            </>
          ) : modal === 'Sample profile' ? (
            <>
              <h4>{w.team[0]}</h4>
              <p>Workspace administrator · {w.name}</p>
            </>
          ) : (
            <ul className="ledger">
              {timeline(s).map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          )}
        </Dialog>
      )}
    </div>
  );
}
export function Workspace() {
  const { model } = useDemo();
  return (
    <section id="workspace" className="wrap workspace-section" tabIndex={-1}>
      <div className="section-bar">
        <h2 className="eyebrow">
          <span className="eyeline" />
          Product explorer
        </h2>
        <span className="technical">
          <MonitorCog size={14} />
          Interactive workspace
        </span>
      </div>
      <Environment key={model.version} />
    </section>
  );
}
