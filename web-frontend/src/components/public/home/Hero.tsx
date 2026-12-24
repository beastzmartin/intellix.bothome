'use client';
import { useState } from 'react';
import { Boxes, ChevronRight, Hexagon, Layers3, Play, Users, Workflow } from 'lucide-react';
import { jump, useDemo } from './Demo';
import { AccountLink } from './Navigation';
import { company } from './config';
import type { Module } from './model';
const layers = [
  {
    name: 'Work',
    caption: 'Projects & delivery',
    module: 'Work management' as Module,
    Icon: Layers3,
    y: 65,
  },
  {
    name: 'People',
    caption: 'Attendance & payroll',
    module: 'HRMS & payroll' as Module,
    Icon: Users,
    y: 124,
  },
  {
    name: 'Automation',
    caption: 'Rules & approvals',
    module: 'Automation' as Module,
    Icon: Workflow,
    y: 183,
  },
];
function Stack({ active }: { active: number }) {
  return (
    <svg className="stack-art" viewBox="0 0 530 325" role="img" aria-labelledby="stack-title">
      <title id="stack-title">
        Three connected operating layers. {layers[active].caption} selected.
      </title>
      <defs>
        <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".85" fill="var(--border-strong)" />
        </pattern>
        <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 5 5 0" stroke="var(--primary)" strokeOpacity=".25" strokeWidth=".75" />
        </pattern>
      </defs>
      <rect width="530" height="325" fill="url(#dots)" />
      <g stroke="var(--border-strong)" strokeWidth="1" fill="none">
        <path d="M30 220 261 312 497 215M45 72l208-54 228 89" strokeDasharray="3 6" />
        <path d="M96 100v136m299-139v142m-142-97v156" strokeDasharray="2 5" />
      </g>
      {[2, 1, 0].map((i) => {
        const { y } = layers[i],
          accent = i === active;
        return (
          <g key={i} transform={'translate(0 ' + y + ')'} strokeLinejoin="round">
            <path
              d="m96 35 135-69a13 13 0 0 1 11 0l154 65q8 4 0 8l-139 75a14 14 0 0 1-12 0L96 48q-8-4 0-8Z"
              fill={accent ? 'var(--primary-hover)' : 'var(--border-strong)'}
              stroke={accent ? 'var(--primary-ink)' : 'var(--muted-foreground)'}
            />
            <path
              d="M94 29 231-40q6-3 12 0l152 65q9 4 0 9l-139 75q-6 3-12 0L95 42q-11-6-1-13Z"
              fill={accent ? 'var(--primary)' : 'var(--surface)'}
              stroke={accent ? 'var(--primary-ink)' : 'var(--muted-foreground)'}
              strokeWidth="1.2"
            />
            <g
              transform="matrix(.96,.425,-.865,.46,235,-30)"
              stroke={accent ? 'white' : 'var(--primary)'}
              fill="none"
              strokeWidth="1.4"
              opacity={accent ? 0.86 : 0.61}
            >
              <rect x="6" y="4" width="146" height="143" rx="9" strokeDasharray="3 4" />
              <rect x="47" y="46" width="65" height="58" rx="6" />
              <rect x="53" y="52" width="53" height="46" rx="4" />
              {[0, 1, 2, 3].map((n) => (
                <g key={n}>
                  <path
                    d={
                      'M' +
                      (60 + n * 12) +
                      ' 46v-12l' +
                      (n % 2 ? 7 : -6) +
                      ' -8v-8 M' +
                      (60 + n * 12) +
                      ' 104v14l' +
                      (n % 2 ? -7 : 6) +
                      ' 8v10'
                    }
                  />
                  <circle cx={60 + n * 12 + (n % 2 ? 7 : -6)} cy="16" r="2" />
                </g>
              ))}
              <path d="M47 62H24l-8-8M47 75H28l-8 9M47 88H23v18m89-42h18l9-10m-27 21h22l8 7m-30 7h18v14" />
              {i === 0 ? (
                <path strokeWidth="4" d="M64 64h8v20h-8m16-20h13l-4 7 5 6-6 7h-8z" />
              ) : i === 1 ? (
                <g>
                  <circle cx="80" cy="68" r="6" />
                  <path d="M68 86q0-14 12-14t12 14" />
                </g>
              ) : (
                <path d="m82 60-14 19h10l-2 10 14-20H80z" />
              )}
            </g>
          </g>
        );
      })}
      <g fill="var(--surface)" stroke="var(--border-strong)">
        <rect x="350" y="37" width="126" height="27" rx="4" />
        <rect x="18" y="181" width="84" height="26" rx="4" />
      </g>
      <g className="svg-label" fill="var(--muted-foreground)">
        <text x="362" y="54">
          WORKSPACE / 01
        </text>
        <text x="30" y="198">
          TENANT OS
        </text>
      </g>
      <g fill="none" stroke="var(--muted-foreground)" strokeWidth=".8">
        <path d="M350 51h-16l-11 9M102 194h13l12-9" />
      </g>
    </svg>
  );
}
export function Hero() {
  const { send } = useDemo();
  const [active, setActive] = useState(0);
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="eyeline" />
          INTELLIGENT OPERATIONS PLATFORM
        </div>
        <h1>
          Your entire business.
          <br />
          <em>In sync.</em>
        </h1>
        <p>
          IntellixBot by {company.name} is a workspace for managing projects, tasks, attendance, HR, payroll,
          approvals, field teams and client work. Connect your team’s schedules and automate
          routine operations.
        </p>
        <div className="cta-row">
          <a className="btn primary" href="#workspace">
            <Play size={15} fill="currentColor" />
            Explore interactive demo
          </a>
          <AccountLink className="btn secondary">Create account</AccountLink>
        </div>
        <div className="hero-links">
          <a className="text-link" href="#pricing">
            Compare pricing <ChevronRight size={14} />
          </a>
          <a className="text-link" href="#google-integrations">
            Google integrations &amp; data use <ChevronRight size={14} />
          </a>
          <a className="text-link" href="/privacy-policy">
            Privacy Policy <ChevronRight size={14} />
          </a>
        </div>
      </div>
      <div className="stack-panel">
        <div className="stack-heading">
          <span>
            <Hexagon size={15} />
            Platform architecture
          </span>
          <span className="mono">ATMP / OS</span>
        </div>
        <Stack active={active} />
        <div className="stack-labels">
          {layers.map(({ name, Icon }, i) => (
            <button aria-pressed={i === active} key={name} onClick={() => setActive(i)}>
              <Icon size={15} />
              {name}
            </button>
          ))}
        </div>
        <button className="stack-caption" onClick={() => jump(layers[active].module, send)}>
          <span>
            <Boxes size={15} />
            {layers[active].caption}
          </span>
          Explore layer <ChevronRight size={13} />
        </button>
      </div>
    </section>
  );
}
