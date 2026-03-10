import { Edit3, Trash2, CheckCircle2, Rocket, Star } from 'lucide-react';

const categories = {
  viaje:       { label: 'Viaje',       emoji: '✈️',  bg: 'bg-violet-50',  border: 'border-violet-200', text: 'text-violet-600', dot: 'bg-violet-400' },
  hogar:       { label: 'Hogar',       emoji: '🏠',  bg: 'bg-amber-50',   border: 'border-amber-200',  text: 'text-amber-600',  dot: 'bg-amber-400'  },
  nosotros:    { label: 'Nosotros',    emoji: '💑',  bg: 'bg-rose-50',    border: 'border-rose-200',   text: 'text-rose-600',   dot: 'bg-rose-400'   },
  meta:        { label: 'Meta',        emoji: '🌟',  bg: 'bg-emerald-50', border: 'border-emerald-200',text: 'text-emerald-600',dot: 'bg-emerald-400'},
  experiencia: { label: 'Experiencia', emoji: '🎉',  bg: 'bg-sky-50',     border: 'border-sky-200',    text: 'text-sky-600',    dot: 'bg-sky-400'    },
};

const statuses = {
  'soñando':   { label: 'Soñando...',  icon: Star,          color: 'text-pink-500',   bg: 'bg-pink-100'   },
  'en-camino': { label: 'En camino',   icon: Rocket,        color: 'text-amber-500',  bg: 'bg-amber-100'  },
  'logrado':   { label: '¡Logrado!',   icon: CheckCircle2,  color: 'text-emerald-500',bg: 'bg-emerald-100'},
};

export default function DreamCard({ dream, onEdit, onDelete }) {
  const cat = categories[dream.category] || categories.nosotros;
  const st  = statuses[dream.status]    || statuses['soñando'];
  const StatusIcon = st.icon;

  const handleDelete = () => {
    if (window.confirm('¿Eliminar este sueño?')) onDelete(dream.id);
  };

  return (
    <div className={`${cat.bg} rounded-2xl p-4 border-2 ${cat.border} shadow-sm hover:shadow-md transition-all duration-200 animate-fade-in flex flex-col gap-3`}>
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xl leading-none">{cat.emoji}</span>
          <h4 className={`font-display font-semibold text-sm ${cat.text} truncate`}>{dream.title}</h4>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => onEdit(dream)}
            className="p-1.5 rounded-lg hover:bg-white/60 text-pink-400 hover:text-pink-600 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 rounded-lg hover:bg-white/60 text-pink-300 hover:text-red-500 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Description */}
      {dream.description && (
        <p className="text-sm text-gray-600 font-body leading-relaxed line-clamp-3">{dream.description}</p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto">
        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-display font-medium ${st.bg} ${st.color}`}>
          <StatusIcon className="w-3 h-3" />
          {st.label}
        </span>
        <span className={`text-xs font-display font-medium px-2 py-0.5 rounded-full bg-white/60 ${cat.text}`}>
          {cat.label}
        </span>
      </div>
    </div>
  );
}
