import { Badge } from "./ui/badge";
import { cn } from "./ui/utils";

interface StatusBadgeProps {
  status: 'available' | 'limited' | 'sold-out';
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants = {
    available: 'bg-[#2D8659] text-white hover:bg-[#2D8659]/90',
    limited: 'bg-[#FF9800] text-white hover:bg-[#FF9800]/90',
    'sold-out': 'bg-gray-400 text-white hover:bg-gray-400/90'
  };

  const labels = {
    available: 'Available',
    limited: 'Limited',
    'sold-out': 'Sold Out'
  };

  return (
    <Badge className={cn(variants[status], className)}>
      {labels[status]}
    </Badge>
  );
}