import React from 'react';
import { Badge } from '../ui/Badge';

interface DocumentStatusBadgeProps {
  status: 'draft' | 'in-review' | 'signed';
}

export const DocumentStatusBadge: React.FC<DocumentStatusBadgeProps> = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'draft':
        return {
          variant: 'secondary',
          text: 'Draft',
          className: 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
        };
      case 'in-review':
        return {
          variant: 'warning',
          text: 'In Review',
          className: 'bg-amber-500/30 text-amber-400 border border-amber-500/40'
        };
      case 'signed':
        return {
          variant: 'success',
          text: 'Signed',
          className: 'bg-green-500/20 text-green-400 border border-green-500/30'
        };
      default:
        return {
          variant: 'secondary',
          text: 'Draft',
          className: 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <Badge
      variant={config.variant as any}
      className={config.className}
    >
      {config.text}
    </Badge>
  );
};