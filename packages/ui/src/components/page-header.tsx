import { fonts } from '@tdmg/fonts';
import { cn } from '@tdmg/util';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const PageHeader = ({ title, subtitle, className }: PageHeaderProps) => (
  <header className={cn('mb-6', className)} style={{ fontFamily: fonts.sans }}>
    <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
    {subtitle ? <p className="mt-1 text-sm text-slate-600">{subtitle}</p> : null}
  </header>
);
