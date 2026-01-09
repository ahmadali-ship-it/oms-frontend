import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from '../ui/button';

export default function SortableHeader({
  label,
  field,
  currentSort,
  currentOrder,
  onSort,
  className = '',
}) {
  const isActive = currentSort === field;

  const handleClick = () => {
    if (isActive) {
      onSort(field, currentOrder === 'asc' ? 'desc' : 'asc');
    } else {
      onSort(field, 'asc');
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleClick}
      className={`h-auto p-0 font-semibold hover:bg-transparent ${className}`}
    >
      <span>{label}</span>
      {isActive ? (
        currentOrder === 'asc' ? (
          <ArrowUp className="w-4 h-4 ml-1" />
        ) : (
          <ArrowDown className="w-4 h-4 ml-1" />
        )
      ) : (
        <ArrowUpDown className="w-4 h-4 ml-1 opacity-50" />
      )}
    </Button>
  );
}
