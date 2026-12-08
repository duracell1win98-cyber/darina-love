
const btn = document.querySelector('[data-love-button]');

if (btn) {
  btn.addEventListener('click', () => {
    document.querySelector('#hidden-message')?.classList.add('show');
    btn.textContent = 'Я люблю тебя ❤️';
    btn.disabled = true;
  });
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    const heart = document.createElement('span');
    heart.className = 'float-heart';
    heart.textContent = ['❤️', '💕', '💗', '💖'][
      Math.floor(Math.random() * 4)
    ];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (18 + Math.random() * 22) + 'px';
    heart.style.animationDuration = (6 + Math.random() * 5) + 's';

    document.body.appendChild(heart);
    heart.addEventListener('animationend', () => heart.remove());
  }, 850);
}
