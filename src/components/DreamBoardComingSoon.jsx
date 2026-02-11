import { useState, useEffect } from 'react';
import { Sparkles, Lock, Heart } from 'lucide-react';
import { differenceInDays, differenceInHours, differenceInMinutes } from 'date-fns';

const UNLOCK_DATE = new Date('2026-03-09T00:00:00');

export default function DreamBoardComingSoon() {
  const [now, setNow] = useState(new Date());
  const isUnlocked = now >= UNLOCK_DATE;

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  if (isUnlocked) {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-gold" />
          <h2 className="font-display font-bold text-xl text-pink-600">Tablero de Sueños</h2>
        </div>

        <div className="glass rounded-3xl p-8 text-center shadow-lg border-2 border-pink-200">
          <Sparkles className="w-16 h-16 text-gold mx-auto mb-4 animate-sparkle" />
          <h3 className="font-display font-bold text-2xl text-pink-600 mb-3">
            ¡2 Años de Amor!
          </h3>
          <p className="font-body text-pink-500 leading-relaxed max-w-md mx-auto">
            Feliz aniversario, mi amor. Dos años de risas, aventuras y amor infinito.
            Este es nuestro espacio para soñar juntos lo que viene.
          </p>
          <div className="mt-6 p-4 rounded-2xl bg-pink-50 border border-pink-100">
            <p className="font-body text-sm text-pink-400 italic">
              "El mejor sueño es el que vivimos juntos cada día"
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="p-4 rounded-2xl bg-white border-2 border-pink-100 text-center">
              <p className="font-display font-semibold text-pink-600 text-sm">Próximo viaje</p>
              <p className="text-xs text-pink-300 mt-1">Por planear juntos...</p>
            </div>
            <div className="p-4 rounded-2xl bg-white border-2 border-pink-100 text-center">
              <p className="font-display font-semibold text-pink-600 text-sm">Metas juntos</p>
              <p className="text-xs text-pink-300 mt-1">Lo que queremos lograr...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const daysLeft = differenceInDays(UNLOCK_DATE, now);
  const totalHoursLeft = differenceInHours(UNLOCK_DATE, now);
  const hoursLeft = totalHoursLeft % 24;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-pink-400" />
        <h2 className="font-display font-bold text-xl text-pink-600">Tablero de Sueños</h2>
      </div>

      <div className="glass rounded-3xl p-8 text-center shadow-lg border-2 border-pink-200 relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pink-100 border-2 border-pink-200 mb-4">
            <Lock className="w-10 h-10 text-pink-400" />
          </div>

          <h3 className="font-display font-bold text-xl text-pink-600 mb-2">
            Próximamente...
          </h3>
          <p className="font-body text-pink-400 text-sm mb-6 max-w-xs mx-auto">
            Este espacio se desbloqueará en nuestro segundo aniversario
          </p>

          {/* Countdown */}
          <div className="flex justify-center gap-4 mb-6">
            <div className="p-3 rounded-2xl bg-pink-50 border border-pink-100 min-w-[70px]">
              <p className="font-display font-bold text-3xl text-pink-600">{daysLeft}</p>
              <p className="text-xs text-pink-400 font-body">días</p>
            </div>
            <div className="p-3 rounded-2xl bg-pink-50 border border-pink-100 min-w-[70px]">
              <p className="font-display font-bold text-3xl text-pink-600">{hoursLeft}</p>
              <p className="text-xs text-pink-400 font-body">horas</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-pink-300">
            <Heart className="w-4 h-4" fill="currentColor" />
            <p className="text-xs font-body">9 de marzo de 2026</p>
            <Heart className="w-4 h-4" fill="currentColor" />
          </div>
        </div>
      </div>
    </div>
  );
}
