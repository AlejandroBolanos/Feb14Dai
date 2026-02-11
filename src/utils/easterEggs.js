export function isValentinesDay() {
  const now = new Date();
  return now.getMonth() === 1 && now.getDate() === 14;
}

export function isMonthiversary() {
  const now = new Date();
  return now.getDate() === 9;
}

export function getDaysMilestone(startDate) {
  const start = new Date(startDate);
  const now = new Date();
  const diffTime = Math.abs(now - start);
  const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (days > 0 && days % 100 === 0) return days;
  if (days > 0 && days % 365 === 0) return days;
  return null;
}

export function getSpecialMessage(startDate) {
  if (isValentinesDay()) {
    return "¡Feliz San Valentín, mi amor! Este día es especial porque te tengo a ti 💕";
  }

  if (isMonthiversary()) {
    return "¡Hoy es nuestro mensiversario! Otro mes más amándote 💕";
  }

  const milestone = getDaysMilestone(startDate);
  if (milestone) {
    if (milestone % 365 === 0) {
      const years = milestone / 365;
      return `¡${years} año${years > 1 ? 's' : ''} juntos! Cada día te amo más 💕`;
    }
    return `¡${milestone} días juntos! Cada uno ha valido la pena 💕`;
  }

  return null;
}

export function createConfetti(container) {
  const colors = ['#ec4899', '#f43f5e', '#f472b6', '#fda4af', '#fbbf24', '#fbcfe8'];
  const hearts = ['♥', '♡', '💕', '💗', '💖'];

  for (let i = 0; i < 30; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.textContent = Math.random() > 0.5 ? hearts[Math.floor(Math.random() * hearts.length)] : '';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.top = '-10px';
    piece.style.fontSize = (Math.random() * 16 + 10) + 'px';
    piece.style.color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (Math.random() * 2 + 1) + 's';
    piece.style.animationDelay = (Math.random() * 0.5) + 's';

    if (!piece.textContent) {
      piece.style.width = '8px';
      piece.style.height = '8px';
      piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      piece.style.borderRadius = '50%';
    }

    (container || document.body).appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 3500);
  }
}
