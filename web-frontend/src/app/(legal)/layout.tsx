import type { ReactNode } from 'react';
import './legal.css';

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="legal-page">
      <header><a href="/">← IntellixBot home</a></header>
      <main>{children}</main>
      <nav aria-label="Legal information">
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
      </nav>
    </div>
  );
}
