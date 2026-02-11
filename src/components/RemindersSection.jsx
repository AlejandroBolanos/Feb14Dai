import { useState, useMemo } from 'react';
import { Plus, Bell, Calendar } from 'lucide-react';
import ReminderCard from './ReminderCard';
import ReminderForm from './ReminderForm';

export default function RemindersSection({ reminders, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);
  const [filter, setFilter] = useState('upcoming'); // upcoming, all, completed

  const handleSave = (reminderData) => {
    if (editingReminder) {
      onUpdate(editingReminder.id, reminderData);
      setEditingReminder(null);
    } else {
      onAdd(reminderData);
    }
    setShowForm(false);
  };

  const handleEdit = (reminder) => {
    setEditingReminder(reminder);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingReminder(null);
  };

  const filteredReminders = useMemo(() => {
    const now = new Date();
    let filtered = [...reminders];

    if (filter === 'upcoming') {
      filtered = filtered.filter(r => !r.notified);
    } else if (filter === 'completed') {
      filtered = filtered.filter(r => r.notified);
    }

    return filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [reminders, filter]);

  // Current month reminders
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const thisMonthCount = reminders.filter(r => {
    const d = new Date(r.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear && !r.notified;
  }).length;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-pink-500" />
          <h2 className="font-display font-bold text-xl text-pink-600">Recordatorios</h2>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pink-500 text-white text-sm font-display font-medium hover:bg-pink-600 active:scale-95 transition-all shadow-md"
          >
            <Plus className="w-4 h-4" />
            Nuevo
          </button>
        )}
      </div>

      {thisMonthCount > 0 && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-100">
          <Calendar className="w-4 h-4 text-rose-500" />
          <p className="text-xs text-rose-600 font-body">
            <span className="font-semibold">{thisMonthCount}</span> recordatorio{thisMonthCount !== 1 ? 's' : ''} este mes
          </p>
        </div>
      )}

      {showForm && (
        <ReminderForm
          reminder={editingReminder}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {/* Filter tabs */}
      <div className="flex gap-2">
        {[
          { id: 'upcoming', label: 'Pendientes' },
          { id: 'all', label: 'Todos' },
          { id: 'completed', label: 'Completados' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-body transition-all ${
              filter === tab.id
                ? 'bg-pink-500 text-white shadow-sm'
                : 'bg-pink-50 text-pink-400 hover:bg-pink-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filteredReminders.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="w-12 h-12 text-pink-200 mx-auto mb-3" />
          <p className="font-display text-pink-400">
            {filter === 'completed' ? 'No hay completados' : 'No hay recordatorios'}
          </p>
          <p className="text-sm text-pink-300 font-body mt-1">
            {filter === 'upcoming' ? 'Agrega fechas importantes para recordar' : ''}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredReminders.map(reminder => (
            <ReminderCard
              key={reminder.id}
              reminder={reminder}
              onEdit={handleEdit}
              onDelete={onDelete}
              onToggle={onUpdate}
            />
          ))}
        </div>
      )}
    </div>
  );
}
