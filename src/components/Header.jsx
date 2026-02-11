import { Heart } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 glass-pink shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-center gap-2">
        <Heart className="w-5 h-5 text-pink-500 animate-heartbeat" fill="currentColor" />
        <h1 className="font-display font-bold text-lg text-pink-600">
          Para Ti, Mi Amor
        </h1>
        <Heart className="w-5 h-5 text-pink-500 animate-heartbeat" fill="currentColor" />
      </div>
    </header>
  );
}
