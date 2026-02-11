import { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const colorOptions = [
  { id: 'pink', label: 'Rosa', bg: 'bg-pink-50', border: 'border-pink-200', dot: 'bg-pink-400' },
  { id: 'rose', label: 'Rosa intenso', bg: 'bg-rose-50', border: 'border-rose-200', dot: 'bg-rose-400' },
  { id: 'red', label: 'Rojo', bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-400' },
];

export default function NoteForm({ note, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('pink');

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
      setColor(note.color || 'pink');
    }
  }, [note]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSave({ title: title.trim(), content: content.trim(), color });
    setTitle('');
    setContent('');
    setColor('pink');
  };

  return (
    <div className="glass rounded-2xl p-5 shadow-md border border-pink-100 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-pink-600">
          {note ? 'Editar Nota' : 'Nueva Nota de Amor'}
        </h3>
        <button onClick={onCancel} className="p-1.5 rounded-full hover:bg-pink-100 text-pink-400">
          <X className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Título de la nota..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-display text-pink-600 placeholder-pink-300 focus:border-pink-400 transition-colors"
            required
          />
        </div>

        <div>
          <textarea
            placeholder="Escribe algo bonito..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border-2 border-pink-100 bg-white font-body text-gray-700 placeholder-pink-300 focus:border-pink-400 transition-colors resize-none"
            required
          />
        </div>

        <div>
          <p className="text-xs text-pink-400 mb-2 font-body">Color de la nota:</p>
          <div className="flex gap-3">
            {colorOptions.map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setColor(opt.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 transition-all ${
                  color === opt.id
                    ? `${opt.border} ${opt.bg} shadow-sm`
                    : 'border-gray-100 bg-white hover:border-pink-100'
                }`}
              >
                <div className={`w-3 h-3 rounded-full ${opt.dot}`} />
                <span className="text-xs font-body text-gray-600">{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-pink-500 text-white font-display font-semibold flex items-center justify-center gap-2 hover:bg-pink-600 active:scale-[0.98] transition-all shadow-md"
        >
          <Save className="w-4 h-4" />
          {note ? 'Guardar Cambios' : 'Guardar Nota'}
        </button>
      </form>
    </div>
  );
}
