import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const categories = [
  { id: 'first_date', label: 'Primera cita' },
  { id: 'anniversary', label: 'Aniversario' },
  { id: 'special', label: 'Momento especial' },
  { id: 'trip', label: 'Viaje' },
  { id: 'milestone', label: 'Logro juntos' },
  { id: 'surprise', label: 'Sorpresa' },
];

export default function MomentForm({ moment, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('special');

  useEffect(() => {
    if (moment) {
      setTitle(moment.title || '');
      setDescription(moment.description || '');
      setDate(moment.date ? moment.date.split('T')[0] : '');
      setCategory(moment.category || 'special');
    }
  }, [moment]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !date) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      date: new Date(date + 'T12:00:00').toISOString(),
      category
    });
    setTitle('');
    setDescription('');
    setDate('');
    setCategory('special');
  };

  return (
    <div className="glass rounded-2xl p-5 shadow-md border border-pink-100 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-pink-600">
          {moment ? 'Editar Momento' : 'Nuevo Momento'}
        </h3>
        <button onClick={onCancel} className="p-1.5 rounded-full hover:bg-pink-100 text-pink-400">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="¿Qué momento quieres recordar?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-display text-pink-600 placeholder-pink-300 focus:border-pink-400 transition-colors"
          required
        />

        <textarea
          placeholder="Describe este momento especial..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-body text-gray-700 placeholder-pink-300 focus:border-pink-400 transition-colors resize-none"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-body text-gray-700 focus:border-pink-400 transition-colors"
          required
        />

        <div>
          <p className="text-xs text-pink-400 mb-2 font-body">Categoría:</p>
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-body transition-all ${
                  category === cat.id
                    ? 'bg-pink-500 text-white shadow-sm'
                    : 'bg-pink-50 text-pink-400 border border-pink-100 hover:border-pink-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-pink-500 text-white font-display font-semibold flex items-center justify-center gap-2 hover:bg-pink-600 active:scale-[0.98] transition-all shadow-md"
        >
          <Save className="w-4 h-4" />
          {moment ? 'Guardar Cambios' : 'Guardar Momento'}
        </button>
      </form>
    </div>
  );
}
