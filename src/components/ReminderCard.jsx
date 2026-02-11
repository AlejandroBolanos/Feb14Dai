import { Edit3, Trash2, Check, Bell, AlertCircle } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { es } from 'date-fns/locale';

export default function ReminderCard({ reminder, onEdit, onDelete, onToggle }) {
  const now = new Date();
  const reminderDate = new Date(reminder.date);
  const daysUntil = differenceInDays(reminderDate, now);
  const isPast = daysUntil < 0;
  const isUrgent = !isPast && daysUntil <= 7;
  const isToday = daysUntil === 0;

  const handleDelete = () => {
    if (window.confirm('¿Eliminar este recordatorio?')) {
      onDelete(reminder.id);
    }
  };

  return (
    <div
      className={`rounded-2xl p-4 border-2 shadow-sm hover:shadow-md transition-all duration-200 animate-fade-in ${
        reminder.notified
          ? 'bg-gray-50 border-gray-200 opacity-60'
          : isToday
          ? 'bg-rose-50 border-rose-300'
          : isUrgent
          ? 'bg-rose-50 border-rose-200'
          : isPast
          ? 'bg-gray-50 border-gray-200'
          : 'bg-white border-pink-100'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(reminder.id, { notified: !reminder.notified })}
          className={`mt-0.5 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
            reminder.notified
              ? 'bg-pink-500 border-pink-500 text-white'
              : 'border-pink-300 hover:border-pink-500'
          }`}
        >
          {reminder.notified && <Check className="w-3.5 h-3.5" />}
        </button>

        <div className="flex-1 min-w-0">
          <h4 className={`font-display font-semibold text-sm ${
            reminder.notified ? 'text-gray-400 line-through' : 'text-pink-600'
          }`}>
            {reminder.title}
          </h4>
          {reminder.description && (
            <p className={`text-xs mt-1 ${
              reminder.notified ? 'text-gray-300' : 'text-gray-500'
            } font-body`}>
              {reminder.description}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <p className="text-xs text-pink-300 font-body">
              {format(reminderDate, "d 'de' MMMM, yyyy", { locale: es })}
            </p>
            {!reminder.notified && (
              <>
                {isToday && (
                  <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-rose-500 text-white font-body font-medium">
                    <AlertCircle className="w-3 h-3" /> ¡Hoy!
                  </span>
                )}
                {isUrgent && !isToday && (
                  <span className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-rose-100 text-rose-600 font-body">
                    <Bell className="w-3 h-3" /> En {daysUntil} día{daysUntil !== 1 ? 's' : ''}
                  </span>
                )}
                {isPast && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 font-body">
                    Pasado
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onEdit(reminder)}
            className="p-1.5 rounded-lg hover:bg-pink-50 text-pink-400 hover:text-pink-600 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 rounded-lg hover:bg-pink-50 text-pink-300 hover:text-red-500 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
