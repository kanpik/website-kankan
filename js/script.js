/* ==========================================================================
   ROMANTIC BIRTHDAY SURPRISE - INTERACTIVE LOGIC
   Vanilla JavaScript | Modular & Accessible
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. CONFIGURATION & PREFERENCES
     ------------------------------------------------------------------------ */
  const CONFIG = {
    // Ganti 'mutia' di bawah ini dengan nama panggilan spesialnya
    partnerName: 'mutia',
    birthdayMessage:
      'haii, today is your birthday, right? today is your special day.\n\n' +
      'HAPPY BIRTHDAY FANSA, my favorite person. 🤍🥳🥳🎉🎊🎂 grow to better yaakk buat kedepan nyaa, sekarang baik kedepan nyaa harus lebih baik lagii yaa, hari ini hari yang spesial bangett tau, karena spesial someone to me lagi bertambah usiaa✨\n\n' +
      'kamu jangan sampe kebawa arus yang engga baik yaa, semoga di umur yang sekarang semua doa dan harapan kamu jadi kenyataann, semoga kamu sehat selalu bahagia selaluu, jadi pribadi yang lebih dewasa, lebih bisa menghargai hal hal kecil🫶🤍\n\n' +
      'buat fansa aku mau bilang makasii banyakk udah tetep stay sama aku teruss jadi bagian dalam cerita di hidup akuu, terimakasih buat perlakuan baik kamu selama ini ke akuu, kamu bikin aku nyaman, always happy, ga ngerasa sendirian, bahagia every day💗\n\n' +
      'ehiyaa sekarang kita udah bersama sama hampir setaun yaa 😌, ga kerasa udah banyak hal hal yang kita lewati bersama, suka dan duka kita lewatin bareng bareng, i hope kita samasama teruss sampai selamanya heheh 💗💞',
    typingSpeedMs: 24,
    fireworkColors: ['#FF69B4', '#FF1493', '#FFFFFF', '#FF4D6D', '#FFD700'],
    slideshowIntervalMs: 5000,
    pinCode: '101209',
    pinMaxAttempts: 2,
    pinLockoutSeconds: 60,
    audioVolume: 0.55,
  };

  // Array foto & caption slideshow (mudah ditambah atau diubah)
  const SLIDESHOW_PHOTOS = [
    {
      src: 'assets/images/memories/memory-1.jpg',
      fallback: 'assets/images/memories/placeholder-1.svg',
      caption: 'kamu inget ga ini waktu pertamakali kita ketemu🤭',
    },
    {
      src: 'assets/images/memories/memory-2.jpg',
      fallback: 'assets/images/memories/placeholder-2.svg',
      caption: 'waktu pertama kali kamu ngajak ke tahura abis itu kamu jadi sering ngajak kesini😭',
    },
    {
      src: 'assets/images/memories/memory-3.jpg',
      fallback: 'assets/images/memories/placeholder-3.svg',
      caption: 'ini gunung ketiga kita, malabar. disini aku mulai ... sama kamu 😆',
    },
    {
      src: 'assets/images/memories/memory-4.jpg',
      fallback: 'assets/images/memories/placeholder-4.svg',
      caption: 'first time kita nonton 🎬💕',
    },
    {
      src: 'assets/images/memories/memory-5.jpg',
      fallback: 'assets/images/memories/placeholder-5.svg',
      caption: 'abis nonton kamu ngajak rakit lego dan aku jadi mulai suka ngerakit lego sama kamu🫶',
    },
    {
      src: 'assets/images/memories/memory-6.jpg',
      fallback: 'assets/images/memories/placeholder-5.svg',
      caption: 'PHOTOBOOTH PERTAMA KITAA📸💓 semoga kamu inget selalu yaa🫶🤍',
    },
  ];

  // Daftar lagu playlist (mudah ditambah atau diubah)
  const PLAYLIST = [
    {
      title: 'Shape of My Heart',
      src: 'assets/music/Shape of My Heart.mp3',
      repeatCount: 3,
    },
    {
      title: 'Sempurna',
      src: 'assets/music/Sempurna.mp3',
      repeatCount: 1,
    },
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Apply partner name to all placeholders
  document.querySelectorAll('#partner-name, .partner-name-inline').forEach((el) => {
    el.textContent = CONFIG.partnerName;
  });

  /* ------------------------------------------------------------------------
     2. DOM REFERENCES
     ------------------------------------------------------------------------ */
  const ambientLayer = document.getElementById('ambient-layer');
  const transitionSparkles = document.getElementById('transition-sparkles');
  const pinScreen = document.getElementById('pin-screen');
  const pinCard = document.getElementById('pin-card');
  const pinDotsContainer = document.getElementById('pin-dots');
  const pinDots = pinDotsContainer ? Array.from(pinDotsContainer.querySelectorAll('.pin-dot')) : [];
  const pinFeedback = document.getElementById('pin-feedback');
  const pinDigitBtns = Array.from(document.querySelectorAll('.pin-key-digit'));
  const pinClearBtn = document.getElementById('pin-clear-btn');
  const pinSubmitBtn = document.getElementById('pin-submit-btn');
  const teaserScreen = document.getElementById('teaser-screen');
  const teaserConfetti = document.getElementById('teaser-confetti');
  const teaserTitle = document.getElementById('teaser-title');
  const teaserSnoopyImg = document.getElementById('teaser-snoopy-img');
  const teaserQuestion = document.getElementById('teaser-question');
  const teaserYesBtn = document.getElementById('teaser-yes-btn');
  const teaserNoBtn = document.getElementById('teaser-no-btn');
  const teaserActions = document.getElementById('teaser-actions');
  const openingScreen = document.getElementById('opening-screen');
  const openingGalaxyCanvas = document.getElementById('opening-galaxy-canvas');
  const openingAudio = document.getElementById('opening-audio');
  const openSurpriseBtn = document.getElementById('open-surprise-btn');
  const mainWrapper = document.getElementById('main-wrapper');

  const typedMessageEl = document.getElementById('typed-message');
  const typingCursorEl = document.getElementById('typing-cursor');
  const skipTypingBtn = document.getElementById('skip-typing-btn');

  const audioEl = document.getElementById('birthday-audio');
  const playMusicBtn = document.getElementById('play-music-btn');
  const pauseMusicBtn = document.getElementById('pause-music-btn');
  const nextMusicBtn = document.getElementById('next-music-btn');
  const musicTitle = document.getElementById('music-title');
  const musicDisc = document.getElementById('music-disc');
  const musicEqualizer = document.getElementById('music-equalizer');
  const musicStatus = document.getElementById('music-status');
  const musicHint = document.getElementById('music-hint');
  const trackPills = document.querySelectorAll('.track-pill');

  const giftBox3d = document.getElementById('gift-box-3d');
  const openGiftBtn = document.getElementById('open-gift-btn');
  const giftGlow = document.getElementById('gift-glow');
  const giftSparkles = document.getElementById('gift-sparkles');
  const giftInstruction = document.getElementById('gift-instruction');
  const giftSurpriseMessage = document.getElementById('gift-surprise-message');
  const openSlideshowBtn = document.getElementById('open-slideshow-btn');
  const replayFireworksBtn = document.getElementById('replay-fireworks-btn');

  const fireworksCanvas = document.getElementById('fireworks-canvas');
  const wishOverlay = document.getElementById('wish-overlay');

  const memoryCards = document.querySelectorAll('.memory-card');
  const lightbox = document.getElementById('memory-lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  const slideshowModal = document.getElementById('photo-slideshow-modal');
  const slideshowBackdrop = document.getElementById('slideshow-backdrop');
  const slideshowCloseBtn = document.getElementById('slideshow-close-btn');
  const slideshowPlayBtn = document.getElementById('slideshow-play-btn');
  const slideshowPauseBtn = document.getElementById('slideshow-pause-btn');
  const slideshowNextTrackBtn = document.getElementById('slideshow-next-track-btn');
  const ssMusicIcon = document.getElementById('ss-music-icon');
  const ssMusicLabel = document.getElementById('ss-music-label');
  const slideshowCounter = document.getElementById('slideshow-counter');
  const slideshowDots = document.getElementById('slideshow-dots');
  const polaroidViewport = document.getElementById('polaroid-viewport');
  const polaroidCard = document.getElementById('polaroid-card');
  const slideshowImg = document.getElementById('slideshow-img');
  const slideshowCaption = document.getElementById('slideshow-caption');
  const slideshowEnding = document.getElementById('slideshow-ending');
  const slideshowReplayBtn = document.getElementById('slideshow-replay-btn');
  const slideshowEndingCloseBtn = document.getElementById('slideshow-ending-close-btn');
  const slideshowControls = document.getElementById('slideshow-controls');
  const slideshowPrevBtn = document.getElementById('slideshow-prev-btn');
  const slideshowReplayInlineBtn = document.getElementById('slideshow-replay-inline-btn');
  const slideshowNextBtn = document.getElementById('slideshow-next-btn');
  const slideshowAssetHint = document.getElementById('slideshow-asset-hint');

  /* ------------------------------------------------------------------------
     3. AMBIENT FLOATING HEARTS, STARS, SPARKLES & PETALS
     ------------------------------------------------------------------------ */
  function createAmbientDecorations() {
    if (!ambientLayer) return;

    const isMobile = window.innerWidth < 640;
    const heartCount = prefersReducedMotion ? 5 : isMobile ? 10 : 18;
    const starCount = prefersReducedMotion ? 6 : isMobile ? 12 : 22;
    const petalCount = prefersReducedMotion ? 0 : isMobile ? 6 : 12;
    const sparkleCount = prefersReducedMotion ? 0 : isMobile ? 10 : 18;

    const heartSymbols = ['💗', '💖', '💕', '❤️', '🩷'];
    const petalSymbols = ['🌸', '🌷', '🌺'];

    const fragment = document.createDocumentFragment();

    for (let i = 0; i < heartCount; i++) {
      const heart = document.createElement('span');
      heart.className = 'ambient-particle ambient-heart';
      heart.textContent = heartSymbols[i % heartSymbols.length];
      heart.style.left = `${Math.random() * 96}%`;
      heart.style.fontSize = `${14 + Math.random() * 18}px`;
      heart.style.opacity = `${0.35 + Math.random() * 0.45}`;
      heart.style.animationDuration = `${8 + Math.random() * 8}s`;
      heart.style.animationDelay = `${-Math.random() * 12}s`;
      heart.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 90}px`);
      fragment.appendChild(heart);
    }

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('span');
      star.className = 'ambient-particle ambient-star';
      star.textContent = i % 3 === 0 ? '✦' : '★';
      star.style.left = `${Math.random() * 96}%`;
      star.style.top = `${Math.random() * 94}%`;
      star.style.fontSize = `${9 + Math.random() * 11}px`;
      star.style.animationDuration = `${2.4 + Math.random() * 3.2}s`;
      star.style.animationDelay = `${-Math.random() * 4}s`;
      fragment.appendChild(star);
    }

    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement('span');
      petal.className = 'ambient-particle ambient-petal';
      petal.textContent = petalSymbols[i % petalSymbols.length];
      petal.style.left = `${Math.random() * 96}%`;
      petal.style.fontSize = `${13 + Math.random() * 12}px`;
      petal.style.animationDuration = `${10 + Math.random() * 8}s`;
      petal.style.animationDelay = `${-Math.random() * 14}s`;
      petal.style.setProperty('--drift-x', `${(Math.random() - 0.5) * 120}px`);
      fragment.appendChild(petal);
    }

    for (let i = 0; i < sparkleCount; i++) {
      const sp = document.createElement('span');
      sp.className = 'ambient-particle ambient-sparkle';
      sp.style.left = `${Math.random() * 96}%`;
      sp.style.top = `${Math.random() * 96}%`;
      sp.style.animationDuration = `${1.8 + Math.random() * 2.5}s`;
      sp.style.animationDelay = `${-Math.random() * 3}s`;
      fragment.appendChild(sp);
    }

    ambientLayer.appendChild(fragment);
  }

  createAmbientDecorations();

  /* ------------------------------------------------------------------------
     3.5 PIN LOCK SCREEN (6-DIGIT SECRET GATE WITH SHUFFLE & 1-MIN LOCKOUT)
     ------------------------------------------------------------------------ */
  (() => {
    if (!pinScreen || !openingScreen) return;

    const STORAGE_ATTEMPTS_KEY = 'birthday_pin_attempts_left';
    const STORAGE_LOCK_UNTIL_KEY = 'birthday_pin_lock_until';

    let digitOrder = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    let enteredPin = '';
    let attemptsLeft = CONFIG.pinMaxAttempts;
    let lockUntil = 0;
    let countdownTimerId = null;
    let isUnlocked = false;

    function readStorage(key) {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    }

    function writeStorage(key, value) {
      try {
        window.localStorage.setItem(key, String(value));
      } catch {
        // Ignore storage errors (e.g. private mode restrictions)
      }
    }

    function removeStorage(key) {
      try {
        window.localStorage.removeItem(key);
      } catch {
        // Ignore storage errors
      }
    }

    function isLocked() {
      return lockUntil > Date.now();
    }

    function formatCountdown(totalSeconds) {
      const mins = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;
      return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function setFeedback(message, type = '') {
      if (!pinFeedback) return;
      pinFeedback.textContent = message;
      pinFeedback.classList.remove('is-error', 'is-locked', 'is-success');
      if (type) pinFeedback.classList.add(type);
    }

    function updateDots(state = '') {
      pinDots.forEach((dot, idx) => {
        dot.classList.toggle('is-filled', idx < enteredPin.length);
        dot.classList.toggle('is-error', state === 'error');
        dot.classList.toggle('is-success', state === 'success');
      });
      if (pinDotsContainer) {
        pinDotsContainer.setAttribute(
          'aria-label',
          `${enteredPin.length} dari ${CONFIG.pinCode.length} digit dimasukkan`
        );
      }
    }

    function setKeypadDisabled(disabled) {
      pinDigitBtns.forEach((btn) => {
        btn.disabled = disabled;
      });
      if (pinClearBtn) pinClearBtn.disabled = disabled;
      if (pinSubmitBtn) pinSubmitBtn.disabled = disabled;
    }

    function triggerShake() {
      if (!pinCard || prefersReducedMotion) return;
      pinCard.classList.remove('is-shaking');
      void pinCard.offsetWidth;
      pinCard.classList.add('is-shaking');
    }

    function shuffleDigits() {
      const next = [...digitOrder];
      do {
        for (let i = next.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [next[i], next[j]] = [next[j], next[i]];
        }
      } while (next.join('') === digitOrder.join(''));

      digitOrder = next;
      pinDigitBtns.forEach((btn, idx) => {
        const digit = digitOrder[idx];
        btn.textContent = digit;
        btn.dataset.digit = digit;
      });
    }

    function stopLockoutCountdown() {
      if (countdownTimerId !== null) {
        window.clearInterval(countdownTimerId);
        countdownTimerId = null;
      }
    }

    function startLockoutCountdown() {
      stopLockoutCountdown();
      setKeypadDisabled(true);

      const tick = () => {
        const remainingMs = lockUntil - Date.now();
        if (remainingMs <= 0) {
          stopLockoutCountdown();
          lockUntil = 0;
          attemptsLeft = CONFIG.pinMaxAttempts;
          removeStorage(STORAGE_LOCK_UNTIL_KEY);
          removeStorage(STORAGE_ATTEMPTS_KEY);
          setKeypadDisabled(false);
          setFeedback('Waktu tunggu selesai. Silakan masukkan PIN lagi 🌸');
          return;
        }
        const remainingSec = Math.ceil(remainingMs / 1000);
        setFeedback(
          `Kesempatan habis! Tunggu ${formatCountdown(remainingSec)} untuk mencoba lagi ⏳`,
          'is-locked'
        );
      };

      tick();
      countdownTimerId = window.setInterval(tick, 1000);
    }

    function appendDigit(digit) {
      if (isUnlocked || isLocked()) return;
      if (enteredPin.length >= CONFIG.pinCode.length) return;
      enteredPin += digit;
      updateDots();
      if (pinFeedback && pinFeedback.classList.contains('is-error')) {
        setFeedback(
          attemptsLeft < CONFIG.pinMaxAttempts
            ? `Sisa kesempatan: ${attemptsLeft} kali lagi`
            : ''
        );
      }
    }

    function removeLastDigit() {
      if (isUnlocked || isLocked() || enteredPin.length === 0) return;
      enteredPin = enteredPin.slice(0, -1);
      updateDots();
    }

    function unlockToOpeningScreen() {
      isUnlocked = true;
      stopLockoutCountdown();
      removeStorage(STORAGE_ATTEMPTS_KEY);
      removeStorage(STORAGE_LOCK_UNTIL_KEY);
      setKeypadDisabled(true);
      updateDots('success');
      setFeedback('Kode benar! Membuka kejutan... ✨', 'is-success');

      const revealDelay = prefersReducedMotion ? 60 : 420;
      const hideDelay = prefersReducedMotion ? 80 : 560;

      window.setTimeout(() => {
        if (teaserScreen) {
          teaserScreen.hidden = false;
          TeaserScreen.init();
          pinScreen.classList.add('is-unlocked');
          window.setTimeout(() => {
            pinScreen.hidden = true;
            if (teaserYesBtn) teaserYesBtn.focus();
          }, hideDelay);
        } else {
          OpeningGalaxy.startAudio();
          openingScreen.hidden = false;
          OpeningGalaxy.start();
          pinScreen.classList.add('is-unlocked');
          window.setTimeout(() => {
            pinScreen.hidden = true;
            if (openSurpriseBtn) openSurpriseBtn.focus();
          }, hideDelay);
        }
      }, revealDelay);
    }

    function submitPin() {
      if (isUnlocked || isLocked()) return;

      if (enteredPin.length < CONFIG.pinCode.length) {
        triggerShake();
        updateDots('error');
        setFeedback(`Masukkan ${CONFIG.pinCode.length} digit kode rahasia 🌸`, 'is-error');
        window.setTimeout(() => {
          if (!isUnlocked) updateDots();
        }, 380);
        return;
      }

      if (enteredPin === CONFIG.pinCode) {
        unlockToOpeningScreen();
        return;
      }

      attemptsLeft -= 1;
      enteredPin = '';
      triggerShake();
      updateDots('error');
      shuffleDigits();

      window.setTimeout(() => {
        if (!isUnlocked) updateDots();
      }, 420);

      if (attemptsLeft > 0) {
        writeStorage(STORAGE_ATTEMPTS_KEY, attemptsLeft);
        setFeedback(
          `PIN salah! Sisa ${attemptsLeft} kesempatan lagi. Urutan angka diacak 🔀`,
          'is-error'
        );
      } else {
        lockUntil = Date.now() + CONFIG.pinLockoutSeconds * 1000;
        writeStorage(STORAGE_ATTEMPTS_KEY, 0);
        writeStorage(STORAGE_LOCK_UNTIL_KEY, lockUntil);
        startLockoutCountdown();
      }
    }

    // Restore persistent lockout / attempt count if user refreshed during cooldown
    const savedLockUntil = Number(readStorage(STORAGE_LOCK_UNTIL_KEY));
    const savedAttempts = Number(readStorage(STORAGE_ATTEMPTS_KEY));
    if (!Number.isNaN(savedLockUntil) && savedLockUntil > Date.now()) {
      lockUntil = savedLockUntil;
      attemptsLeft = 0;
      shuffleDigits();
      startLockoutCountdown();
    } else {
      removeStorage(STORAGE_LOCK_UNTIL_KEY);
      if (!Number.isNaN(savedAttempts) && savedAttempts > 0 && savedAttempts < CONFIG.pinMaxAttempts) {
        attemptsLeft = savedAttempts;
        setFeedback(`Sisa kesempatan: ${attemptsLeft} kali lagi 🌸`);
      } else {
        removeStorage(STORAGE_ATTEMPTS_KEY);
      }
    }

    pinDigitBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        appendDigit(btn.dataset.digit || '');
      });
    });

    if (pinClearBtn) {
      pinClearBtn.addEventListener('click', removeLastDigit);
    }

    if (pinSubmitBtn) {
      pinSubmitBtn.addEventListener('click', submitPin);
    }

    document.addEventListener('keydown', (event) => {
      if (isUnlocked || pinScreen.hidden) return;
      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        appendDigit(event.key);
      } else if (event.key === 'Backspace') {
        event.preventDefault();
        removeLastDigit();
      } else if (event.key === 'Enter') {
        if (event.target instanceof HTMLElement && event.target.classList.contains('pin-key')) {
          return;
        }
        event.preventDefault();
        submitPin();
      }
    });
  })();

  /* ------------------------------------------------------------------------
     3.75 SNOOPY TEASER SCREEN ("AKU PUNYA SESUATU BUAT KAMU")
     ------------------------------------------------------------------------ */
  const TeaserScreen = (() => {
    const STEPS = [
      {
        title: 'Aku punya sesuatu buat kamu',
        img: 'assets/images/stickers/transparan.gif',
        question: 'kamu mau liat ga??',
        noText: 'ENGGA',
        yesScale: 1,
      },
      {
        title: 'Aku punya sesuatu buat kamu',
        img: 'assets/images/stickers/stiker-3.png',
        question: 'yakin tetep engga?? uke. aku udh effort bikin ini🙄🖕',
        noText: 'TETEP ENGGA😝',
        yesScale: 1.08,
      },
      {
        title: 'Kamu beneran penasaran kan?',
        img: 'assets/images/stickers/stiker-5.png',
        question: 'yakin tetep engga?? uke. aku udh effort bikin ini🙄🖕',
        noText: 'TETEP ENGGA😝',
        yesScale: 1.14,
      },
    ];

    let stepIndex = 0;
    let confettiBuilt = false;
    let accepted = false;
    let isRunningAway = false;

    function buildConfetti() {
      if (confettiBuilt || !teaserConfetti) return;
      confettiBuilt = true;

      const colors = ['#ff69b4', '#fbbf24', '#60a5fa', '#34d399', '#f472b6', '#fb7185'];
      const count = prefersReducedMotion ? 16 : 36;
      const fragment = document.createDocumentFragment();

      for (let i = 0; i < count; i++) {
        const dot = document.createElement('span');
        dot.className = 'teaser-dot';
        const size = 4 + Math.random() * 6;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${4 + Math.random() * 92}%`;
        dot.style.top = `${5 + Math.random() * 90}%`;
        dot.style.background = colors[i % colors.length];
        dot.style.animationDelay = `${(-Math.random() * 5).toFixed(2)}s`;
        dot.style.animationDuration = `${(4.2 + Math.random() * 3).toFixed(2)}s`;
        fragment.appendChild(dot);
      }

      teaserConfetti.appendChild(fragment);
    }

    function applyStep(idx) {
      const step = STEPS[idx] || STEPS[0];
      if (teaserTitle) teaserTitle.textContent = step.title;
      if (teaserQuestion) teaserQuestion.textContent = step.question;
      if (teaserYesBtn) {
        teaserYesBtn.textContent = 'MAU BANGET!';
        teaserYesBtn.style.setProperty('--btn-scale', String(step.yesScale));
      }
      if (teaserNoBtn) {
        teaserNoBtn.textContent = step.noText;
      }
      if (teaserSnoopyImg) {
        teaserSnoopyImg.src = step.img;
        teaserSnoopyImg.classList.remove('is-popping');
        void teaserSnoopyImg.offsetWidth;
        teaserSnoopyImg.classList.add('is-popping');
      }
    }

    function moveNoButtonAway() {
      if (!teaserNoBtn || !teaserScreen || accepted) return;

      const currentRect = teaserNoBtn.getBoundingClientRect();
      const btnW = currentRect.width || 146;
      const btnH = currentRect.height || 48;

      if (!isRunningAway) {
        isRunningAway = true;
        if (teaserNoBtn.parentElement !== teaserScreen) {
          teaserScreen.appendChild(teaserNoBtn);
        }
        teaserNoBtn.classList.add('is-running');
        teaserNoBtn.style.left = `${currentRect.left}px`;
        teaserNoBtn.style.top = `${currentRect.top}px`;
        void teaserNoBtn.offsetWidth;
      }

      const margin = 16;
      const maxX = Math.max(margin, window.innerWidth - btnW - margin);
      const maxY = Math.max(margin, window.innerHeight - btnH - margin);
      const yesRect = teaserYesBtn ? teaserYesBtn.getBoundingClientRect() : null;

      let nextX = margin;
      let nextY = margin;

      for (let attempt = 0; attempt < 24; attempt++) {
        const candidateX = margin + Math.random() * (maxX - margin);
        const candidateY = margin + Math.random() * (maxY - margin);

        const distFromCurrent = Math.hypot(candidateX - currentRect.left, candidateY - currentRect.top);
        const overlapsYes =
          yesRect &&
          candidateX < yesRect.right + 20 &&
          candidateX + btnW > yesRect.left - 20 &&
          candidateY < yesRect.bottom + 20 &&
          candidateY + btnH > yesRect.top - 20;

        nextX = candidateX;
        nextY = candidateY;

        if (distFromCurrent >= 110 && !overlapsYes) {
          break;
        }
      }

      teaserNoBtn.style.left = `${Math.round(nextX)}px`;
      teaserNoBtn.style.top = `${Math.round(nextY)}px`;
    }

    function proceedToOpening() {
      if (accepted || !teaserScreen || !openingScreen) return;
      accepted = true;

      if (teaserYesBtn) teaserYesBtn.disabled = true;
      if (teaserNoBtn) teaserNoBtn.disabled = true;

      OpeningGalaxy.startAudio();
      openingScreen.hidden = false;
      OpeningGalaxy.start();
      teaserScreen.classList.add('is-leaving');

      const hideDelay = prefersReducedMotion ? 80 : 560;
      window.setTimeout(() => {
        teaserScreen.hidden = true;
        if (openSurpriseBtn) openSurpriseBtn.focus();
      }, hideDelay);
    }

    function handleNoAttempt(event) {
      if (accepted) return;
      if (event) {
        event.preventDefault();
      }
      if (stepIndex < STEPS.length - 1) {
        stepIndex += 1;
        applyStep(stepIndex);
      }
      moveNoButtonAway();
    }

    function init() {
      buildConfetti();
      stepIndex = 0;
      accepted = false;
      isRunningAway = false;
      if (teaserYesBtn) teaserYesBtn.disabled = false;
      if (teaserNoBtn) {
        teaserNoBtn.disabled = false;
        teaserNoBtn.classList.remove('is-running');
        teaserNoBtn.style.left = '';
        teaserNoBtn.style.top = '';
        if (teaserActions && teaserNoBtn.parentElement !== teaserActions) {
          teaserActions.appendChild(teaserNoBtn);
        }
      }
      applyStep(0);
    }

    if (teaserYesBtn) {
      teaserYesBtn.addEventListener('click', proceedToOpening);
    }
    if (teaserNoBtn) {
      teaserNoBtn.addEventListener('click', handleNoAttempt);
      teaserNoBtn.addEventListener('mouseenter', () => {
        if (isRunningAway) handleNoAttempt();
      });
      teaserNoBtn.addEventListener(
        'touchstart',
        (event) => {
          if (isRunningAway) handleNoAttempt(event);
        },
        { passive: false }
      );
    }

    return { init };
  })();

  /* ------------------------------------------------------------------------
     4. OPENING SCREEN (3D GALAXY CANVAS, VIDEO PORTAL & SPARKLE BURST)
     ------------------------------------------------------------------------ */
  const OpeningGalaxy = (() => {
    const ctx = openingGalaxyCanvas ? openingGalaxyCanvas.getContext('2d') : null;
    const WISH_TEXTS = [
      'HAPPY BIRTHDAY 🎉',
      'L ove you💖',
      'Love you always💕',
      'Keep shining brighter ✨',
      'O nly you🫵',
      'E very day✨',
      'Stay cute always🤏',
      'V ery much',
      'Be happy always',
      'Always smile today ✨',
      'Wish you all the best',
      "You're so cute!",
      "I'm proud of you",
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = null;
    let running = false;
    let pointerX = 0;
    let pointerY = 0;
    let smoothTiltX = 0;
    let smoothTiltY = 0;

    const stars = Array.from({ length: 110 }, () => ({
      x: (Math.random() - 0.5) * 2.2,
      y: (Math.random() - 0.5) * 2.2,
      z: Math.random() * 1.6 + 0.2,
      size: Math.random() * 2 + 0.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.8 + Math.random() * 1.8,
      hue: Math.random() > 0.65 ? '#fbbf24' : Math.random() > 0.3 ? '#ff4da6' : '#ffffff',
    }));

    const wishItems = WISH_TEXTS.map((text, idx) => {
      const layer = idx % 3;
      const lane = (idx * 5) % WISH_TEXTS.length;
      const laneRatio = WISH_TEXTS.length > 1 ? lane / (WISH_TEXTS.length - 1) : 0.5;
      return {
        text,
        angle: (Math.PI * 2 * idx) / WISH_TEXTS.length,
        radiusFactor: 0.28 + layer * 0.09,
        yFactor: (laneRatio - 0.5) * 0.72,
        speed: 0.105,
        baseSize: 15 + (2 - layer) * 1.8,
        color: idx % 3 === 0 ? '#d81b60' : idx % 3 === 1 ? '#7a1c4b' : '#ec4899',
      };
    });

    const ringSparks = Array.from({ length: 24 }, (_, idx) => ({
      ring: idx % 3,
      angle: (Math.PI * 2 * idx) / 24,
      speed: 0.25 + (idx % 3) * 0.08,
      size: 2 + Math.random() * 2,
    }));

    function initMedia() {
      if (openingAudio) {
        openingAudio.loop = true;
        openingAudio.volume = CONFIG.audioVolume;
        openingAudio.addEventListener('ended', () => {
          if (!openingScreen || openingScreen.hidden || openingScreen.classList.contains('is-leaving')) return;
          openingAudio.currentTime = 0;
          openingAudio.play().catch(() => { });
        });
      }
    }

    function startAudio() {
      if (!openingAudio) return;
      if (openingScreen && openingScreen.classList.contains('is-leaving')) return;
      openingAudio.loop = true;
      openingAudio.volume = CONFIG.audioVolume;
      openingAudio.play().catch(() => {
        if (!openingScreen) return;
        const resumeOnGesture = (event) => {
          if (openSurpriseBtn && openSurpriseBtn.contains(event.target)) return;
          if (openingScreen.hidden || openingScreen.classList.contains('is-leaving')) return;
          openingAudio.play().catch(() => { });
        };
        openingScreen.addEventListener('pointerdown', resumeOnGesture, { once: true });
      });
    }

    function stopAudio() {
      if (!openingAudio) return;
      openingAudio.pause();
      openingAudio.currentTime = 0;
    }

    function startMedia() { }

    function stopMedia() {
      stopAudio();
    }

    function resize() {
      if (!openingGalaxyCanvas || !ctx) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      openingGalaxyCanvas.width = Math.floor(width * dpr);
      openingGalaxyCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawOrbitalRing(cx, cy, rx, ry, tiltAngle, alpha, lineWidth) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tiltAngle);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 20, 147, ${alpha})`;
      ctx.lineWidth = lineWidth;
      ctx.shadowColor = 'rgba(255, 105, 180, 0.55)';
      ctx.shadowBlur = 12;
      ctx.stroke();
      ctx.restore();
    }

    function renderFrame(timestamp) {
      if (!running || !ctx) return;
      const t = timestamp * 0.001;

      smoothTiltX += (pointerX - smoothTiltX) * 0.06;
      smoothTiltY += (pointerY - smoothTiltY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + smoothTiltX * 18;
      const cy = height * 0.5 + smoothTiltY * 14;
      const baseScale = Math.min(width, height) / 720;
      const responsiveScale = Math.max(0.7, Math.min(1.3, baseScale));

      // 1. Twinkling background stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const sx = width * 0.5 + s.x * width * 0.55 + smoothTiltX * (26 / s.z);
        const sy = height * 0.5 + s.y * height * 0.55 + smoothTiltY * (20 / s.z);
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));

        ctx.save();
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.hue;
        ctx.shadowColor = s.hue;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Large tilted 3D glowing pink orbital rings across the viewport
      const ringSpecs = [
        { rx: Math.max(210, width * 0.28), ry: Math.max(90, height * 0.16), rot: -0.22 + smoothTiltY * 0.08, alpha: 0.36, lw: 2.2 },
        { rx: Math.max(290, width * 0.38), ry: Math.max(140, height * 0.25), rot: 0.16 - smoothTiltY * 0.06, alpha: 0.26, lw: 1.8 },
        { rx: Math.max(370, width * 0.47), ry: Math.max(195, height * 0.34), rot: -0.1 + smoothTiltX * 0.05, alpha: 0.18, lw: 1.5 },
      ];

      ringSpecs.forEach((ring) => {
        drawOrbitalRing(cx, cy, ring.rx, ring.ry, ring.rot, ring.alpha, ring.lw);
      });

      // Orbiting ring sparks
      ringSparks.forEach((sp) => {
        const ring = ringSpecs[sp.ring];
        const a = sp.angle + t * sp.speed;
        const lx = Math.cos(a) * ring.rx;
        const ly = Math.sin(a) * ring.ry;
        const cosR = Math.cos(ring.rot);
        const sinR = Math.sin(ring.rot);
        const px = cx + lx * cosR - ly * sinR;
        const py = cy + lx * sinR + ly * cosR;

        ctx.save();
        ctx.fillStyle = '#ff4da6';
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(px, py, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 3. 3D orbiting wish texts with depth sorting
      const focal = 720;
      const maxOrbitRadius = Math.max(340, width * 0.48);
      const projected = wishItems.map((item) => {
        const a = item.angle + t * item.speed + smoothTiltX * 0.45;
        const r = item.radiusFactor * Math.max(760, width);
        const x3d = Math.cos(a) * r;
        const z3d = Math.sin(a) * r;
        const y3d = item.yFactor * Math.max(520, height) + Math.sin(a * 2 + t * 0.6) * 5 + smoothTiltY * 36;
        const scale = focal / (focal + z3d + 240);
        return {
          item,
          screenX: cx + x3d * scale,
          screenY: cy + y3d * scale,
          z: z3d,
          scale,
        };
      });

      projected.sort((a, b) => b.z - a.z);

      projected.forEach((p) => {
        const depthAlpha = Math.max(0.36, Math.min(0.98, 0.72 - p.z / (maxOrbitRadius * 1.35)));
        const fontSize = Math.max(11.5, p.item.baseSize * p.scale * (0.85 + 0.25 * responsiveScale));

        ctx.save();
        ctx.globalAlpha = depthAlpha;
        ctx.font = `600 ${fontSize.toFixed(1)}px Poppins, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = p.item.color;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.95)';
        ctx.shadowBlur = 12;
        ctx.fillText(p.item.text, p.screenX, p.screenY);
        ctx.restore();
      });

      animId = window.requestAnimationFrame(renderFrame);
    }

    function handlePointerMove(event) {
      if (!running) return;
      const clientX = event.touches ? event.touches[0].clientX : event.clientX;
      const clientY = event.touches ? event.touches[0].clientY : event.clientY;
      pointerX = (clientX / Math.max(1, width) - 0.5) * 2;
      pointerY = (clientY / Math.max(1, height) - 0.5) * 2;
    }

    initMedia();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });

    function start() {
      if (running) return;
      running = true;
      resize();
      startMedia();
      startAudio();
      if (!prefersReducedMotion && ctx) {
        animId = window.requestAnimationFrame(renderFrame);
      } else if (ctx) {
        renderFrame(0);
      }
    }

    function stop() {
      running = false;
      if (animId !== null) {
        window.cancelAnimationFrame(animId);
        animId = null;
      }
      stopMedia();
    }

    return { start, stop, startAudio, stopAudio };
  })();

  if (openingScreen && !openingScreen.hidden) {
    OpeningGalaxy.start();
  }

  function spawnTransitionSparkles(originX, originY) {
    if (!transitionSparkles || prefersReducedMotion) return;

    const count = 34;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'burst-sparkle';
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const distance = 70 + Math.random() * 220;
      const color = CONFIG.fireworkColors[i % CONFIG.fireworkColors.length];

      dot.style.left = `${originX}px`;
      dot.style.top = `${originY}px`;
      dot.style.background = color;
      dot.style.boxShadow = `0 0 12px ${color}`;
      dot.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
      dot.style.setProperty('--ty', `${Math.sin(angle) * distance}px`);
      fragment.appendChild(dot);
    }

    transitionSparkles.appendChild(fragment);
    window.setTimeout(() => {
      transitionSparkles.innerHTML = '';
    }, 1050);
  }

  function handleOpenSurprise() {
    if (!openingScreen || !mainWrapper) return;

    const rect = openSurpriseBtn.getBoundingClientRect();
    spawnTransitionSparkles(rect.left + rect.width / 2, rect.top + rect.height / 2);

    openingScreen.classList.add('is-leaving');
    openSurpriseBtn.disabled = true;

    OpeningGalaxy.stopAudio();
    MusicPlayer.play();

    const transitionDelay = prefersReducedMotion ? 50 : 680;
    window.setTimeout(() => {
      OpeningGalaxy.stop();
      openingScreen.hidden = true;
      mainWrapper.hidden = false;

      requestAnimationFrame(() => {
        mainWrapper.classList.add('is-visible');
      });

      startTypingMessage();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }, transitionDelay);
  }

  if (openSurpriseBtn) {
    openSurpriseBtn.addEventListener('click', handleOpenSurprise);
  }

  /* ------------------------------------------------------------------------
     5. TYPING TEXT ANIMATION FOR BIRTHDAY CARD
     ------------------------------------------------------------------------ */
  let typingTimerId = null;
  let typingCompleted = false;

  function splitGraphemes(text) {
    if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
      const segmenter = new Intl.Segmenter('id', { granularity: 'grapheme' });
      return Array.from(segmenter.segment(text), (seg) => seg.segment);
    }
    return Array.from(text);
  }

  function finishTypingImmediately() {
    if (typingTimerId !== null) {
      window.clearTimeout(typingTimerId);
      typingTimerId = null;
    }
    if (typedMessageEl) {
      typedMessageEl.textContent = CONFIG.birthdayMessage;
    }
    if (typingCursorEl) {
      typingCursorEl.classList.add('is-done');
    }
    if (skipTypingBtn) {
      skipTypingBtn.hidden = true;
    }
    typingCompleted = true;
  }

  function startTypingMessage() {
    if (!typedMessageEl || typingCompleted) return;

    if (prefersReducedMotion) {
      finishTypingImmediately();
      return;
    }

    const graphemes = splitGraphemes(CONFIG.birthdayMessage);
    let index = 0;
    typedMessageEl.textContent = '';

    function typeNext() {
      if (index >= graphemes.length) {
        finishTypingImmediately();
        return;
      }

      const char = graphemes[index];
      typedMessageEl.textContent += char;
      index += 1;

      const pause = char === '\n' ? 140 : char === '.' || char === '!' ? 95 : CONFIG.typingSpeedMs;
      typingTimerId = window.setTimeout(typeNext, pause);
    }

    typeNext();
  }

  if (skipTypingBtn) {
    skipTypingBtn.addEventListener('click', finishTypingImmediately);
  }

  /* ------------------------------------------------------------------------
     6. HAPPY BIRTHDAY MUSIC PLAYER (PLAYLIST + HTML5 AUDIO + MUSIC-BOX FALLBACK)
     ------------------------------------------------------------------------ */
  const MusicPlayer = (() => {
    let currentTrackIndex = 0;
    let currentTrackPlayCount = 0;
    let isPlaying = false;
    let usingFallback = false;
    let audioCtx = null;
    let melodyTimerId = null;
    let melodyStep = 0;

    if (audioEl) {
      audioEl.volume = CONFIG.audioVolume;
    }

    // Gentle Happy Birthday music-box melody fallback when MP3 is not available
    const MELODY_NOTES = [
      [392.0, 0.28], [392.0, 0.22], [440.0, 0.5], [392.0, 0.5], [523.25, 0.5], [493.88, 0.9],
      [392.0, 0.28], [392.0, 0.22], [440.0, 0.5], [392.0, 0.5], [587.33, 0.5], [523.25, 0.9],
      [392.0, 0.28], [392.0, 0.22], [783.99, 0.5], [659.25, 0.5], [523.25, 0.5], [493.88, 0.5], [440.0, 0.85],
      [698.46, 0.28], [698.46, 0.22], [659.25, 0.5], [523.25, 0.5], [587.33, 0.5], [523.25, 1.0],
    ];

    function getCurrentTrack() {
      return PLAYLIST[currentTrackIndex] || PLAYLIST[0];
    }

    function updateTrackUI() {
      const track = getCurrentTrack();
      if (musicTitle) musicTitle.textContent = track.title;
      if (ssMusicLabel) ssMusicLabel.textContent = track.title;
      trackPills.forEach((pill, idx) => {
        pill.classList.toggle('is-active', idx === currentTrackIndex);
      });
    }

    function setPlayingUI(active, statusMessage) {
      isPlaying = active;
      playMusicBtn.disabled = active;
      pauseMusicBtn.disabled = !active;
      musicDisc.classList.toggle('is-spinning', active);
      musicEqualizer.classList.toggle('is-playing', active);
      musicStatus.textContent = statusMessage;

      // Sync quick music controls inside the photo slideshow popup
      if (slideshowPlayBtn) slideshowPlayBtn.disabled = active;
      if (slideshowPauseBtn) slideshowPauseBtn.disabled = !active;
      if (ssMusicIcon) ssMusicIcon.classList.toggle('is-spinning', active);
    }

    function playSynthNote(freq, durationSec) {
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    }

    function scheduleNextNote() {
      if (!isPlaying || !usingFallback) return;
      const [freq, duration] = MELODY_NOTES[melodyStep % MELODY_NOTES.length];
      playSynthNote(freq, duration);
      melodyStep += 1;
      melodyTimerId = window.setTimeout(scheduleNextNote, duration * 1000);
    }

    function stopFallbackTimer() {
      if (melodyTimerId !== null) {
        window.clearTimeout(melodyTimerId);
        melodyTimerId = null;
      }
    }

    function startFallbackMelody() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        setPlayingUI(false, 'Pastikan file lagu tersedia di assets/music/ 🎵');
        if (musicHint) musicHint.hidden = false;
        return;
      }

      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => { });
      }

      usingFallback = true;
      if (musicHint) musicHint.hidden = false;
      setPlayingUI(true, 'Playing: Happy Birthday Chime (Music Box) 🎶');
      scheduleNextNote();
    }

    async function play() {
      if (isPlaying) return;

      const track = getCurrentTrack();
      updateTrackUI();

      if (audioEl.getAttribute('src') !== track.src) {
        audioEl.src = track.src;
      }

      try {
        usingFallback = false;
        stopFallbackTimer();
        audioEl.volume = CONFIG.audioVolume;
        await audioEl.play();
        if (musicHint) musicHint.hidden = true;
        setPlayingUI(true, `Now Playing: ${track.title} 🎵`);
      } catch (err) {
        if (err && err.name === 'NotAllowedError') {
          setPlayingUI(false, 'Tekan Play Music untuk memutar lagu 🎶');
          return;
        }
        startFallbackMelody();
      }
    }

    function pause() {
      if (!isPlaying) return;

      if (usingFallback) {
        stopFallbackTimer();
        setPlayingUI(false, 'Musik dijeda — tekan Play Music untuk melanjutkan 🎶');
        return;
      }

      audioEl.pause();
      setPlayingUI(false, 'Musik dijeda — tekan Play Music untuk melanjutkan 🎶');
    }

    function selectTrack(index, shouldAutoPlay = true) {
      if (index < 0 || index >= PLAYLIST.length) return;
      const wasPlaying = isPlaying;
      if (isPlaying) {
        pause();
      }
      currentTrackIndex = index;
      currentTrackPlayCount = 0;
      const track = getCurrentTrack();
      audioEl.src = track.src;
      audioEl.currentTime = 0;
      updateTrackUI();

      if (shouldAutoPlay || wasPlaying) {
        play();
      } else {
        setPlayingUI(false, `Dipilih: ${track.title} — tekan Play Music 🎶`);
      }
    }

    function nextTrack(shouldAutoPlay = true) {
      const nextIndex = (currentTrackIndex + 1) % PLAYLIST.length;
      selectTrack(nextIndex, shouldAutoPlay);
    }

    audioEl.addEventListener('ended', () => {
      const track = getCurrentTrack();
      const targetRepeats = track.repeatCount || 1;
      currentTrackPlayCount += 1;
      isPlaying = false;

      if (currentTrackPlayCount < targetRepeats) {
        audioEl.currentTime = 0;
        play();
      } else {
        nextTrack(true);
      }
    });

    updateTrackUI();

    return { play, pause, selectTrack, nextTrack };
  })();

  if (playMusicBtn) {
    playMusicBtn.addEventListener('click', MusicPlayer.play);
  }
  if (pauseMusicBtn) {
    pauseMusicBtn.addEventListener('click', MusicPlayer.pause);
  }
  if (nextMusicBtn) {
    nextMusicBtn.addEventListener('click', () => MusicPlayer.nextTrack(true));
  }
  if (slideshowPlayBtn) {
    slideshowPlayBtn.addEventListener('click', MusicPlayer.play);
  }
  if (slideshowPauseBtn) {
    slideshowPauseBtn.addEventListener('click', MusicPlayer.pause);
  }
  if (slideshowNextTrackBtn) {
    slideshowNextTrackBtn.addEventListener('click', () => MusicPlayer.nextTrack(true));
  }
  trackPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.dataset.trackIndex);
      if (!Number.isNaN(idx)) {
        MusicPlayer.selectTrack(idx, true);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. FIREWORKS CANVAS ENGINE (GPU-FRIENDLY GLOW SPRITES + DELTA TIME)
     ------------------------------------------------------------------------ */
  const Fireworks = (() => {
    const ctx = fireworksCanvas ? fireworksCanvas.getContext('2d') : null;
    let width = 0;
    let height = 0;
    let rockets = [];
    let particles = [];
    let animFrameId = null;
    let lastTimestamp = 0;
    let launchTimers = [];
    let wishHideTimer = null;

    // Pre-render soft radial glow sprites once per color to avoid expensive per-frame shadowBlur
    const glowSprites = new Map();
    const SPRITE_SIZE = 44;

    function getGlowSprite(color) {
      if (glowSprites.has(color)) return glowSprites.get(color);

      const offscreen = document.createElement('canvas');
      offscreen.width = SPRITE_SIZE;
      offscreen.height = SPRITE_SIZE;
      const octx = offscreen.getContext('2d');
      const half = SPRITE_SIZE / 2;

      const grad = octx.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.25, color);
      grad.addColorStop(0.55, `${color}88`);
      grad.addColorStop(1, `${color}00`);

      octx.fillStyle = grad;
      octx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
      glowSprites.set(color, offscreen);
      return offscreen;
    }

    // Warm up sprites immediately
    CONFIG.fireworkColors.forEach((c) => getGlowSprite(c));

    function resize() {
      if (!fireworksCanvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      fireworksCanvas.width = Math.floor(width * dpr);
      fireworksCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createExplosion(x, y, baseColor) {
      const isMobile = width < 640;
      const count = prefersReducedMotion ? 14 : isMobile ? 30 : 46;

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = (isMobile ? 2.4 : 3.0) + Math.random() * (isMobile ? 3.8 : 5.0);
        const color =
          Math.random() < 0.72
            ? baseColor
            : CONFIG.fireworkColors[Math.floor(Math.random() * CONFIG.fireworkColors.length)];

        particles.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.013 + Math.random() * 0.012,
          size: 12 + Math.random() * 12,
          color,
          sprite: getGlowSprite(color),
        });
      }
    }

    function launchRocket() {
      const x = width * (0.16 + Math.random() * 0.68);
      const targetY = height * (0.16 + Math.random() * 0.34);
      const color = CONFIG.fireworkColors[Math.floor(Math.random() * CONFIG.fireworkColors.length)];

      rockets.push({
        x,
        y: height + 10,
        prevX: x,
        prevY: height + 10,
        vx: (Math.random() - 0.5) * 1.8,
        vy: -(9.2 + Math.random() * 3.4),
        targetY,
        color,
        sprite: getGlowSprite(color),
      });
    }

    function tick(timestamp) {
      if (!ctx) return;

      if (!lastTimestamp) lastTimestamp = timestamp;
      const rawDt = timestamp - lastTimestamp;
      lastTimestamp = timestamp;
      // Normalize to 60fps step and clamp spikes so motion stays silky smooth
      const dt = Math.min(rawDt, 34) / 16.667;

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);

      // Update & draw rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.prevX = r.x;
        r.prevY = r.y;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 0.12 * dt;

        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(r.prevX, r.prevY);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.drawImage(r.sprite, r.x - 13, r.y - 13, 26, 26);

        if (r.y <= r.targetY || r.vy >= -1.2) {
          createExplosion(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // Update & draw explosion particles (swap-remove for zero GC pressure)
      const friction = Math.pow(0.974, dt);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.prevX = p.x;
        p.prevY = p.y;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= friction;
        p.vy = p.vy * friction + 0.068 * dt;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0) {
          particles[i] = particles[particles.length - 1];
          particles.pop();
          continue;
        }

        ctx.globalAlpha = p.alpha * 0.72;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.globalAlpha = p.alpha;
        const half = p.size * 0.5;
        ctx.drawImage(p.sprite, p.x - half, p.y - half, p.size, p.size);
      }

      ctx.globalAlpha = 1;

      if (rockets.length > 0 || particles.length > 0 || launchTimers.length > 0) {
        animFrameId = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        animFrameId = null;
        lastTimestamp = 0;
      }
    }

    function showWishBanner() {
      if (!wishOverlay) return;
      if (wishHideTimer !== null) {
        window.clearTimeout(wishHideTimer);
      }
      wishOverlay.hidden = false;
      requestAnimationFrame(() => {
        wishOverlay.classList.add('is-visible');
      });

      wishHideTimer = window.setTimeout(() => {
        wishOverlay.classList.remove('is-visible');
        window.setTimeout(() => {
          if (!wishOverlay.classList.contains('is-visible')) {
            wishOverlay.hidden = true;
          }
        }, 650);
      }, 5200);
    }

    function start() {
      if (!ctx) return;
      resize();

      // Clear any leftover scheduled bursts
      launchTimers.forEach((id) => window.clearTimeout(id));
      launchTimers = [];

      showWishBanner();

      const burstScheduleMs = prefersReducedMotion
        ? [0, 450, 950]
        : [0, 280, 620, 1000, 1450, 1950, 2500, 3100, 3750, 4400];

      burstScheduleMs.forEach((delay, idx) => {
        const timerId = window.setTimeout(() => {
          launchRocket();
          if (idx % 3 === 1 && !prefersReducedMotion) {
            launchRocket();
          }
          launchTimers = launchTimers.filter((id) => id !== timerId);
        }, delay);
        launchTimers.push(timerId);
      });

      if (animFrameId === null) {
        lastTimestamp = 0;
        animFrameId = window.requestAnimationFrame(tick);
      }
    }

    window.addEventListener('resize', resize);
    resize();

    return { start };
  })();

  /* ------------------------------------------------------------------------
     8. INTERACTIVE 3D GIFT BOX
     ------------------------------------------------------------------------ */
  let giftOpened = false;

  function spawnGiftSparkles() {
    if (!giftSparkles || prefersReducedMotion) return;
    giftSparkles.innerHTML = '';

    const fragment = document.createDocumentFragment();
    const count = 24;

    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'gift-sparkle-dot';
      const angle = (Math.PI * 2 * i) / count;
      const dist = 60 + Math.random() * 110;
      const color = CONFIG.fireworkColors[i % CONFIG.fireworkColors.length];

      dot.style.background = color;
      dot.style.boxShadow = `0 0 12px ${color}`;
      dot.style.setProperty('--sx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--sy', `${Math.sin(angle) * dist - 40}px`);
      fragment.appendChild(dot);
    }

    giftSparkles.appendChild(fragment);
  }

  function openGiftBox() {
    if (giftOpened || !giftBox3d || !openGiftBtn) return;
    giftOpened = true;

    openGiftBtn.disabled = true;
    openGiftBtn.textContent = 'Opening... ✨';

    // Step 1: Gentle shake
    giftBox3d.classList.add('is-shaking');

    const shakeDuration = prefersReducedMotion ? 50 : 480;
    window.setTimeout(() => {
      giftBox3d.classList.remove('is-shaking');
      // Step 2: Lid opens smoothly, light glows from inside, sparkles burst
      giftBox3d.classList.add('is-opened');
      if (giftGlow) giftGlow.classList.add('is-active');
      spawnGiftSparkles();

      if (giftInstruction) {
        giftInstruction.textContent = 'Yay! Kejutanmu sudah terbuka! 🎉';
      }
      openGiftBtn.textContent = 'Gift Opened 💝';

      // Step 3: Show surprise message, trigger fireworks, then launch auto photo slideshow popup
      window.setTimeout(() => {
        if (giftSurpriseMessage) {
          giftSurpriseMessage.hidden = false;
          requestAnimationFrame(() => {
            giftSurpriseMessage.classList.add('is-revealed');
          });
        }
        Fireworks.start();

        window.setTimeout(() => {
          PhotoSlideshow.openAndStart();
        }, prefersReducedMotion ? 200 : 2500);
      }, prefersReducedMotion ? 50 : 520);
    }, shakeDuration);
  }

  if (openGiftBtn) {
    openGiftBtn.addEventListener('click', openGiftBox);
  }

  if (giftBox3d) {
    giftBox3d.addEventListener('click', openGiftBox);
    giftBox3d.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openGiftBox();
      }
    });
  }

  if (replayFireworksBtn) {
    replayFireworksBtn.addEventListener('click', () => {
      Fireworks.start();
    });
  }

  if (openSlideshowBtn) {
    openSlideshowBtn.addEventListener('click', () => {
      PhotoSlideshow.openAndStart();
    });
  }

  /* ------------------------------------------------------------------------
     9. ROMANTIC AUTO PHOTO POP-UP SLIDESHOW
     ------------------------------------------------------------------------ */
  const PhotoSlideshow = (() => {
    let currentIndex = 0;
    let autoTimerId = null;
    let swapTimerId = null;
    let isOpen = false;
    let isFinished = false;

    function clearTimers() {
      if (autoTimerId !== null) {
        window.clearTimeout(autoTimerId);
        autoTimerId = null;
      }
      if (swapTimerId !== null) {
        window.clearTimeout(swapTimerId);
        swapTimerId = null;
      }
    }

    function getRandomTilt() {
      // Subtle random Polaroid tilt between -4.5deg and +4.5deg (non-zero)
      const sign = Math.random() < 0.5 ? -1 : 1;
      const angle = (1.4 + Math.random() * 3.1) * sign;
      return `${angle.toFixed(1)}deg`;
    }

    function buildDots() {
      if (!slideshowDots) return;
      slideshowDots.innerHTML = '';
      const fragment = document.createDocumentFragment();
      SLIDESHOW_PHOTOS.forEach((_, idx) => {
        const dot = document.createElement('span');
        dot.className = 'ss-dot';
        if (idx === currentIndex) dot.classList.add('is-active');
        fragment.appendChild(dot);
      });
      slideshowDots.appendChild(fragment);
    }

    function updateIndicators() {
      if (slideshowCounter) {
        slideshowCounter.textContent = isFinished
          ? 'Kenangan Telah Terabadikan ♡'
          : `${currentIndex + 1} / ${SLIDESHOW_PHOTOS.length}`;
      }
      if (slideshowDots) {
        const dots = slideshowDots.querySelectorAll('.ss-dot');
        dots.forEach((dot, idx) => {
          dot.classList.toggle('is-active', !isFinished && idx === currentIndex);
        });
      }
      if (slideshowPrevBtn) {
        slideshowPrevBtn.disabled = currentIndex === 0;
      }
    }

    function scheduleAutoAdvance() {
      clearTimers();
      if (!isOpen || isFinished) return;

      autoTimerId = window.setTimeout(() => {
        if (currentIndex < SLIDESHOW_PHOTOS.length - 1) {
          goToSlide(currentIndex + 1);
        } else {
          showEndingMessage();
        }
      }, CONFIG.slideshowIntervalMs);
    }

    function renderSlide(index, animateSwap) {
      if (!polaroidCard || !slideshowImg || !slideshowCaption) return;
      const item = SLIDESHOW_PHOTOS[index];
      if (!item) return;

      isFinished = false;
      if (polaroidViewport) polaroidViewport.hidden = false;
      if (slideshowControls) slideshowControls.hidden = false;
      if (slideshowEnding) slideshowEnding.hidden = true;

      const applyContent = () => {
        polaroidCard.style.setProperty('--polaroid-tilt', getRandomTilt());
        slideshowImg.onerror = () => {
          slideshowImg.onerror = null;
          slideshowImg.src = item.fallback;
          if (slideshowAssetHint) slideshowAssetHint.hidden = false;
        };
        slideshowImg.src = item.src;
        slideshowImg.alt = item.caption;
        slideshowCaption.textContent = item.caption;

        polaroidCard.classList.remove('is-leaving', 'is-entering');
        // Force reflow so the zoom-in + fade-in animation replays smoothly
        void polaroidCard.offsetWidth;
        polaroidCard.classList.add('is-entering');

        updateIndicators();
        scheduleAutoAdvance();
      };

      if (animateSwap && !prefersReducedMotion) {
        polaroidCard.classList.remove('is-entering');
        polaroidCard.classList.add('is-leaving');
        swapTimerId = window.setTimeout(applyContent, 240);
      } else {
        applyContent();
      }
    }

    function goToSlide(nextIndex) {
      if (nextIndex < 0 || nextIndex >= SLIDESHOW_PHOTOS.length) return;
      clearTimers();
      currentIndex = nextIndex;
      renderSlide(currentIndex, true);
    }

    function showEndingMessage() {
      clearTimers();
      isFinished = true;
      if (polaroidViewport) polaroidViewport.hidden = true;
      if (slideshowControls) slideshowControls.hidden = true;
      if (slideshowEnding) slideshowEnding.hidden = false;
      updateIndicators();
    }

    function openAndStart() {
      if (!slideshowModal || SLIDESHOW_PHOTOS.length === 0) return;

      clearTimers();
      isOpen = true;
      isFinished = false;
      currentIndex = 0;

      buildDots();
      slideshowModal.hidden = false;
      requestAnimationFrame(() => {
        slideshowModal.classList.add('is-open');
      });

      renderSlide(0, false);
      if (slideshowCloseBtn) slideshowCloseBtn.focus();
    }

    function close() {
      if (!slideshowModal || !isOpen) return;
      clearTimers();
      isOpen = false;
      slideshowModal.classList.remove('is-open');

      window.setTimeout(() => {
        if (!isOpen) {
          slideshowModal.hidden = true;
        }
      }, prefersReducedMotion ? 10 : 380);
    }

    function replay() {
      clearTimers();
      isFinished = false;
      currentIndex = 0;
      renderSlide(0, false);
    }

    return {
      openAndStart,
      close,
      replay,
      prev: () => goToSlide(currentIndex - 1),
      next: () => {
        if (currentIndex < SLIDESHOW_PHOTOS.length - 1) {
          goToSlide(currentIndex + 1);
        } else {
          showEndingMessage();
        }
      },
      isOpen: () => isOpen,
    };
  })();

  if (slideshowPrevBtn) {
    slideshowPrevBtn.addEventListener('click', PhotoSlideshow.prev);
  }
  if (slideshowNextBtn) {
    slideshowNextBtn.addEventListener('click', PhotoSlideshow.next);
  }
  if (slideshowReplayBtn) {
    slideshowReplayBtn.addEventListener('click', PhotoSlideshow.replay);
  }
  if (slideshowReplayInlineBtn) {
    slideshowReplayInlineBtn.addEventListener('click', PhotoSlideshow.replay);
  }
  if (slideshowCloseBtn) {
    slideshowCloseBtn.addEventListener('click', PhotoSlideshow.close);
  }
  if (slideshowEndingCloseBtn) {
    slideshowEndingCloseBtn.addEventListener('click', PhotoSlideshow.close);
  }
  if (slideshowBackdrop) {
    slideshowBackdrop.addEventListener('click', PhotoSlideshow.close);
  }

  /* ------------------------------------------------------------------------
     10. MEMORY GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  let lastFocusedCard = null;

  function openLightbox(card) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    const img = card.querySelector('img');
    if (!img) return;

    lastFocusedCard = card;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = card.dataset.caption || img.alt;
    lightbox.hidden = false;
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    if (lastFocusedCard) {
      lastFocusedCard.focus();
      lastFocusedCard = null;
    }
  }

  memoryCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener('click', closeLightbox);
  }
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (PhotoSlideshow.isOpen()) {
      PhotoSlideshow.close();
      return;
    }
    if (lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });
});
