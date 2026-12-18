import Image from 'next/image';
import { site } from './config';

export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <span className={['brand-mark', className].filter(Boolean).join(' ')} aria-hidden="true">
      <Image src={site.logo} alt="" width={512} height={512} unoptimized loading="eager" />
    </span>
  );
}

export function Brand({ href = '#top' }: { href?: string }) {
  return (
    <a href={href} className="brand" aria-label="IntellixBot home">
      <BrandMark />
      Intellix<span className="brand-end">Bot</span>
    </a>
  );
}
