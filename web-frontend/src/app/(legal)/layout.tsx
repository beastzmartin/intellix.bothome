import type { ReactNode } from 'react';
import { Brand } from '@/components/public/home/Brand';
import { CompanyDetails } from '@/components/public/home/CompanyDetails';
import './legal.css';

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <div className="legal-page">
      <header><Brand href="/" /></header>
      <main>{children}</main>
      <nav aria-label="Legal information">
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
      </nav>
      <footer className="legal-company"><CompanyDetails /></footer>
    </div>
  );
}
