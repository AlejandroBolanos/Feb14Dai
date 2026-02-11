import { useMemo } from 'react';
import { ArrowRight, StickyNote, Bell } from 'lucide-react';
import DaysCounter from './DaysCounter';
import LoveQuote from './LoveQuote';
import QuickStats from './QuickStats';
import { getSpecialMessage } from '../utils/easterEggs';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export default function HomePage({ data, onNavigate }) {
  const { notes, moments, reminders, settings } = data;

  const specialMessage = useMemo(
    () => getSpecialMessage(settings.relationshipStartDate),
    []
  );

  const recentNotes = notes.slice(0, 3);
  const upcomingReminders = useMemo(() => {
    const now = new Date();
    return reminders
      .filter(r => !r.notified && new Date(r.date) >= now)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(0, 2);
  }, [reminders]);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Greeting */}
      <div className="text-center py-2">
        <h2 className="font-display text-2xl font-bold text-pink-600">
          ¡Hola Mi Amor!
        </h2>
        <p className="text-pink-400 text-sm font-body mt-1">
          Bienvenida a nuestro rincón especial
        </p>
      </div>

      {/* Special message (easter egg) */}
      {specialMessage && (
        <div className="glass rounded-2xl p-4 border-2 border-gold text-center animate-slide-up">
          <p className="font-display text-pink-600 font-semibold text-sm">
            {specialMessage}
          </p>
        </div>
      )}

      {/* Love Quote */}
      <LoveQuote />

      {/* Days Counter */}
      <DaysCounter startDate={settings.relationshipStartDate} />

      {/* Quick Stats */}
      <QuickStats
        notes={notes}
        moments={moments}
        reminders={reminders}
        onNavigate={onNavigate}
      />

      {/* Recent Notes */}
      {recentNotes.length > 0 && (
        <div className="glass rounded-2xl p-4 shadow-sm border border-pink-50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <StickyNote className="w-4 h-4 text-pink-500" />
              <h3 className="font-display font-semibold text-pink-600 text-sm">Últimas Notas</h3>
            </div>
            <button
              onClick={() => onNavigate('notes')}
              className="flex items-center gap-1 text-xs text-pink-400 hover:text-pink-600 transition-colors"
            >
              Ver todas <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {recentNotes.map(note => (
              <div key={note.id} className="p-3 rounded-xl bg-pink-50 border border-pink-100">
                <p className="font-display font-medium text-sm text-pink-600">{note.title}</p>
                <p className="text-xs text-pink-400 mt-1 line-clamp-2">{note.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Reminders */}
      {upcomingReminders.length > 0 && (
        <div className="glass rounded-2xl p-4 shadow-sm border border-pink-50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-rose-500" />
              <h3 className="font-display font-semibold text-rose-600 text-sm">Próximos Recordatorios</h3>
            </div>
            <button
              onClick={() => onNavigate('reminders')}
              className="flex items-center gap-1 text-xs text-pink-400 hover:text-pink-600 transition-colors"
            >
              Ver todos <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {upcomingReminders.map(rem => (
              <div key={rem.id} className="p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-center gap-3">
                <div className="flex-1">
                  <p className="font-display font-medium text-sm text-rose-600">{rem.title}</p>
                  <p className="text-xs text-rose-400 mt-0.5">
                    {format(new Date(rem.date), "d 'de' MMMM, yyyy", { locale: es })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
