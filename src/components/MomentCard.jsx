import { Edit3, Trash2, Heart, MapPin, Star, Gift, Plane, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const categoryConfig = {
  first_date: { icon: Heart, label: 'Primera cita', color: 'text-pink-500', bg: 'bg-pink-100' },
  anniversary: { icon: Calendar, label: 'Aniversario', color: 'text-rose-500', bg: 'bg-rose-100' },
  special: { icon: Star, label: 'Momento especial', color: 'text-gold', bg: 'bg-yellow-50' },
  trip: { icon: Plane, label: 'Viaje', color: 'text-pink-500', bg: 'bg-pink-50' },
  milestone: { icon: Gift, label: 'Logro juntos', color: 'text-rose-500', bg: 'bg-rose-50' },
  surprise: { icon: Gift, label: 'Sorpresa', color: 'text-pink-600', bg: 'bg-pink-100' },
};

export default function MomentCard({ moment, onEdit, onDelete }) {
  const config = categoryConfig[moment.category] || categoryConfig.special;
  const Icon = config.icon;

  const handleDelete = () => {
    if (window.confirm('¿Eliminar este momento?')) {
      onDelete(moment.id);
    }
  };

  return (
    <div className="relative pl-10 pb-6 animate-fade-in">
      {/* Timeline dot */}
      <div className="timeline-dot top-1" />

      <div className="glass rounded-2xl p-4 shadow-sm border border-pink-100 hover:shadow-md transition-all">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${config.bg}`}>
              <Icon className={`w-4 h-4 ${config.color}`} />
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-pink-600">{moment.title}</h4>
              <p className="text-xs text-pink-300">
                {format(new Date(moment.date), "d 'de' MMMM, yyyy", { locale: es })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(moment)}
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
        {moment.description && (
          <p className="text-sm text-gray-600 font-body leading-relaxed mt-2">{moment.description}</p>
        )}
        <span className={`inline-block mt-2 px-2 py-0.5 rounded-lg text-[10px] font-body ${config.bg} ${config.color}`}>
          {config.label}
        </span>
      </div>
    </div>
  );
}
