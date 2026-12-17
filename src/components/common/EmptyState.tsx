import React from 'react';
import { LucideIcon, Inbox } from 'lucide-react';
import { Button } from '../ui/Button';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon: Icon = Inbox,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center rounded-2xl border border-dashed border-border bg-card/50 my-4">
      <div className="p-3.5 rounded-2xl bg-primary/10 text-primary mb-3.5">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="font-heading text-base sm:text-lg font-bold text-foreground">
        {title}
      </h3>
      <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mt-1 mb-4">
        {description}
      </p>
      {action && (
        <Button onClick={action.onClick} size="sm">
          {action.label}
        </Button>
      )}
    </div>
  );
};
