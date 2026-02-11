import { useState } from 'react';
import { Plus, Clock } from 'lucide-react';
import Timeline from './Timeline';
import MomentForm from './MomentForm';
import { createConfetti } from '../utils/easterEggs';

export default function MomentsSection({ moments, onAdd, onUpdate, onDelete }) {
  const [showForm, setShowForm] = useState(false);
  const [editingMoment, setEditingMoment] = useState(null);

  const handleSave = (momentData) => {
    if (editingMoment) {
      onUpdate(editingMoment.id, momentData);
      setEditingMoment(null);
    } else {
      onAdd(momentData);
      createConfetti();
    }
    setShowForm(false);
  };

  const handleEdit = (moment) => {
    setEditingMoment(moment);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingMoment(null);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-pink-500" />
          <h2 className="font-display font-bold text-xl text-pink-600">Nuestros Momentos</h2>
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

      {showForm && (
        <MomentForm
          moment={editingMoment}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {moments.length === 0 ? (
        <div className="text-center py-12">
          <Clock className="w-12 h-12 text-pink-200 mx-auto mb-3" />
          <p className="font-display text-pink-400">Aún no hay momentos</p>
          <p className="text-sm text-pink-300 font-body mt-1">
            Registra los momentos especiales de su relación
          </p>
        </div>
      ) : (
        <Timeline
          moments={moments}
          onEdit={handleEdit}
          onDelete={onDelete}
        />
      )}
    </div>
  );
}
