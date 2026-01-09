import { cn } from '../../lib/utils';

export default function TableSkeleton({ rows = 5, columns = 6 }) {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-border">
      {/* Header skeleton */}
      <div className="bg-table-header border-b border-border">
        <div className="flex items-center gap-4 px-4 py-3">
          {Array.from({ length: columns }).map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-4 bg-muted-foreground/20 rounded animate-pulse',
                i === 0 ? 'w-10' : i === columns - 1 ? 'w-20 ml-auto' : 'flex-1 max-w-32'
              )}
            />
          ))}
        </div>
      </div>

      {/* Row skeletons */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="flex items-center gap-4 px-4 py-4 border-b border-border last:border-0"
        >
          {/* Avatar skeleton */}
          <div className="w-10 h-10 rounded-full bg-muted-foreground/20 animate-pulse flex-shrink-0" />
          
          {/* Content skeletons */}
          {Array.from({ length: columns - 2 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-4 bg-muted-foreground/20 rounded animate-pulse',
                'flex-1 max-w-32',
                i === 0 && 'max-w-48'
              )}
            />
          ))}
          
          {/* Action buttons skeleton */}
          <div className="flex gap-2 ml-auto">
            <div className="w-8 h-8 bg-muted-foreground/20 rounded animate-pulse" />
            <div className="w-8 h-8 bg-muted-foreground/20 rounded animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}
