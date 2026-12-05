import type { ReactNode } from 'react';

export default function ScriptText({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`font-script ${className}`}>{children}</span>;
}
