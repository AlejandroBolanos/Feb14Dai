import { Edit3, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const colorStyles = {
  pink: { bg: 'bg-pink-50', border: 'border-pink-200', title: 'text-pink-600', accent: 'bg-pink-400' },
  rose: { bg: 'bg-rose-50', border: 'border-rose-200', title: 'text-rose-600', accent: 'bg-rose-400' },
  red: { bg: 'bg-red-50', border: 'border-red-200', title: 'text-red-600', accent: 'bg-red-400' },
};

export default function NoteCard({ note, onEdit, onDelete }) {
  const style = colorStyles[note.color] || colorStyles.pink;

  const handleDelete = () => {
    if (window.confirm('¿Eliminar esta nota de amor?')) {
      onDelete(note.id);
    }
  };

  return (
    <div className={`${style.bg} rounded-2xl p-4 border-2 ${style.border} shadow-sm hover:shadow-md transition-all duration-200 animate-fade-in`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${style.accent}`} />
          <h4 className={`font-display font-semibold text-sm ${style.title}`}>{note.title}</h4>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(note)}
            className="p-1.5 rounded-lg hover:bg-white/50 text-pink-400 hover:text-pink-600 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 rounded-lg hover:bg-white/50 text-pink-300 hover:text-red-500 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <p className="text-sm text-gray-600 font-body leading-relaxed whitespace-pre-wrap">{note.content}</p>
      <p className="mt-3 text-xs text-pink-300 font-body">
        {format(new Date(note.date), "d 'de' MMMM, yyyy", { locale: es })}
      </p>
    </div>
  );
}
