import { useState } from 'react';
import { Sparkles, Plus, Star, Rocket, CheckCircle2 } from 'lucide-react';
import DreamCard from './DreamCard';
import DreamForm from './DreamForm';
import { createConfetti } from '../utils/easterEggs';

const filters = [
  { id: 'todos',     label: 'Todos'       },
  { id: 'soñando',   label: 'Soñando...'  },
  { id: 'en-camino', label: 'En camino'   },
  { id: 'logrado',   label: '¡Logrados!'  },
];

export default function DreamBoard({ dreams, onAdd, onUpdate, onDelete }) {
  const [showForm,     setShowForm]     = useState(false);
  const [editingDream, setEditingDream] = useState(null);
  const [activeFilter, setActiveFilter] = useState('todos');

  const filtered = activeFilter === 'todos'
    ? dreams
    : dreams.filter(d => d.status === activeFilter);

  const counts = {
    soñando:   dreams.filter(d => d.status === 'soñando').length,
    'en-camino': dreams.filter(d => d.status === 'en-camino').length,
    logrado:   dreams.filter(d => d.status === 'logrado').length,
  };

  const handleSave = (dreamData) => {
    if (editingDream) {
      onUpdate(editingDream.id, dreamData);
      setEditingDream(null);
    } else {
      onAdd(dreamData);
      createConfetti();
    }
    setShowForm(false);
  };

  const handleEdit = (dream) => {
    setEditingDream(dream);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingDream(null);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-gold animate-sparkle" />
          <h2 className="font-display font-bold text-xl text-pink-600">Tablero de Sueños</h2>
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

      {/* Mini stats */}
      {dreams.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          <div className="glass rounded-2xl p-3 text-center border border-pink-100">
            <p className="font-display font-bold text-lg text-pink-600">{counts['soñando']}</p>
            <p className="text-[10px] text-pink-400 font-body">Soñando</p>
          </div>
          <div className="glass rounded-2xl p-3 text-center border border-amber-100">
            <p className="font-display font-bold text-lg text-amber-600">{counts['en-camino']}</p>
            <p className="text-[10px] text-amber-400 font-body">En camino</p>
          </div>
          <div className="glass rounded-2xl p-3 text-center border border-emerald-100">
            <p className="font-display font-bold text-lg text-emerald-600">{counts['logrado']}</p>
            <p className="text-[10px] text-emerald-400 font-body">Logrados</p>
          </div>
        </div>
      )}

      {/* Form */}
      {showForm && (
        <DreamForm
          dream={editingDream}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {/* Filters */}
      {dreams.length > 3 && (
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-display font-medium transition-all ${
                activeFilter === f.id
                  ? 'bg-pink-500 text-white shadow-sm'
                  : 'bg-white border border-pink-100 text-pink-400 hover:border-pink-300'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-14">
          <Sparkles className="w-12 h-12 text-pink-200 mx-auto mb-3" />
          <p className="font-display text-pink-400">
            {dreams.length === 0 ? '¡Escribamos nuestro primer sueño juntos!' : 'Sin sueños en esta categoría'}
          </p>
          <p className="text-sm text-pink-300 font-body mt-1">
            {dreams.length === 0 ? 'Todo empieza con un sueño compartido' : 'Prueba con otro filtro'}
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map(dream => (
            <DreamCard
              key={dream.id}
              dream={dream}
              onEdit={handleEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
