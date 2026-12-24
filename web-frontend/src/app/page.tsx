import type { Metadata } from 'next';
import { DemoProvider } from '@/components/public/home/Demo';
import { Header, AccountLink } from '@/components/public/home/Navigation';
import { Brand } from '@/components/public/home/Brand';
import { CompanyDetails } from '@/components/public/home/CompanyDetails';
import { Hero } from '@/components/public/home/Hero';
import { Workspace } from '@/components/public/home/Workspace';
import { WorkflowSection, Solutions, Platform } from '@/components/public/home/Journey';
import { Pricing } from '@/components/public/home/Pricing';
import { appLink } from '@/components/public/home/config';
import { GoogleIntegrations } from '@/components/public/home/GoogleIntegrations';

export const metadata: Metadata = {
  alternates: { canonical: 'https://intellix.bot/' },
};
const faqs = [
  [
    'What is IntellixBot?',
    'An operations platform for tasks, attendance, people operations, payroll, automation and client collaboration.',
  ],
  [
    'Can I use it as an individual?',
    'Yes. A personal workspace supports individual work. An organization workspace adds shared teams, roles and modules.',
  ],
  [
    'Can one account join multiple organizations?',
    'Yes. Switch between separate workspaces. Membership and access are evaluated within the selected workspace.',
  ],
  [
    'Can we purchase individual modules?',
    'Organization billing supports modular selections and seats. The pricing page lists the available options.',
  ],
  [
    'How does completion proof work?',
    'A task can require evidence and approval. The sample inspector shows a reviewer returning a submission for changes or accepting it.',
  ],
  [
    'How is attendance verified?',
    'The configured policy determines which location, device, QR or liveness checks apply to a shift.',
  ],
  [
    'Can field employees work offline?',
    'The mobile attendance outbox can hold eligible events until connectivity returns. The demo lets you inspect and sync a fictional queue.',
  ],
  [
    'How does voice task creation work?',
    'A transcript becomes structured task drafts. A person checks the assignment, dependencies and project before confirming.',
  ],
  [
    'What can external clients see?',
    'The client portal exposes shared project records, milestones and approvals. Internal staffing and salary records stay in the internal workspace.',
  ],
  [
    'Is mobile access available?',
    'The product includes a mobile application for on-shift work. The phone preview demonstrates how its actions can update the same workspace.',
  ],
  [
    'How does role-based access work?',
    'The application evaluates entitlements, seats, workspace modules and role permissions for the requested resource.',
  ],
  [
    'How does Google Calendar work with IntellixBot?',
    'You can use Google to sign in. Connecting Calendar is a separate choice in Integrations. IntellixBot creates a dedicated calendar for your assigned tasks and due dates. Turn on event import if you also want events from that calendar to become tasks in your workspace.',
  ],
  [
    'Can we integrate our existing tools?',
    'Integrations include calendars, messaging, webhooks and MCP tools. The inspector shows sample configurations and requests.',
  ],
];
const groups: [string, [string, string][]][] = [
  [
    'Product',
    [
      ['Workspace', '#workspace'],
      ['Tasks', appLink('/tasks-module')],
      ['Attendance', appLink('/attendance-module')],
    ],
  ],
  [
    'Solutions',
    [
      ['By industry', '#solutions'],
      ['Connected workflow', '#workflow'],
      ['Mobile workspace', '#governance'],
    ],
  ],
  [
    'Resources',
    [
      ['Help center', appLink('/help')],
      ['FAQs', '#resources'],
      ['Pricing', appLink('/pricing')],
    ],
  ],
  [
    'Company',
    [
      ['About', appLink('/about')],
      ['Contact sales', appLink('/contact')],
    ],
  ],
  [
    'Legal',
    [
      ['Privacy Policy', '/privacy'],
      ['Terms of Service', '/terms'],
    ],
  ],
];
export default function Page() {
  return (
    <DemoProvider>
      <div id="top">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">
          <Hero />
          <GoogleIntegrations />
          <Workspace />
          <WorkflowSection />
          <Solutions />
          <Platform />
          <Pricing />
          <section className="faq wrap" id="resources">
            <div className="section-copy">
              <div className="eyebrow">
                <span className="eyeline" />
                RESOURCES
              </div>
              <h2>Common questions.</h2>
              <a className="text-link" href={appLink('/help')}>
                Visit the help center
              </a>
            </div>
            <div>
              {faqs.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="closing wrap">
            <div>
              <div className="eyebrow">
                <span className="eyeline" />
                INTELLIXBOT
              </div>
              <h2>
                Bring your work, people
                <br />
                and operations together.
              </h2>
            </div>
            <div>
              <div className="buttons">
                <AccountLink className="btn primary">Create account</AccountLink>
                <a className="btn secondary" href="#workspace">
                  Explore interactive demo
                </a>
              </div>
              <div className="buttons">
                <a className="text-link" href="#pricing">
                  Compare pricing
                </a>
                <a className="text-link" href={appLink('/contact')}>
                  Contact sales
                </a>
              </div>
            </div>
          </section>
        </main>
        <footer className="footer">
          <div className="wrap footer-grid">
            <div>
              <Brand />
              <p>Tasks, attendance, and client work in one place.</p>
            </div>
            {groups.map(([name, links]) => (
              <div key={name}>
                <h3>{name}</h3>
                {links.map(([label, href]) => (
                  <a key={label} href={href}>
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="wrap footer-company">
            <CompanyDetails />
          </div>
        </footer>
      </div>
    </DemoProvider>
  );
}
