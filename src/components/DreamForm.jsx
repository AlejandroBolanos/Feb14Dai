import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const categoryOptions = [
  { id: 'viaje',       emoji: '✈️',  label: 'Viaje'       },
  { id: 'hogar',       emoji: '🏠',  label: 'Hogar'       },
  { id: 'nosotros',    emoji: '💑',  label: 'Nosotros'    },
  { id: 'meta',        emoji: '🌟',  label: 'Meta'        },
  { id: 'experiencia', emoji: '🎉',  label: 'Experiencia' },
];

const statusOptions = [
  { id: 'soñando',   label: 'Soñando...' },
  { id: 'en-camino', label: 'En camino'  },
  { id: 'logrado',   label: '¡Logrado!'  },
];

export default function DreamForm({ dream, onSave, onCancel }) {
  const [title,       setTitle]    = useState('');
  const [description, setDesc]     = useState('');
  const [category,    setCategory] = useState('nosotros');
  const [status,      setStatus]   = useState('soñando');

  useEffect(() => {
    if (dream) {
      setTitle(dream.title       || '');
      setDesc(dream.description  || '');
      setCategory(dream.category || 'nosotros');
      setStatus(dream.status     || 'soñando');
    }
  }, [dream]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title: title.trim(), description: description.trim(), category, status });
    setTitle(''); setDesc(''); setCategory('nosotros'); setStatus('soñando');
  };

  return (
    <div className="glass rounded-2xl p-5 shadow-md border border-pink-100 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-pink-600">
          {dream ? 'Editar Sueño' : 'Nuevo Sueño Juntos'}
        </h3>
        <button onClick={onCancel} className="p-1.5 rounded-full hover:bg-pink-100 text-pink-400">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="¿Cuál es su sueño?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-display text-pink-600 placeholder-pink-300 focus:border-pink-400 transition-colors"
          required
        />

        <textarea
          placeholder="Descríbelo con detalle... (opcional)"
          value={description}
          onChange={(e) => setDesc(e.target.value)}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-body text-gray-700 placeholder-pink-300 focus:border-pink-400 transition-colors resize-none"
        />

        {/* Category */}
        <div>
          <p className="text-xs text-pink-400 mb-2 font-body">Categoría:</p>
          <div className="flex flex-wrap gap-2">
            {categoryOptions.map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCategory(opt.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-body transition-all ${
                  category === opt.id
                    ? 'border-pink-400 bg-pink-50 text-pink-600 shadow-sm'
                    : 'border-gray-100 bg-white text-gray-500 hover:border-pink-200'
                }`}
              >
                <span>{opt.emoji}</span>
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Status (solo al editar) */}
        {dream && (
          <div>
            <p className="text-xs text-pink-400 mb-2 font-body">Estado:</p>
            <div className="flex gap-2">
              {statusOptions.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatus(opt.id)}
                  className={`flex-1 px-3 py-1.5 rounded-xl border-2 text-xs font-display font-medium transition-all ${
                    status === opt.id
                      ? 'border-pink-400 bg-pink-50 text-pink-600 shadow-sm'
                      : 'border-gray-100 bg-white text-gray-500 hover:border-pink-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-pink-500 text-white font-display font-semibold flex items-center justify-center gap-2 hover:bg-pink-600 active:scale-[0.98] transition-all shadow-md"
        >
          <Save className="w-4 h-4" />
          {dream ? 'Guardar Cambios' : 'Agregar Sueño'}
        </button>
      </form>
    </div>
  );
}
