import { ClockIcon } from 'lucide-react';
import { TimerProps } from '../types/Timer';

export function Timer({timeRemaining, totalTime}: TimerProps)
{
  const progress = timeRemaining / totalTime * 100;
  let colorClass = 'bg-green-500';
  if (progress < 60) colorClass = 'bg-yellow-500';
  if (progress < 30) colorClass = 'bg-red-500';
  return <div className="mb-6">
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center text-gray-500">
          <ClockIcon size={16} className="mr-1" />
          <span className="text-sm font-medium">Tempo restante</span>
        </div>
        <span className="text-sm font-bold">{timeRemaining}s</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${colorClass} h-2 rounded-full transition-all duration-1000`} style={{
        width: `${progress}%`
      }}></div>
      </div>
    </div>;
}