import { useState } from 'react';
import { Heart, Lock, Unlock } from 'lucide-react';

const CORRECT_PASSWORD = '03092024';

export default function LockScreen({ onUnlock }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [unlocking, setUnlocking] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      setUnlocking(true);
      setTimeout(() => onUnlock(), 800);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1500);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating hearts background */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="floating-heart">
          {['♥', '♡', '💕', '💗', '💖'][i % 5]}
        </div>
      ))}

      <div
        className={`w-full max-w-sm transition-all duration-700 ${
          unlocking ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="glass-pink rounded-3xl p-8 shadow-xl text-center">
          {/* Heart icon */}
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pink-100 border-2 border-pink-200">
              <Heart
                className={`w-10 h-10 text-pink-500 ${
                  error ? 'animate-shake' : 'animate-heartbeat'
                }`}
                fill="currentColor"
              />
            </div>
          </div>

          <h1 className="font-display text-2xl font-bold text-pink-600 mb-2">
            Para Ti, Mi Amor
          </h1>
          <p className="text-pink-400 text-sm mb-8 font-body">
            Ingresa nuestra fecha especial para entrar
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4">
                {unlocking ? (
                  <Unlock className="w-5 h-5 text-pink-400" />
                ) : (
                  <Lock className="w-5 h-5 text-pink-300" />
                )}
              </div>
              <input
                type="password"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value.replace(/\D/g, ''))}
                placeholder="DDMMAAAA"
                className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 text-center text-lg font-display tracking-widest transition-all duration-300 bg-white ${
                  error
                    ? 'border-red-400 animate-shake text-red-500'
                    : 'border-pink-200 focus:border-pink-400 text-pink-600'
                }`}
                autoFocus
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm animate-fade-in font-body">
                Esa no es nuestra fecha... intenta de nuevo
              </p>
            )}

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-pink-500 text-white font-display font-semibold text-lg hover:bg-pink-600 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Abrir Mi Corazón
            </button>
          </form>

          <p className="mt-6 text-pink-300 text-xs font-body">
            Pista: El día que todo comenzó
          </p>
        </div>
      </div>
    </div>
  );
}
