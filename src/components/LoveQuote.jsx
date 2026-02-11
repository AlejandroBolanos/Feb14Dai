import { useState, useEffect } from 'react';
import { Quote, RefreshCw } from 'lucide-react';
import { fetchLoveQuote } from '../services/loveQuoteService';

export default function LoveQuote() {
  const [quote, setQuote] = useState('');
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  const loadQuote = async () => {
    setFading(true);
    setTimeout(async () => {
      setLoading(true);
      const newQuote = await fetchLoveQuote();
      setQuote(newQuote);
      setLoading(false);
      setFading(false);
    }, 300);
  };

  useEffect(() => {
    fetchLoveQuote().then(q => {
      setQuote(q);
      setLoading(false);
    });

    const interval = setInterval(loadQuote, 45000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass rounded-2xl p-5 shadow-md border border-pink-100 relative">
      <div className="flex items-start gap-3">
        <Quote className="w-8 h-8 text-pink-300 flex-shrink-0 mt-1" />
        <div className="flex-1 min-h-[48px] flex items-center">
          {loading ? (
            <div className="flex items-center gap-2 text-pink-300">
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span className="text-sm">Cargando frase...</span>
            </div>
          ) : (
            <p
              className={`font-body text-pink-600 italic text-sm leading-relaxed transition-opacity duration-300 ${
                fading ? 'opacity-0' : 'opacity-100'
              }`}
            >
              "{quote}"
            </p>
          )}
        </div>
        <button
          onClick={loadQuote}
          className="p-1.5 rounded-full hover:bg-pink-100 transition-colors text-pink-300 hover:text-pink-500 flex-shrink-0"
          title="Nueva frase"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
