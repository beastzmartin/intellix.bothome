import { appLink, company } from '@/components/public/home/config';

export const metadata = {
  title: 'Terms of Service | IntellixBot',
  description: 'Terms for using the IntellixBot website, workspace and optional integrations.',
};

export default function TermsPage() {
  return (
    <article>
      <h1>Terms of Service</h1>
      <p>Updated <time dateTime="2026-12-24">24 December 2026</time></p>
      <p>These terms govern your use of the IntellixBot website and workspace provided by {company.name} (LLPIN {company.llpin}). If you use the service on behalf of an organization, you must have its permission. A separate written agreement with your organization governs where its terms differ.</p>

      <h2>Your account and workspace</h2>
      <p>Provide accurate account details, protect your sign-in methods and report suspected unauthorized access. Workspace administrators manage membership, roles, enabled features and access to organization records. Use only the workspaces and records you are authorized to access.</p>

      <h2>Your content and responsibilities</h2>
      <p>You or your organization retain your rights to content you submit. You authorize IntellixBot to store, process and display that content as needed to operate the features you select. Obtain the permissions and give the notices required before submitting other people’s information or enabling workforce monitoring, payroll or integrations.</p>
      <p>Do not impersonate others, distribute malicious content, bypass access controls or interfere with other users. Review task suggestions, attendance decisions and payroll outputs before acting on them. The public demo uses fictional records.</p>

      <h2>Google and other optional integrations</h2>
      <p>Choosing Google sign-in lets you use your Google identity for your account. Connecting Calendar separately authorizes task synchronization with a calendar created by IntellixBot. Review the account, workspace and calendar sharing settings before enabling sync or event import. Google’s terms apply to your use of Google services. Our <a href="/privacy">Privacy Policy</a> explains data use, disconnection and deletion.</p>

      <h2>Subscriptions and leaving the service</h2>
      <p>If you purchase a paid plan, the price, billing cycle and any cancellation conditions shown at purchase or in your organization’s agreement apply. Removing a calendar connection or leaving a workspace is separate from cancelling a paid subscription. Contact the workspace administrator or Support for billing, export or account closure requests.</p>

      <h2>Service access and changes</h2>
      <p>We may restrict access when needed to protect users, investigate misuse or meet a legal obligation. Availability of a connected service also depends on its provider. We will publish revised terms here with an updated date. These terms preserve rights and remedies you have under applicable law.</p>
      <p>For questions about these terms, visit <a href={appLink('/contact')}>Contact IntellixBot</a> or open an <a href={appLink('/support')}>in-app support request</a>.</p>
    </article>
  );
}
