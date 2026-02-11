import { StickyNote, Clock, Bell } from 'lucide-react';

export default function QuickStats({ notes, moments, reminders, onNavigate }) {
  const stats = [
    { id: 'notes', label: 'Notas', count: notes.length, icon: StickyNote, color: 'bg-pink-100 text-pink-600' },
    { id: 'moments', label: 'Momentos', count: moments.length, icon: Clock, color: 'bg-rose-100 text-rose-600' },
    { id: 'reminders', label: 'Recordatorios', count: reminders.length, icon: Bell, color: 'bg-red-50 text-red-500' },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map(({ id, label, count, icon: Icon, color }) => (
        <button
          key={id}
          onClick={() => onNavigate(id)}
          className="glass rounded-2xl p-4 text-center shadow-sm border border-pink-50 hover:shadow-md hover:border-pink-200 transition-all duration-200 active:scale-95"
        >
          <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${color} mb-2`}>
            <Icon className="w-5 h-5" />
          </div>
          <p className="font-display font-bold text-xl text-gray-700">{count}</p>
          <p className="text-xs text-pink-400 font-body">{label}</p>
        </button>
      ))}
    </div>
  );
}
