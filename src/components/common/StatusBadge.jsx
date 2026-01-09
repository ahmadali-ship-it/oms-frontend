import { cn } from '../../lib/utils';

export default function StatusBadge({ status, className = '' }) {
  const isActive = status === 'active';

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        isActive
          ? 'bg-success/10 text-success'
          : 'bg-muted text-muted-foreground',
        className
      )}
    >
      <span
        className={cn(
          'w-1.5 h-1.5 rounded-full mr-1.5',
          isActive ? 'bg-success' : 'bg-muted-foreground'
        )}
      />
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
}
