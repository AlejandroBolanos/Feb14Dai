import { Home, StickyNote, Clock, Bell, Sparkles } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Inicio', icon: Home },
  { id: 'notes', label: 'Notas', icon: StickyNote },
  { id: 'moments', label: 'Momentos', icon: Clock },
  { id: 'reminders', label: 'Recordar', icon: Bell },
  { id: 'dreams', label: 'Sueños', icon: Sparkles },
];

export default function Navigation({ currentPage, onNavigate }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass-pink shadow-[0_-4px_12px_rgba(0,0,0,0.05)] border-t border-pink-100">
      <div className="max-w-4xl mx-auto px-2">
        <div className="flex items-center justify-around py-2">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = currentPage === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[60px] ${
                  isActive
                    ? 'text-pink-600 bg-pink-100'
                    : 'text-pink-300 hover:text-pink-500'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''} transition-transform`} />
                <span className="text-[10px] font-body font-medium">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
