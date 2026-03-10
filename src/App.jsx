import { useState } from 'react';
import { useStorage } from './hooks/useStorage';
import LockScreen from './components/LockScreen';
import Layout from './components/Layout';
import HomePage from './components/HomePage';
import NotesSection from './components/NotesSection';
import MomentsSection from './components/MomentsSection';
import RemindersSection from './components/RemindersSection';
import DreamBoardComingSoon from './components/DreamBoardComingSoon';
import ExportButton from './components/ExportButton';
import { Heart, Loader2 } from 'lucide-react';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  const {
    data,
    loading,
    error,
    addNote, updateNote, deleteNote,
    addMoment, updateMoment, deleteMoment,
    addReminder, updateReminder, deleteReminder,
    addDream, updateDream, deleteDream,
    exportAllData, importData
  } = useStorage();

  if (!unlocked) {
    return <LockScreen onUnlock={() => setUnlocked(true)} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-pink-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-pink-500 animate-spin mx-auto mb-3" />
          <p className="font-display text-pink-400">Cargando nuestro amor...</p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage data={data} onNavigate={setCurrentPage} />;
      case 'notes':
        return (
          <NotesSection
            notes={data.notes}
            onAdd={addNote}
            onUpdate={updateNote}
            onDelete={deleteNote}
          />
        );
      case 'moments':
        return (
          <MomentsSection
            moments={data.moments}
            onAdd={addMoment}
            onUpdate={updateMoment}
            onDelete={deleteMoment}
          />
        );
      case 'reminders':
        return (
          <RemindersSection
            reminders={data.reminders}
            onAdd={addReminder}
            onUpdate={updateReminder}
            onDelete={deleteReminder}
          />
        );
      case 'dreams':
        return (
          <DreamBoardComingSoon
            dreams={data.dreams}
            onAdd={addDream}
            onUpdate={updateDream}
            onDelete={deleteDream}
          />
        );
      default:
        return <HomePage data={data} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {error && (
        <div className="mb-4 px-4 py-2 rounded-xl bg-yellow-50 border border-yellow-200 text-xs text-yellow-700 font-body">
          {error}
        </div>
      )}
      {renderPage()}

      {/* Footer */}
      <div className="mt-8 pb-4 text-center">
        <div className="flex items-center justify-center gap-1.5 text-pink-300">
          <span className="text-xs font-body">Hecho con</span>
          <Heart className="w-3 h-3" fill="currentColor" />
          <span className="text-xs font-body">para Dai</span>
        </div>
      </div>
    </Layout>
  );
}
