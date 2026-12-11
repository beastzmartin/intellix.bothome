'use client';
import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  AudioLines,
  Blocks,
  BookOpen,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCheck,
  ChevronDown,
  FileText,
  Fingerprint,
  GitBranch,
  Layers3,
  ListTodo,
  Menu,
  Moon,
  Network,
  ShieldCheck,
  Sun,
  Users,
  Wallet,
  Workflow,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useDemo, jump } from './Demo';
import { appLink, site } from './config';
import { type Module } from './model';
type Entry = [string, string, Module, LucideIcon];
const groups: { name: string; items: Entry[] }[] = [
  {
    name: 'Work management',
    items: [
      ['Tasks & projects', 'Plan dependencies', 'Work management', ListTodo],
      ['Completion proof', 'Review field evidence', 'Completion proof', Fingerprint],
      ['Approvals', 'Inspect review stages', 'Completion proof', CheckCheck],
      ['Ideas', 'Promote proposals', 'Ideas', BookOpen],
    ],
  },
  {
    name: 'Workforce',
    items: [
      ['Attendance 3.0', 'Inspect a shift', 'Attendance', CalendarCheck],
      ['Field operations', 'Replay a route', 'Field operations', Activity],
      ['Location intelligence', 'Explore service zones', 'Field operations', Network],
      ['Shift management', 'Review a roster', 'HRMS & payroll', CalendarCheck],
    ],
  },
  {
    name: 'People operations',
    items: [
      ['HRMS', 'Explore employee records', 'HRMS & payroll', Users],
      ['Recruitment', 'Advance a candidate', 'HRMS & payroll', BriefcaseBusiness],
      ['Leave & performance', 'Review team readiness', 'HRMS & payroll', Layers3],
      ['Payroll', 'Inspect a payslip', 'HRMS & payroll', Wallet],
    ],
  },
  {
    name: 'Intelligence',
    items: [
      ['Intellix AI & voice', 'Turn a brief into tasks', 'Intellix AI', AudioLines],
      ['Automation Studio', 'Dry-run a rule', 'Automation', Workflow],
      ['Report Center', 'Inspect operating data', 'Reports', FileText],
      ['MCP integrations', 'Explore tool calls', 'Integrations', Blocks],
    ],
  },
];
export function Brand() {
  return (
    <a href="#top" className="brand" aria-label="IntellixBot home">
      <span aria-hidden="true" className="brand-mark">
        {site.logo}
      </span>
      Intellix<span className="brand-end">Bot</span>
    </a>
  );
}
export function AccountLink({
  children,
  path = '/register',
  className = '',
}: {
  children: React.ReactNode;
  path?: string;
  className?: string;
}) {
  const [suffix, setSuffix] = useState('');
  useEffect(() => {
    const ref = new URLSearchParams(location.search).get('ref');
    if (ref && /^[a-z0-9]{4,20}$/i.test(ref)) setSuffix('?ref=' + encodeURIComponent(ref));
  }, []);
  return (
    <a
      className={className}
      href={appLink(path) + (path === '/register' || path === '/login' ? suffix : '')}
    >
      {children}
    </a>
  );
}
export function Header() {
  const { send } = useDemo();
  const [open, setOpen] = useState(''),
    [mobile, setMobile] = useState(false),
    [dark, setDark] = useState(false);
  const root = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null),
    trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);
  function theme() {
    const v = !dark;
    setDark(v);
    document.documentElement.dataset.theme = v ? 'dark' : 'light';
    try {
      localStorage.setItem('intellix.home.theme', v ? 'dark' : 'light');
    } catch {}
  }
  function close() {
    setOpen('');
    setMobile(false);
  }
  useEffect(() => {
    if (!open && !mobile) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (open) {
          setOpen('');
          trigger.current?.focus();
        } else {
          close();
          toggle.current?.focus();
        }
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open, mobile]);
  function dest(m: Module, section?: string) {
    close();
    jump(m, send, section);
  }
  return (
    <header className="site-head" ref={root}>
      <div className="wrap header-in">
        <Brand />
        <button
          className="icon-button mobile-only"
          ref={toggle}
          aria-expanded={mobile}
          aria-controls="site-navigation"
          aria-label="Toggle navigation"
          onClick={() => {
            setMobile(!mobile);
            setOpen('');
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          id="site-navigation"
          className={'main-nav ' + (mobile ? 'is-open' : '')}
          aria-label="Main navigation"
        >
          {['Product', 'Solutions'].map((label) => (
            <button
              key={label}
              aria-expanded={open === label}
              aria-controls={'menu-' + label}
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setOpen(open === label ? '' : label);
              }}
            >
              {label}
              <ChevronDown size={14} />
            </button>
          ))}
          <button onClick={() => dest('Work management')}>Tasks</button>
          <button onClick={() => dest('Attendance')}>Attendance</button>
          <a onClick={close} href="#pricing">
            Pricing
          </a>
          <a onClick={close} href="#resources">
            Resources
          </a>
          <AccountLink path="/login" className="mobile-only">
            Sign in
          </AccountLink>
        </nav>
        <div className="head-actions">
          <button
            className="icon-button theme-control"
            aria-label={dark ? 'Use light theme' : 'Use dark theme'}
            onClick={theme}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <AccountLink path="/login" className="sign-in">
            Sign in
          </AccountLink>
          <AccountLink className="btn primary small">Create account</AccountLink>
        </div>
      </div>
      {open && (
        <div className="drop wrap" id={'menu-' + open}>
          {open === 'Product' ? (
            groups.map((g) => (
              <div key={g.name}>
                <h3>{g.name}</h3>
                {g.items.map(([name, desc, module, Icon]) => (
                  <button
                    key={name}
                    onClick={() =>
                      dest(
                        module,
                        (
                          {
                            Recruitment: 'Recruitment',
                            'Leave & performance': 'Performance',
                            'Shift management': 'Roster & leave',
                            HRMS: 'Directory',
                            Payroll: 'Payroll',
                          } as Record<string, string>
                        )[name],
                      )
                    }
                  >
                    <Icon size={18} />
                    <span>
                      {name}
                      <small>{desc}</small>
                    </span>
                  </button>
                ))}
              </div>
            ))
          ) : (
            <div>
              <h3>Explore solutions</h3>
              {[
                ['By industry', '#solutions', Layers3],
                ['Connected workflow', '#workflow', GitBranch],
                ['Access & governance', '#governance', ShieldCheck],
              ].map(([name, link, icon]) => {
                const Icon = icon as LucideIcon;
                return (
                  <a key={String(name)} href={String(link)} onClick={close}>
                    <Icon size={18} />
                    {String(name)}
                    <ArrowUpRight size={13} />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
