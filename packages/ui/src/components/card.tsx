import * as React from 'react';
import { Button } from '@tdmg/shadcn';
import { cn } from '@tdmg/util';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  action?: { label: string; onClick: () => void };
}

export const Card = ({ title, action, className, children, ...props }: CardProps) => (
  <div
    className={cn('rounded-lg border border-slate-200 bg-white p-4 shadow-sm', className)}
    {...props}
  >
    <div className="mb-3 flex items-center justify-between">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      {action ? (
        <Button size="sm" variant="outline" onClick={action.onClick}>
          {action.label}
        </Button>
      ) : null}
    </div>
    {children}
  </div>
);
