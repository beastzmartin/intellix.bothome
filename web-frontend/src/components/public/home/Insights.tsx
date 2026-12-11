'use client';
import { useState } from 'react';
import { Choice, Pane, Rows, Tag, Tabs, useDemo, usePlayback } from './Demo';
import { reportMetrics as metrics, reportSeries, type Metric } from './analytics';
import { visibleTasks, workspaces } from './model';
const samples = [
  { x: 62, y: 164, state: 'Moving' },
  { x: 130, y: 164, state: 'Moving' },
  { x: 180, y: 134, state: 'Stationary' },
  { x: 214, y: 110, state: 'On-site' },
  { x: 214, y: 110, state: 'Paused' },
  null,
  null,
  { x: 318, y: 64, state: 'Moving' },
  { x: 365, y: 64, state: 'On-site' },
];
export function Field() {
  const { w } = useDemo();
  const [frame, setFrame] = useState(0),
    [play, setPlay] = useState(false),
    [speed, setSpeed] = useState('60×'),
    [worker, setWorker] = useState<string>(w.team[0]),
    [site, setSite] = useState('Service depot'),
    [retention, setRetention] = useState('7 days');
  const ref = usePlayback(play, Math.max(250, 60000 / parseInt(speed)), () => {
    if (frame >= samples.length - 2) setPlay(false);
    setFrame(Math.min(samples.length - 1, frame + 1));
  });
  const delta = w.team.findIndex((n) => n === worker) * 6;
  const p = samples[frame],
    gap = p === null;
  return (
    <div ref={ref}>
      <div className="toolbar">
        <Choice
          label="Worker"
          value={worker}
          items={w.team}
          onChange={(v) => {
            setWorker(v);
            setFrame(0);
            setPlay(false);
          }}
        />
        <Choice
          label="Site"
          value={site}
          items={['Service depot', 'Customer hub']}
          onChange={setSite}
        />
        <Choice label="Playback" value={speed} items={['10×', '60×', '300×']} onChange={setSpeed} />
      </div>
      <svg
        className="field-map"
        viewBox="0 0 450 205"
        role="img"
        aria-label={'Fictional route · ' + worker + ' · ' + (p?.state || 'No data')}
      >
        <defs>
          <pattern
            id="streets"
            width="68"
            height="42"
            patternTransform="rotate(-10)"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="3"
              y="3"
              width="53"
              height="30"
              rx="3"
              fill="var(--surface-active)"
              stroke="var(--border)"
            />
            <path d="M0 39h68" stroke="var(--surface)" strokeWidth="7" />
          </pattern>
        </defs>
        <rect width="450" height="205" fill="url(#streets)" />
        <path
          d="M0 179 127 169 232 101 341 58 450 61"
          stroke="var(--surface)"
          strokeWidth="20"
          fill="none"
        />
        <circle
          cx="214"
          cy="110"
          r="40"
          fill="var(--primary)"
          fillOpacity=".09"
          stroke="var(--primary)"
          strokeDasharray="4 4"
        />
        <path
          d="m334 30 62 5 12 56-78 6Z"
          fill="var(--primary)"
          fillOpacity=".08"
          stroke="var(--primary)"
          strokeDasharray="4 4"
        />
        <g fill="none" stroke="var(--primary)" strokeWidth="3">
          {[samples.slice(0, Math.min(frame + 1, 5)), samples.slice(7, frame + 1)].map((seg, i) => (
            <polyline
              key={i}
              points={seg.map((v) => (v ? v.x + delta + ',' + (v.y - delta) : '')).join(' ')}
            />
          ))}
        </g>
        {p && (
          <g>
            <circle cx={p.x + delta} cy={p.y - delta} r="10" fill="var(--primary)" opacity=".2" />
            <circle
              cx={p.x + delta}
              cy={p.y - delta}
              r="5"
              fill="var(--primary)"
              stroke="white"
              strokeWidth="2"
            />
          </g>
        )}
        <g className="map-label">
          <text x="165" y="163">
            Service depot
          </text>
          <text x="330" y="119">
            Customer hub
          </text>
        </g>
      </svg>
      <div className="toolbar">
        <button
          className="quiet"
          onClick={() => {
            if (frame === 8) setFrame(0);
            setPlay(!play);
          }}
        >
          {play ? 'Pause' : 'Play'} route
        </button>
        <input
          type="range"
          aria-label="Route timestamp"
          min="0"
          max="8"
          value={frame}
          onChange={(e) => {
            setPlay(false);
            setFrame(+e.target.value);
          }}
        />
        <b className="mono">09:{String(frame * 5).padStart(2, '0')}</b>
      </div>
      <Rows
        pairs={[
          ['Worker state', gap ? 'Offline · No data — Not interpolated' : p.state],
          [
            'Site event',
            gap
              ? 'Location gap'
              : site === 'Service depot' && frame === 3
                ? 'Geofence entry'
                : site === 'Service depot' && frame === 4
                  ? 'Dwell alert · 5 min'
                  : site === 'Customer hub' && frame === 8
                    ? 'Geofence entry'
                    : 'No recorded event',
          ],
          ['Consent', 'Sample worker opted in for shift tracking'],
          [
            'Route events',
            frame >= 7
              ? '09:15 entry · 09:20 dwell · 09:25 gap · 09:35 observed outside'
              : frame >= 4
                ? '09:15 entry · 09:20 dwell'
                : 'Inspection route in progress',
          ],
        ]}
      />
      <details>
        <summary>Privacy and retention</summary>
        <Choice
          label="Illustrative retention"
          value={retention}
          items={['7 days', '14 days', '30 days']}
          onChange={setRetention}
        />
      </details>
    </div>
  );
}
export function Chart({
  values,
  labels,
  unit,
}: {
  values: number[];
  labels: string[];
  unit: string;
}) {
  const max = Math.max(4, ...values),
    step = 370 / Math.max(1, values.length - 1),
    coords = values.map((v, i) => [39 + i * step, 112 - (v / max) * 82]);
  const pts = coords.map((pt) => pt.join(',')).join(' ');
  return (
    <svg
      className="chart"
      viewBox="0 0 436 144"
      role="img"
      aria-label={unit + ' by day. ' + labels.map((x, i) => x + ': ' + values[i]).join(', ')}
    >
      {[0, 0.5, 1].map((k) => (
        <g key={k}>
          <path d={'M38 ' + (112 - k * 82) + 'H410'} stroke="var(--border)" strokeDasharray="3 4" />
          <text x="6" y={116 - k * 82}>
            {+(max * k).toFixed(1)}
          </text>
        </g>
      ))}
      <polygon points={'39,112 ' + pts + ' 409,112'} fill="var(--primary)" fillOpacity=".09" />
      <polyline
        points={pts}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {coords.map(([x, y], i) => (
        <g key={labels[i]}>
          <circle
            cx={x}
            cy={y}
            r="3.3"
            fill="var(--surface)"
            stroke="var(--primary)"
            strokeWidth="2"
          />
          <text x={x} y="135" textAnchor="middle">
            {labels[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Reports() {
  const { model, send } = useDemo();
  const [range, setRange] = useState('7 days'),
    [department, setDepartment] = useState('All'),
    [metric, setMetric] = useState<Metric>(metrics[0]),
    [question, setQuestion] = useState('How did the period close?'),
    [schedule, setSchedule] = useState('Email');
  const s = model.spaces[model.index],
    ws = workspaces[model.index];
  const date = range === '7 days' ? 8 : 1;
  const n = metrics.indexOf(metric);
  const values = reportSeries(model, metric, range !== '7 days', department);
  const labels = values.map((_, i) => 'Jun ' + (date + i));
  const total = values.reduce((a, b) => a + b, 0);
  const summary =
    question === 'Which day was highest?'
      ? labels[values.indexOf(Math.max(...values))] + ' peaked at ' + Math.max(...values)
      : labels[6] + ' closed at ' + values[6] + ', compared with ' + values[0] + ' on ' + labels[0];
  function csv() {
    const blob = new Blob(
      [['date,' + metric, ...labels.map((d, i) => d + ',' + values[i])].join('\n')],
      { type: 'text/csv' },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'intellix-sample-report.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <>
      <div className="toolbar">
        <Choice
          label="Workspace"
          items={workspaces.map((x) => x.name)}
          value={ws.name}
          onChange={(x) =>
            send({ type: 'workspace', i: workspaces.findIndex((w) => w.name === x) })
          }
        />
        <Choice
          label="Period"
          value={range}
          items={['7 days', 'Previous week']}
          onChange={setRange}
        />
        <Choice
          label="Department"
          value={department}
          items={['All', 'Operations', 'Field']}
          onChange={setDepartment}
        />
        <Choice
          label="Metric"
          value={metric}
          items={metrics}
          onChange={(v) => setMetric(metrics.find((m) => m === v) ?? metrics[0])}
        />
      </div>
      <div className="line">
        <h3>{metric}</h3>
        <Tag>Daily sample series</Tag>
      </div>
      <Chart values={values} labels={labels} unit={metric} />
      <Choice
        label="Ask a sample question"
        value={question}
        items={['How did the period close?', 'Which day was highest?']}
        onChange={setQuestion}
      />
      <p>
        {summary}.{' '}
        <small>
          Fact sheet F-{model.index + 1}.{n + 1}
        </small>
      </p>
      <div className="buttons">
        <button className="quiet" onClick={csv}>
          Download CSV
        </button>
        <button
          className="quiet"
          onClick={() =>
            send({
              type: 'snapshot',
              summary:
                metric +
                ' · ' +
                range +
                ' · ' +
                department +
                ' · ' +
                total +
                ' daily observations in total',
            })
          }
        >
          Save snapshot
        </button>
      </div>
      <details>
        <summary>Snapshots and scheduled delivery</summary>
        {s.workflow === 8 && (
          <p>Handover report · Field task approved, client update shared and attendance ready.</p>
        )}
        {s.snapshots.map((x, i) => (
          <p key={i}>{x}</p>
        ))}
        <Choice
          label="Delivery preview"
          value={schedule}
          items={['Email', 'WhatsApp']}
          onChange={setSchedule}
        />
        <p>Monday digest via {schedule}. PDF and XLSX are format previews.</p>
      </details>
    </>
  );
}
const portalViews = ['External client view', 'Internal workspace'] as const;
export function Client() {
  const { s, w, model } = useDemo();
  const [view, setView] = useState<(typeof portalViews)[number]>('External client view');
  const publicMilestones = [
    ['Kickoff brief', 'Shared'],
    ['Site handover', s.workflow >= 6 ? 'Published' : 'Pending release'],
    ['Inspection package', s.proof === 'Approved' ? 'Approved' : 'Preparing'],
  ];
  const shared = publicMilestones.filter((x) =>
    ['Shared', 'Published', 'Approved'].includes(x[1]),
  ).length;
  return (
    <>
      <Tabs label="Portal audience" items={portalViews} value={view} onChange={setView} />
      <Pane label="Portal audience">
        <div className="line">
          <h3>{w.project}</h3>
          <Tag>{view === 'External client view' ? 'Client portal' : 'Staff only'}</Tag>
        </div>
        <p>
          {shared} of {publicMilestones.length} deliverables released
        </p>
        <progress aria-label="Shared deliverables" value={shared} max="3" />
        <Rows pairs={publicMilestones.map(([a, b]) => [a, b])} />
        {view === 'Internal workspace' ? (
          <Rows
            pairs={[
              ['Internal tasks', visibleTasks(model.index, s).length],
              ['Payroll cutoff', s.payrollLocked ? 'Locked' : 'Open'],
              ['Private reviewer note', 'Verify the site log before publishing.'],
              ['Automation runs', s.runLog.length],
            ]}
          />
        ) : (
          <p>
            {s.workflow >= 6
              ? 'Recent update · Field handover approved and shared.'
              : 'Recent update · Project kickoff brief is available.'}
          </p>
        )}
      </Pane>
    </>
  );
}
