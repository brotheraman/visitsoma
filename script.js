/* ============================================
   EXPLORE ETHIOPIA – SOMALI REGION
   script.js  |  Developed by Amanuel Desta
   © 2025 Ogaden Gaar · All Rights Reserved
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initTheme();
  initSlideshow();
  initQuiz();
  initHamburger();
  initScrollEffect();
  initGalleryLightbox();
  generateSlideDots();
});

/* =============================================
   NAVIGATION
   ============================================= */
const sections = ['home','culture','clothing','food','music','places','gallery','quiz','about'];

function navigateTo(name) {
  if (!sections.includes(name)) return;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('section-' + name);
  if (target) {
    target.classList.add('active');
    target.style.animation = 'none';
    target.offsetHeight;
    target.style.animation = 'sectionReveal 0.5s ease';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  document.querySelectorAll('.nav-link').forEach(l => l.classList.toggle('active', l.dataset.section === name));
  document.getElementById('navLinks').classList.remove('open');
  setTimeout(initAOS, 150);
}
window.navigateTo = navigateTo;

function initNav() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => { e.preventDefault(); navigateTo(link.dataset.section); });
  });
  addStyle(`@keyframes sectionReveal{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}`);
}

function initScrollEffect() {
  const nb = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nb.style.background = window.scrollY > 60 ? 'rgba(13,13,15,0.97)' : '';
  }, { passive: true });
}

/* =============================================
   HAMBURGER
   ============================================= */
function initHamburger() {
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });
}

/* =============================================
   THEME
   ============================================= */
function initTheme() {
  const btn = document.getElementById('themeToggle');
  applyTheme(localStorage.getItem('eth-theme') || 'dark');
  btn.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });
}
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  document.getElementById('themeToggle').textContent = t === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('eth-theme', t);
}

/* =============================================
   BACKGROUND MUSIC (Arabian Nights)
   ============================================= */
const bgMusic = document.getElementById('bgMusic');
let bgPlaying = false;

document.getElementById('audioBtn').addEventListener('click', toggleBgMusic);
function toggleBgMusic() {
  const icon = document.querySelector('.audio-icon');
  if (bgPlaying) {
    bgMusic.pause(); icon.textContent = '🔇'; bgPlaying = false;
  } else {
    bgMusic.volume = 0.2;
    bgMusic.play().catch(() => {});
    icon.textContent = '🔊'; bgPlaying = true;
  }
}
window.toggleBgMusic = toggleBgMusic;

/* =============================================
   MUSIC SECTION PLAYER
   Four local tracks
   ============================================= */
const tracks = [
  { file: 'audio/DHANTO BEAT - SOMALI DHANTO.mp3',       name: 'Dhaanto Beat',                artist: 'Somali Traditional' },
  { file: 'audio/Best Wild Africa Music, African Traditional Music Instrumental Amazing.mp3', name: 'Wild Africa Music',  artist: 'African Traditional' },
  { file: 'audio/The best Somali Singer.mp3',              name: 'Best Somali Singer',           artist: 'Somali Traditional' },
  { file: 'audio/Arabian Nights Instrumental but my favorite part is looped  Arabian Nights Desert Vibes version.mp3', name: 'Arabian Nights', artist: 'Desert Vibes' }
];

const musicPlayer = document.getElementById('musicPlayer');
let currentTrack = 0;
let mpPlaying = false;
let mpInterval = null;

function playTrack(idx) {
  currentTrack = idx;
  const t = tracks[idx];
  musicPlayer.src = t.file;
  document.getElementById('trackName').textContent = t.name;
  document.querySelector('.track-artist').textContent = t.artist;
  document.querySelectorAll('.track-item').forEach((el, i) => el.classList.toggle('active', i === idx));
  if (mpPlaying) {
    musicPlayer.play().catch(() => {});
  }
}
window.playTrack = playTrack;

function toggleMusicPlayer() {
  const btn = document.getElementById('musicPlayBtn');
  const disc = document.getElementById('audioDisc');
  const fill = document.getElementById('audioFill');
  const timeEl = document.getElementById('audioTimeEl');

  if (mpPlaying) {
    musicPlayer.pause();
    btn.textContent = '▶ Play';
    disc.classList.remove('spinning');
    clearInterval(mpInterval);
    mpPlaying = false;
  } else {
    if (!musicPlayer.src || musicPlayer.src === window.location.href) {
      musicPlayer.src = tracks[currentTrack].file;
    }
    musicPlayer.volume = 0.7;
    musicPlayer.play().catch(() => {});
    btn.textContent = '⏸ Pause';
    disc.classList.add('spinning');
    mpPlaying = true;

    clearInterval(mpInterval);
    mpInterval = setInterval(() => {
      if (musicPlayer.duration) {
        const pct = (musicPlayer.currentTime / musicPlayer.duration) * 100;
        fill.style.width = pct + '%';
        const m = Math.floor(musicPlayer.currentTime / 60);
        const s = Math.floor(musicPlayer.currentTime % 60);
        timeEl.textContent = `${m}:${s.toString().padStart(2,'0')}`;
      }
    }, 500);
  }
}
window.toggleMusicPlayer = toggleMusicPlayer;

/* =============================================
   SLIDESHOW (Clothing)
   ============================================= */
let currentSlide = 0;
let slideshowTimer = null;

function generateSlideDots() {
  const slides = document.querySelectorAll('.slide');
  const container = document.getElementById('slideDots');
  if (!container) return;
  container.innerHTML = '';
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => { resetTimer(); goToSlide(i); });
    container.appendChild(dot);
  });
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const total = slides.length;
  if (idx < 0) idx = total - 1;
  if (idx >= total) idx = 0;
  slides[currentSlide].classList.remove('active');
  dots[currentSlide]?.classList.remove('active');
  currentSlide = idx;
  slides[currentSlide].classList.add('active');
  dots[currentSlide]?.classList.add('active');
}

function resetTimer() {
  clearInterval(slideshowTimer);
  slideshowTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
}

function initSlideshow() {
  const slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  slideshowTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
  document.getElementById('prevSlide')?.addEventListener('click', () => { resetTimer(); goToSlide(currentSlide - 1); });
  document.getElementById('nextSlide')?.addEventListener('click', () => { resetTimer(); goToSlide(currentSlide + 1); });
}

/* =============================================
   GALLERY LIGHTBOX
   ============================================= */
const galleryImages = [
  { src: 'images/ogaden.jpg',                              cap: 'The Ogaden — Eastern Ethiopia' },
  { src: 'images/cultural gathering.jpg',                  cap: 'Cultural Gathering' },
  { src: 'images/Dhaanto.jpeg',                            cap: 'Dhaanto Dance' },
  { src: 'images/jijiga city.jpg',                         cap: 'Jigjiga City — Somali Region Capital' },
  { src: 'images/Somali dirac dress colorful.jpg',         cap: 'Somali Dirac Dress' },
  { src: 'images/Somali nomads camels Ethiopia.jpg',       cap: 'Nomadic Life — Ogaden' },
  { src: 'images/Somali traditional wedding Ethiopia.jpg', cap: 'Traditional Somali Wedding' },
  { src: 'images/Somali-Anjero-1.jpg',                     cap: 'Canjeero (Anjero) — Somali Flatbread' },
  { src: 'images/suqaar.png',                              cap: 'Suqaar — Spiced Meat Dish' },
  { src: 'images/spiced rice.webp',                        cap: 'Bariis Iskukaris — Spiced Rice' },
  { src: 'images/somali-shaah-spiced-tea.jpg',             cap: 'Shaah — Spiced Somali Tea' },
  { src: 'images/camel milk.webp',                         cap: 'Caano Geel — Camel Milk' },
  { src: 'images/somali men kamis.jpg',                    cap: "Men's Traditional Khamiis" },
  { src: 'images/somlia gold.jpg',                         cap: 'Traditional Somali Gold Jewelry' },
  { src: 'images/shinile.jpg',                             cap: 'Shinile Zone — Scenic Landscapes' },
  { src: 'images/Dhagaxbuur_Mosque.jpg',                   cap: 'Dhagaxbuur (Degehabur) Mosque' },
  { src: 'images/poats.jpg',                               cap: 'Somali Oral Poets — Maanso' },
  { src: 'images/scurf.avif',                              cap: 'Traditional Shash (Headscarf)' }
];

let lbIndex = 0;

function openLightbox(idx) {
  lbIndex = idx;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  img.src = galleryImages[idx].src;
  img.alt = galleryImages[idx].cap;
  cap.textContent = galleryImages[idx].cap;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
window.openLightbox = openLightbox;

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
window.closeLightbox = closeLightbox;

function lightboxNav(dir) {
  lbIndex = (lbIndex + dir + galleryImages.length) % galleryImages.length;
  openLightbox(lbIndex);
}
window.lightboxNav = lightboxNav;

function initGalleryLightbox() {
  // Keyboard navigation
  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') lightboxNav(1);
    if (e.key === 'ArrowLeft') lightboxNav(-1);
  });
}

/* =============================================
   QUIZ
   ============================================= */
const quizQuestions = [
  { question: "What is the capital city of Ethiopia's Somali Region?",
    options: ['Harar','Jigjiga','Kebri Dehar','Dire Dawa'], answer: 1,
    explanation: "Jigjiga is the capital and largest city of the Somali Region in Ethiopia." },
  { question: "What is 'Canjeero' (also called Anjero)?",
    options: ['A spiced rice dish','A traditional garment','A spongy fermented flatbread','A style of Somali poetry'], answer: 2,
    explanation: "Canjeero is a spongy, fermented flatbread made from sorghum or corn flour — the staple food of the Somali Region." },
  { question: "What is 'Dhaanto'?",
    options: ['A type of Somali soup','An energetic traditional Somali dance','A traditional garment worn by women','An ancient oral law system'], answer: 1,
    explanation: "Dhaanto is the most iconic Somali folk dance from the Ogaden, performed at celebrations with rhythmic drumming." },
  { question: "What is 'Xeer' in Somali culture?",
    options: ['A traditional type of music','A form of written literature','An ancient customary law system','A spice blend used in cooking'], answer: 2,
    explanation: "Xeer is an ancient oral customary law system used to govern conflict resolution and social obligations in Somali communities." },
  { question: "Which traditional garment is a long flowing dress worn by Somali women?",
    options: ['Macawiis','Khamiis','Dirac','Shash'], answer: 2,
    explanation: "The Dirac is a long, flowing dress worn by Somali women, often in vibrant colors like electric blue or deep crimson." },
  { question: "What is 'Bariis Iskukaris'?",
    options: ['A fermented camel milk drink','A fragrant spiced rice dish','A type of Somali drumming style','A traditional nomadic tent'], answer: 1,
    explanation: "Bariis Iskukaris is fragrant spiced rice cooked with caramelized onions, banana, and xawaash spices — served at celebrations." },
  { question: "Which river runs through the historic town of Kebri Dehar?",
    options: ['Blue Nile','Awash River','Fafen River','Jubba River'], answer: 2,
    explanation: "Kebri Dehar is situated along the Fafen River in the Ogaden lowlands of the Somali Region." }
];

let quizSet = [], qIndex = 0, score = 0, userAnswers = [], answered = false;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz() {
  quizSet = shuffle(quizQuestions);
  qIndex = 0; score = 0; userAnswers = []; answered = false;
  document.getElementById('totalQ').textContent = quizSet.length;
  document.getElementById('quizIntro').style.display = 'none';
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizGame').style.display = 'block';
  renderQuestion();
}
window.startQuiz = startQuiz;

function renderQuestion() {
  answered = false;
  const q = quizSet[qIndex];
  const pct = (qIndex / quizSet.length) * 100;
  document.getElementById('quizProgressFill').style.width = pct + '%';
  document.getElementById('currentQ').textContent = qIndex + 1;
  document.getElementById('qNum').textContent = `Q${qIndex + 1}`;
  document.getElementById('quizQuestion').textContent = q.question;
  const optEl = document.getElementById('quizOptions');
  optEl.innerHTML = '';
  const letters = ['A','B','C','D'];
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(i, btn));
    optEl.appendChild(btn);
  });
  const fb = document.getElementById('quizFeedback');
  fb.className = 'quiz-feedback'; fb.style.display = 'none';
  document.getElementById('nextBtn').style.display = 'none';
}

function selectAnswer(idx, btn) {
  if (answered) return;
  answered = true;
  const q = quizSet[qIndex];
  const isCorrect = idx === q.answer;
  if (isCorrect) score++;
  userAnswers.push({ question: q.question, correct: isCorrect });
  document.querySelectorAll('.quiz-option').forEach((o, i) => {
    o.disabled = true;
    if (i === q.answer) o.classList.add('correct');
    else if (i === idx && !isCorrect) o.classList.add('wrong');
  });
  const fb = document.getElementById('quizFeedback');
  fb.style.display = 'block';
  fb.className = 'quiz-feedback show ' + (isCorrect ? 'correct-fb' : 'wrong-fb');
  fb.textContent = (isCorrect ? '✅ Correct! ' : '❌ Not quite. ') + q.explanation;
  const nb = document.getElementById('nextBtn');
  nb.style.display = 'inline-flex';
  nb.textContent = qIndex < quizSet.length - 1 ? 'Next Question →' : 'See Results 🏆';
}

function nextQuestion() {
  qIndex++;
  if (qIndex < quizSet.length) renderQuestion();
  else showResults();
}
window.nextQuestion = nextQuestion;

function showResults() {
  document.getElementById('quizGame').style.display = 'none';
  document.getElementById('quizResult').style.display = 'block';
  const total = quizSet.length;
  const pct = score / total;
  document.getElementById('scoreNum').textContent = score;
  document.querySelector('.result-of').textContent = `/${total}`;
  document.getElementById('quizProgressFill').style.width = '100%';
  let icon, title, msg;
  if (pct === 1)        { icon='🏆'; title='Perfect Score!';   msg="Outstanding! You are a true expert on Somali Region culture."; }
  else if (pct >= 0.8)  { icon='🌟'; title='Excellent!';        msg="Brilliant! You know the Somali Region very well."; }
  else if (pct >= 0.6)  { icon='👏'; title='Well Done!';        msg="Great effort! Explore the sections to learn even more."; }
  else if (pct >= 0.4)  { icon='📚'; title='Good Try!';         msg="Keep exploring! Revisit the culture and food sections."; }
  else                  { icon='🌱'; title='Keep Exploring!';   msg="Everyone starts somewhere! Dive in and come back to ace this quiz."; }
  document.getElementById('resultIcon').textContent = icon;
  document.getElementById('resultTitle').textContent = title;
  document.getElementById('resultMessage').textContent = msg;
  const bd = document.getElementById('resultBreakdown');
  bd.innerHTML = '<h4 style="margin-bottom:.75rem;font-family:Playfair Display,serif;color:var(--text-primary)">Your Answers</h4>';
  userAnswers.forEach((a, i) => {
    const item = document.createElement('div');
    item.className = 'breakdown-item';
    item.innerHTML = `<span class="breakdown-icon">${a.correct ? '✅' : '❌'}</span><span class="breakdown-text"><strong>Q${i+1}:</strong> ${a.question}</span>`;
    bd.appendChild(item);
  });
}

function restartQuiz() {
  document.getElementById('quizResult').style.display = 'none';
  document.getElementById('quizIntro').style.display = 'block';
}
window.restartQuiz = restartQuiz;

function initQuiz() {} // hooks already set via window.*

/* =============================================
   AOS – Scroll Animations
   ============================================= */
function initAOS() {
  const els = document.querySelectorAll('[data-aos]:not(.aos-visible)');
  if (!els.length) return;
  addStyle(`[data-aos]{opacity:0;transform:translateY(24px);transition:opacity .6s ease,transform .6s ease;transition-delay:var(--delay,0s);}[data-aos].aos-visible{opacity:1;transform:translateY(0);}`);
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('aos-visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}
setTimeout(initAOS, 120);

/* =============================================
   UTILITY
   ============================================= */
function addStyle(css) {
  const s = document.createElement('style');
  s.textContent = css;
  document.head.appendChild(s);
}
