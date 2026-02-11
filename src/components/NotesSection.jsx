import { useState, useMemo } from 'react';
import { Plus, Search, StickyNote } from 'lucide-react';
import NoteCard from './NoteCard';
import NoteForm from './NoteForm';
import { createConfetti } from '../utils/easterEggs';

export default function NotesSection({ notes, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [search, setSearch] = useState('');

  const filteredNotes = useMemo(() => {
    if (!search.trim()) return notes;
    const q = search.toLowerCase();
    return notes.filter(
      n => n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    );
  }, [notes, search]);

  const handleSave = (noteData) => {
    if (editingNote) {
      onUpdate(editingNote.id, noteData);
      setEditingNote(null);
    } else {
      onAdd(noteData);
      createConfetti();
    }
    setShowForm(false);
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingNote(null);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <StickyNote className="w-5 h-5 text-pink-500" />
          <h2 className="font-display font-bold text-xl text-pink-600">Notas de Amor</h2>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pink-500 text-white text-sm font-display font-medium hover:bg-pink-600 active:scale-95 transition-all shadow-md"
          >
            <Plus className="w-4 h-4" />
            Nueva
          </button>
        )}
      </div>

      {showForm && (
        <NoteForm
          note={editingNote}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {notes.length > 3 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-300" />
          <input
            type="text"
            placeholder="Buscar en tus notas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-pink-100 bg-white text-sm font-body text-gray-700 placeholder-pink-300 focus:border-pink-400 transition-colors"
          />
        </div>
      )}

      {filteredNotes.length === 0 ? (
        <div className="text-center py-12">
          <StickyNote className="w-12 h-12 text-pink-200 mx-auto mb-3" />
          <p className="font-display text-pink-400">
            {search ? 'No se encontraron notas' : 'Aún no hay notas'}
          </p>
          <p className="text-sm text-pink-300 font-body mt-1">
            {search ? 'Intenta con otra búsqueda' : 'Escribe tu primera nota de amor'}
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={handleEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
