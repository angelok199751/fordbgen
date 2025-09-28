// ======== КОТИК ========
(function() {
  const container = document.getElementById('cat-container');

  const catWidget = document.createElement('div');
  catWidget.className = 'cat-widget';

  const inner = document.createElement('div');
  inner.className = 'cat-widget-inner';

  const catImg = document.createElement('img');
  catImg.className = 'cat-img';
  catImg.src = 'assets/cat/cat-front.svg';
  inner.appendChild(catImg);

  const tooltip = document.createElement('div');
  tooltip.className = 'cat-tooltip';
  inner.appendChild(tooltip);

  catWidget.appendChild(inner);
  container.appendChild(catWidget);

  const purrAudio = new Audio('assets/cat/purr.mp3');
  purrAudio.volume = 0.2;

  const frames = {
    idle: [
      'assets/cat/cat-front.svg',
      'assets/cat/cat-eyes-half.svg',
      'assets/cat/cat-eyes-3q.svg',
      'assets/cat/cat-eyes-closed.svg',
      'assets/cat/cat-bread.svg'
    ],
    whiskers: [
      'assets/cat/cat-whiskers-left.svg',
      'assets/cat/cat-whiskers-right.svg',
      'assets/cat/cat-front.svg',
      'assets/cat/cat-eyes-closed.svg'
    ],
    random: [
      'assets/cat/cat-look-left.svg',
      'assets/cat/cat-look-down.svg',
      'assets/cat/cat-look-up.svg'
    ],
    talk: 'assets/cat/cat-talk.svg'
  };

  const phrases = [
    'Ти впораєшся! 😺',
    'Чудова робота!',
    'Не здавайся 💪',
    'Я з тобою 🐾',
    'Вперед до успіху!',
    'Ти молодець! 🎉'
  ];

  let isLoaf = false;
  let loafTimer = null;

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function playIdle() {
    if (isLoaf) return;
    let i = 0;
    const seq = frames.idle;
    const interval = setInterval(() => {
      if (isLoaf) { clearInterval(interval); return; }
      catImg.src = seq[i];
      if (seq[i].includes('bread')) { clearInterval(interval); enterLoaf(); }
      i++;
      if (i >= seq.length) clearInterval(interval);
    }, 700);
  }

  function enterLoaf() {
    if (isLoaf) return;
    isLoaf = true;
    catImg.src = 'assets/cat/cat-bread.svg';
    purrAudio.currentTime = 0;
    purrAudio.play();
    const stayTime = 10000 + Math.random() * 5000; // 10–15 сек
    loafTimer = setTimeout(exitLoaf, stayTime);
  }

  function exitLoaf() {
    if (!isLoaf) return;
    isLoaf = false;
    clearTimeout(loafTimer);
    catImg.src = frames.idle[0];
    if (!purrAudio.paused) {
      purrAudio.pause();
      purrAudio.currentTime = 0;
    }
  }

  inner.addEventListener('mouseenter', enterLoaf);

  // Случайные моргания/движения каждые 3 сек
  setInterval(() => {
    if (isLoaf) return;
    const rnd = Math.random();
    if (rnd < 0.5) playIdle();
    else if (rnd < 0.8) catImg.src = pickRandom(frames.whiskers);
    else if (rnd < 0.95) catImg.src = pickRandom(frames.random);
  }, 3000);

  // Тултип каждые 10–15 секунд
  function scheduleTalk() {
    const delay = 10000 + Math.random() * 5000; // 10–15 сек
    setTimeout(() => {
      if (!isLoaf) {
        catImg.src = frames.talk;
        tooltip.textContent = pickRandom(phrases);
        tooltip.style.display = 'block';
        setTimeout(() => tooltip.style.display = 'none', 6000);
      }
      scheduleTalk();
    }, delay);
  }
  scheduleTalk();

  // Булка каждые 20–30 секунд
  setInterval(() => { if (!isLoaf) enterLoaf(); }, 20000 + Math.random()*10000);

})();
