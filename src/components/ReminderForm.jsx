import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

export default function ReminderForm({ reminder, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (reminder) {
      setTitle(reminder.title || '');
      setDescription(reminder.description || '');
      setDate(reminder.date ? reminder.date.split('T')[0] : '');
    }
  }, [reminder]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      date: new Date(date + 'T12:00:00').toISOString(),
    });
    setTitle('');
    setDescription('');
    setDate('');
  };

  return (
    <div className="glass rounded-2xl p-5 shadow-md border border-pink-100 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-pink-600">
          {reminder ? 'Editar Recordatorio' : 'Nuevo Recordatorio'}
        </h3>
        <button onClick={onCancel} className="p-1.5 rounded-full hover:bg-pink-100 text-pink-400">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="¿Qué quieres recordar?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-display text-pink-600 placeholder-pink-300 focus:border-pink-400 transition-colors"
          required
        />

        <textarea
          placeholder="Detalles del recordatorio..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-body text-gray-700 placeholder-pink-300 focus:border-pink-400 transition-colors resize-none"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-body text-gray-700 focus:border-pink-400 transition-colors"
          required
        />

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-pink-500 text-white font-display font-semibold flex items-center justify-center gap-2 hover:bg-pink-600 active:scale-[0.98] transition-all shadow-md"
        >
          <Save className="w-4 h-4" />
          {reminder ? 'Guardar Cambios' : 'Guardar Recordatorio'}
        </button>
      </form>
    </div>
  );
}
