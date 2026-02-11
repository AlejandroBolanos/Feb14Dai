import Header from './Header';
import Navigation from './Navigation';

export default function Layout({ children, currentPage, onNavigate }) {
  return (
    <div className="min-h-screen bg-pink-50 font-body">
      {/* Floating hearts background */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="floating-heart">
          {['♥', '♡', '💕', '💗', '💖'][i % 5]}
        </div>
      ))}

      <Header />

      <main className="max-w-4xl mx-auto px-4 py-6 pb-24 relative z-10">
        <div className="page-enter" key={currentPage}>
          {children}
        </div>
      </main>

      <Navigation currentPage={currentPage} onNavigate={onNavigate} />
    </div>
  );
}
