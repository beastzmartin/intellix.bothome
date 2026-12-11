'use client';
import {
  Fragment,
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
  useState,
} from 'react';
import type { Dispatch, ReactNode } from 'react';
import { initial, reducer, workspaces, type Event, type Model, type Module } from './model';
const Context = createContext<{ model: Model; send: Dispatch<Event> } | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [model, send] = useReducer(reducer, undefined, initial);
  return (
    <Context.Provider value={{ model, send }}>
      <Fragment key={model.version}>{children}</Fragment>
    </Context.Provider>
  );
}
export function useDemo() {
  const value = useContext(Context);
  if (!value) throw Error('Demo provider required');
  const { model, send } = value;
  return { model, send, s: model.spaces[model.index], w: workspaces[model.index] };
}
export function jump(name: Module, send: Dispatch<Event>, section?: string) {
  send({ type: 'module', name, section });
  const panel = document.getElementById('workspace');
  panel?.focus({ preventScroll: true });
  panel?.scrollIntoView({ block: 'start' });
}
export function usePlayback(playing: boolean, delay: number, tick: () => void) {
  const ref = useRef<HTMLDivElement>(null),
    next = useRef(tick);
  next.current = tick;
  useEffect(() => {
    if (!playing || !ref.current) return;
    let visible = false;
    let timer: number | undefined;
    const update = () => {
      window.clearInterval(timer);
      if (visible && !document.hidden) timer = window.setInterval(() => next.current(), delay);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(ref.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [playing, delay]);
  return ref;
}
export function Choice({
  label,
  value,
  items,
  onChange,
}: {
  label: string;
  value: string;
  items: readonly string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="choice">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {items.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
}
export function Tabs<T extends string>({
  label,
  items,
  value,
  onChange,
}: {
  label: string;
  items: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  const [id] = useState(() => label.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {items.map((x, i) => (
        <button
          key={x}
          role="tab"
          type="button"
          aria-controls={id + '-panel'}
          aria-selected={value === x}
          tabIndex={value === x ? 0 : -1}
          onClick={() => onChange(x)}
          onKeyDown={(e) => {
            let n = i;
            if (e.key === 'ArrowRight') n = (i + 1) % items.length;
            else if (e.key === 'ArrowLeft') n = (i + items.length - 1) % items.length;
            else if (e.key === 'Home') n = 0;
            else if (e.key === 'End') n = items.length - 1;
            else return;
            e.preventDefault();
            onChange(items[n]);
            (e.currentTarget.parentElement?.children[n] as HTMLButtonElement | undefined)?.focus();
          }}
        >
          {x}
        </button>
      ))}
    </div>
  );
}
export function Pane({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      id={label.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-panel'}
      aria-label={label}
      role="tabpanel"
      className="pane"
    >
      {children}
    </div>
  );
}
export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}
export function Rows({ pairs }: { pairs: ReadonlyArray<readonly [string, ReactNode]> }) {
  return (
    <dl className="rows">
      {pairs.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Dialog({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const opener = document.activeElement;
    d.showModal();
    return () => {
      d.close();
      if (opener instanceof HTMLElement && opener.isConnected)
        opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="dialog-card">
        <div className="line">
          <h3>{title}</h3>
          <button className="quiet" onClick={close}>
            Close
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
