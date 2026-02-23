import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  targetTime: string; // HH:MM format
  className?: string;
}

export function CountdownTimer({ targetTime, className = '' }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const [hours, minutes] = targetTime.split(':').map(Number);
      
      const target = new Date();
      target.setHours(hours, minutes, 0, 0);
      
      // If target time is earlier than now, assume it's tomorrow
      if (target < now) {
        target.setDate(target.getDate() + 1);
      }
      
      const diff = target.getTime() - now.getTime();
      
      if (diff <= 0) {
        setTimeLeft('Ended');
        return;
      }
      
      const hoursLeft = Math.floor(diff / (1000 * 60 * 60));
      const minutesLeft = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      
      if (hoursLeft > 0) {
        setTimeLeft(`${hoursLeft}h ${minutesLeft}m`);
      } else {
        setTimeLeft(`${minutesLeft}m`);
      }
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [targetTime]);

  return (
    <div className={`flex items-center gap-1 text-sm ${className}`}>
      <Clock className="w-4 h-4" />
      <span>{timeLeft}</span>
    </div>
  );
}
