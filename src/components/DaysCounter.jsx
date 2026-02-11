import { useState, useEffect } from 'react';
import { Heart, Calendar } from 'lucide-react';
import { differenceInDays, differenceInMonths, differenceInYears } from 'date-fns';

export default function DaysCounter({ startDate = '2024-03-09', compact = false }) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const start = new Date(startDate + 'T00:00:00');
  const days = differenceInDays(now, start);
  const months = differenceInMonths(now, start);
  const years = differenceInYears(now, start);
  const remainingMonths = months - years * 12;

  if (compact) {
    return (
      <div className="flex items-center gap-2 text-pink-500">
        <Heart className="w-4 h-4" fill="currentColor" />
        <span className="font-display font-bold text-lg">{days}</span>
        <span className="text-sm text-pink-400">días juntos</span>
      </div>
    );
  }

  return (
    <div className="glass rounded-3xl p-6 shadow-lg border-2 border-pink-100 text-center animate-fade-in">
      <div className="flex items-center justify-center gap-2 mb-3">
        <Calendar className="w-5 h-5 text-pink-400" />
        <h3 className="font-display font-semibold text-pink-500 text-sm uppercase tracking-wider">
          Nuestro Tiempo Juntos
        </h3>
      </div>

      <div className="flex items-center justify-center gap-1 mb-2">
        <Heart className="w-6 h-6 text-pink-500 animate-heartbeat" fill="currentColor" />
        <span className="font-display font-bold text-5xl text-pink-600">{days}</span>
      </div>
      <p className="font-display text-pink-400 text-lg mb-4">días de amor</p>

      <div className="flex justify-center gap-6 text-sm">
        {years > 0 && (
          <div className="text-center">
            <span className="font-display font-bold text-2xl text-rose-500">{years}</span>
            <p className="text-pink-400 text-xs">año{years > 1 ? 's' : ''}</p>
          </div>
        )}
        <div className="text-center">
          <span className="font-display font-bold text-2xl text-rose-500">{remainingMonths}</span>
          <p className="text-pink-400 text-xs">meses</p>
        </div>
        <div className="text-center">
          <span className="font-display font-bold text-2xl text-rose-500">{days}</span>
          <p className="text-pink-400 text-xs">días</p>
        </div>
      </div>

      <p className="mt-4 text-xs text-pink-300 font-body">
        Desde el 9 de marzo de 2024
      </p>
    </div>
  );
}
