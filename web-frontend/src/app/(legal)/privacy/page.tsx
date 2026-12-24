import { appLink, company } from '@/components/public/home/config';

export const metadata = {
  title: 'Privacy Policy | IntellixBot',
  description: 'How IntellixBot handles workspace, Google sign-in and Google Calendar data, and how to disconnect or request deletion.',
};

export default function PrivacyPage() {
  return (
    <article>
      <h1>Privacy Policy</h1>
      <p>Updated <time dateTime="2026-12-24">24 December 2026</time></p>
      <p>IntellixBot is a product operated by {company.name} (LLPIN {company.llpin}). This policy explains how IntellixBot handles personal information on our public website and in our operations workspace. If you use a workspace provided by your employer or client, that organization also decides which records to collect, who can see them and how long it needs them.</p>

      <h2>The website and your workspace</h2>
      <p>The public homepage uses sample records. Your browser can remember your theme preference. In the signed-in app, we process account and contact details, session and security records, support requests and the records you or your organization enter. Depending on the modules enabled, these can include tasks, files, approvals, attendance, shift location or verification evidence, and HR or payroll records. We use them to provide the features you use, control access, troubleshoot problems and protect accounts.</p>

      <h2>Sign in with Google</h2>
      <p>If you choose Google sign-in, we use your Google account identifier, email address and verification status to identify you and link your sign-in method. We use your name and profile picture, when provided, to populate your profile. Signing in alone grants no Calendar access.</p>

      <h2>Connect Google Calendar</h2>
      <p>When you choose Connect in the Calendar integration, we request your account identity and email to label the connection, and permission to create a secondary Google calendar and manage its events. IntellixBot uses its own calendar. Your primary calendar and unrelated calendars are outside this integration.</p>
      <p>We send Google the task title, schedule, time zone and reminders. An event can also include the task description, priority, status, workspace or project name, identifiers and a link back to the task. Changes to eligible tasks can update or remove events. Anyone you give access to that calendar may see these details under your Google sharing settings.</p>
      <p>If you enable import, we read event identifiers, titles, descriptions and times from that calendar to create tasks or update linked tasks. Imported tasks are visible according to workspace permissions. We keep calendar and event identifiers, sync state and encrypted authorization credentials so synchronization can continue while you are signed out.</p>

      <h2>Who receives information</h2>
      <p>Workspace records are shared with people authorized to view them. We use service providers to host and operate the service and may disclose information when legally required. Google receives information needed for the connection you enable. We limit the use and transfer of information received from Google APIs to purposes allowed by the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including its Limited Use requirements.</p>
      <p>We do not sell Google user data, use it for advertising or use it to train generalized AI models. Human access to Google user data is limited to cases allowed by that policy, such as support with your specific permission, investigating a security incident or complying with applicable law.</p>

      <h2>Disconnect, retain or delete</h2>
      <p>In Integrations, disconnect Google Calendar to stop sync and clear the stored connection credentials. You can select the option to remove the dedicated calendar on disconnect. If it remains, you can remove it in Google Calendar. You can also revoke access in <a href="https://myaccount.google.com/connections">Google Account connections</a>. Revocation stops future access. Previously imported tasks and your IntellixBot account remain until separately deleted.</p>
      <p>Account identity information is kept while needed to maintain the account. Workspace records, connection history and security logs may be retained for workspace operations, security or legal obligations. Deleting a live record and expiring a backup are separate processes. For organization-owned records, contact your workspace administrator as well.</p>
      <p>To request access, correction or deletion, identify your account email, the workspace if relevant, and what you want removed. We may need to verify your identity and authority over a workspace. Use <a href={appLink('/support')}>in-app Support</a> or visit the <a href={appLink('/contact')}>public contact page</a> if you cannot sign in.</p>
    </article>
  );
}
