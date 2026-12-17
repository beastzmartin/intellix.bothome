import { CalendarDays, ShieldCheck } from 'lucide-react';
import { appLink } from './config';

export function GoogleIntegrations() {
  return (
    <section className="google-integrations wrap" id="google-integrations" aria-labelledby="google-integrations-title">
      <div className="section-copy">
        <h2 id="google-integrations-title">Connect your Google account.</h2>
        <p>
          IntellixBot helps individuals and teams organize their work and meet deadlines.
          Google sign-in and Calendar synchronization are optional features you can authorize separately in the signed-in app. The public demo uses sample records and requires no Google permissions.
        </p>
      </div>
      <div className="google-integration-grid">
        <article>
          <ShieldCheck size={24} aria-hidden="true" />
          <h3>Sign in with Google</h3>
          <p>Use your Google account to create or access your IntellixBot account.</p>
          <dl>
            <dt>Data we request</dt>
            <dd>Your Google account identifier, verified email, name and profile picture, when available.</dd>
            <dt>How we use it</dt>
            <dd>To authenticate you, link your sign-in method and populate your IntellixBot profile.</dd>
          </dl>
        </article>
        <article>
          <CalendarDays size={24} aria-hidden="true" />
          <h3>Google Calendar</h3>
          <p>See assigned tasks and deadlines in a dedicated IntellixBot calendar in your Google account.</p>
          <dl>
            <dt>Data we request</dt>
            <dd>Account identity and email, plus permission to create a secondary calendar and manage events on calendars created by IntellixBot.</dd>
            <dt>How we use it</dt>
            <dd>Synchronize task titles, due dates, descriptions and reminders. If you enable event import, event titles, descriptions and times can become tasks or update linked tasks.</dd>
          </dl>
        </article>
      </div>
      <div className="google-integration-controls">
        <div>
          <h3>Your choices and privacy</h3>
          <p>
            Manage Calendar sync in Integrations or revoke access in your Google Account.
            Disconnection clears stored Calendar credentials and stops synchronization.
            You can request deletion of previously imported data through Support.
            We use Google data to deliver the connected features. We do not sell it, use it for advertising or train generalized AI models with it. Read our Privacy Policy for details about storage and sharing.
          </p>
        </div>
        <div className="buttons">
          <a className="btn secondary" href="/privacy">Privacy Policy</a>
          <a className="text-link" href="/terms">Terms of Service</a>
          <a className="text-link" href={appLink('/contact')}>Contact support</a>
        </div>
      </div>
    </section>
  );
}
