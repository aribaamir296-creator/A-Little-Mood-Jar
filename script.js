/**
 * A LITTLE MOOD JAR — JAVASCRIPT LOGIC
 * A cozy, gentle mood-based quote generator.
 * Written with clean, beginner-friendly code.
 */

// ==========================================================================
// 1. QUOTES DATABASE
// Curated, heartwarming messages categorized by mood.
// ==========================================================================
const quotesData = {
  happy: [
    "Let yourself enjoy the good moments without waiting for the other shoe to drop.",
    "Joy looks so beautiful on you. Hold onto this warmth.",
    "Your smile brings a quiet little light to everyone around you.",
    "Celebrate how far you have come and all the small wonders along the way.",
    "Happiness isn't always big and loud; sometimes it's soft, warm tea and a quiet heart.",
    "Soak in this sunshine. You are allowed to feel light and free.",
    "Keep this feeling tucked in your pocket for cloudy days.",
    "Today is a gentle reminder that lovely things happen all the time.",
    "Your heart is full today—let that happiness ripple outward.",
    "May this pleasant warmth stay with you all through the evening."
  ],

  calm: [
    "There is no need to rush what is meant to grow in its own time.",
    "Breathe in peace, breathe out hurry. You are right where you need to be.",
    "Still water reflects the sky best. Give your mind room to be quiet.",
    "You don't have to carry everything all at once. Just this present moment.",
    "Peace begins the moment you decide not to let another thing disturb your spirit.",
    "Listen to the quiet around you. It has so much gentle comfort to offer.",
    "Soft days are productive too. Stillness is a form of deep healing.",
    "Let your shoulders drop. Unclench your jaw. You are safe in this moment.",
    "Like the trees through winter, you can simply exist and be enough.",
    "Everything will unfold as it should. Trust your gentle pace."
  ],

  tired: [
    "Rest is not falling behind. It is part of moving forward.",
    "You have been strong for a very long time. It is okay to put the heavy bags down.",
    "It is completely okay to do nothing today except breathe and be gentle with yourself.",
    "Your worth is not measured by how much you can endure without breaking.",
    "Close your eyes for a little while. Tomorrow will greet you with a fresh start.",
    "Give yourself permission to pause. The world will wait for you.",
    "Fatigue is your body's kind way of asking for some tenderness.",
    "You do not need to finish everything right now. Sleep, soften, restore.",
    "Even the moon waxes and wanes. It is natural to have quiet, dim days.",
    "Be proud of yourself for making it through today, even on low battery."
  ],

  motivated: [
    "Small steps still move you forward. Keep going at your own pace.",
    "You don't have to see the whole staircase, just take the next honest step.",
    "Believe in the quiet strength you have built through every challenge.",
    "Great things take time, patience, and a brave little heart that keeps showing up.",
    "Your efforts, no matter how small they seem today, are planting seeds.",
    "You are capable of far more than your doubts whisper to you.",
    "The secret to getting ahead is simply getting started with what you have.",
    "Be stubborn about your dreams, but gentle with yourself along the way.",
    "Every master was once a beginner who refused to give up on their quiet spark.",
    "You have what it takes. Take a deep breath and take that first step."
  ],

  sad: [
    "You don't have to be okay every moment. It is okay to just feel what you feel.",
    "Tears are not a sign of weakness; they are proof that you care deeply.",
    "Be extra kind to yourself today. Wrap your heart in warmth and patience.",
    "This heavy feeling is a cloud passing through, not the permanent weather of your life.",
    "You are not alone, even when the silence feels heavy and quiet.",
    "It is okay if all you did today was make it through. That was enough.",
    "Healing is not a straight line. Give yourself grace on the harder turns.",
    "Your heart is resilient, even when it feels tender and bruised.",
    "One day at a time. One hour at a time. One breath at a time.",
    "There is still so much sweetness waiting for you in the chapters ahead."
  ]
};

// Mood color tokens for active badge styling
const moodColorTokens = {
  happy: {
    name: 'Happy',
    color: 'var(--mood-happy-main)',
    bg: 'var(--mood-happy-bg)',
    border: 'var(--mood-happy-border)'
  },
  calm: {
    name: 'Calm',
    color: 'var(--mood-calm-main)',
    bg: 'var(--mood-calm-bg)',
    border: 'var(--mood-calm-border)'
  },
  tired: {
    name: 'Tired',
    color: 'var(--mood-tired-main)',
    bg: 'var(--mood-tired-bg)',
    border: 'var(--mood-tired-border)'
  },
  motivated: {
    name: 'Motivated',
    color: 'var(--mood-motivated-main)',
    bg: 'var(--mood-motivated-bg)',
    border: 'var(--mood-motivated-border)'
  },
  sad: {
    name: 'Sad',
    color: 'var(--mood-sad-main)',
    bg: 'var(--mood-sad-bg)',
    border: 'var(--mood-sad-border)'
  }
};

// ==========================================================================
// 2. DOM ELEMENTS
// ==========================================================================
const moodButtons = document.querySelectorAll('.mood-btn');
const quoteInitialState = document.getElementById('quoteInitialState');
const quoteCardContent = document.getElementById('quoteCardContent');
const quoteText = document.getElementById('quoteText');
const badgeMoodName = document.getElementById('badgeMoodName');
const selectedMoodBadge = document.getElementById('selectedMoodBadge');
const anotherHeartBtn = document.getElementById('anotherHeartBtn');
const jarWrapper = document.getElementById('jarWrapper');
const jarHeartsContainer = document.getElementById('jarHeartsContainer');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeToggleText = document.getElementById('themeToggleText');

// ==========================================================================
// 3. APPLICATION STATE
// ==========================================================================
let currentMood = null;
const lastQuoteIndexByMood = {
  happy: -1,
  calm: -1,
  tired: -1,
  motivated: -1,
  sad: -1
};

// ==========================================================================
// 4. FLOATING HEARTS IN JAR
// Generates soft pastel hearts floating inside the glass jar.
// ==========================================================================
const heartColors = [
  'var(--mood-happy-main)',
  'var(--mood-calm-main)',
  'var(--mood-tired-main)',
  'var(--mood-motivated-main)',
  'var(--mood-sad-main)'
];

function initJarHearts() {
  if (!jarHeartsContainer) return;
  jarHeartsContainer.innerHTML = '';

  const totalHearts = 18;

  for (let i = 0; i < totalHearts; i++) {
    const heart = document.createElement('span');
    heart.classList.add('floating-heart');
    heart.textContent = '♥';

    // Randomize initial positions within jar boundaries
    const leftPercent = 12 + Math.random() * 70; // 12% to 82%
    const bottomPercent = 10 + Math.random() * 75; // 10% to 85%

    // Randomize visual properties
    const size = 0.85 + Math.random() * 0.55; // 0.85rem to 1.4rem
    const duration = 3.5 + Math.random() * 3.5; // 3.5s to 7s
    const delay = -(Math.random() * 5); // negative delay so animations start immediately
    const color = heartColors[i % heartColors.length];
    const opacity = 0.65 + Math.random() * 0.35;

    // Randomize drift parameters
    const driftX = -10 + Math.random() * 20;
    const driftXEnd = -12 + Math.random() * 24;
    const rotStart = -15 + Math.random() * 30;
    const rotMid = -20 + Math.random() * 40;
    const rotEnd = -25 + Math.random() * 50;

    // Apply styles & custom CSS properties
    heart.style.left = `${leftPercent}%`;
    heart.style.bottom = `${bottomPercent}%`;
    heart.style.fontSize = `${size}rem`;
    heart.style.color = color;
    heart.style.opacity = opacity;
    heart.style.setProperty('--duration', `${duration}s`);
    heart.style.setProperty('--delay', `${delay}s`);
    heart.style.setProperty('--drift-x', `${driftX}px`);
    heart.style.setProperty('--drift-x-end', `${driftXEnd}px`);
    heart.style.setProperty('--rot-start', `${rotStart}deg`);
    heart.style.setProperty('--rot-mid', `${rotMid}deg`);
    heart.style.setProperty('--rot-end', `${rotEnd}deg`);

    jarHeartsContainer.appendChild(heart);
  }
}

/**
 * Triggers a flutter animation for hearts inside the jar
 */
function animateJarHearts() {
  if (!jarWrapper) return;
  jarWrapper.classList.remove('jar-fluttering');
  // Force browser reflow to restart CSS animation
  void jarWrapper.offsetWidth;
  jarWrapper.classList.add('jar-fluttering');

  setTimeout(() => {
    jarWrapper.classList.remove('jar-fluttering');
  }, 800);
}

// ==========================================================================
// 5. QUOTE GENERATION & DISPLAY
// ==========================================================================
/**
 * Picks a quote from the given mood array, ensuring no immediate repetition.
 */
function getRandomQuote(mood) {
  const quotesList = quotesData[mood];
  if (!quotesList || quotesList.length === 0) return '';

  if (quotesList.length === 1) return quotesList[0];

  let randomIndex;
  const lastIndex = lastQuoteIndexByMood[mood];

  do {
    randomIndex = Math.floor(Math.random() * quotesList.length);
  } while (randomIndex === lastIndex);

  lastQuoteIndexByMood[mood] = randomIndex;
  return quotesList[randomIndex];
}

/**
 * Updates the UI with the selected mood's quote.
 */
function displayQuote(mood, isNewSelection = false) {
  const quote = getRandomQuote(mood);
  const moodToken = moodColorTokens[mood];

  if (!moodToken || !quote) return;

  // Animate the jar hearts
  animateJarHearts();

  // Set CSS variables for active mood accent coloring
  document.documentElement.style.setProperty('--active-mood-color', moodToken.color);
  document.documentElement.style.setProperty('--active-mood-bg', moodToken.bg);
  document.documentElement.style.setProperty('--active-mood-border', moodToken.border);

  // Update badge label
  badgeMoodName.textContent = moodToken.name;

  if (isNewSelection) {
    // Transition from initial state to quote card
    quoteInitialState.style.display = 'none';
    quoteCardContent.classList.remove('hidden');
    quoteText.textContent = quote;
  } else {
    // Gentle crossfade for "Another Heart" clicks
    quoteCardContent.classList.add('fade-out');
    setTimeout(() => {
      quoteText.textContent = quote;
      quoteCardContent.classList.remove('fade-out');
    }, 200);
  }
}

/**
 * Sets the active mood button and triggers quote display.
 */
function selectMood(mood) {
  currentMood = mood;

  // Highlight active button and deactivate others
  moodButtons.forEach(btn => {
    if (btn.dataset.mood === mood) {
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-pressed', 'false');
    }
  });

  // Display the quote
  const isFirstSelection = quoteCardContent.classList.contains('hidden');
  displayQuote(mood, isFirstSelection);
}

// ==========================================================================
// 6. THEME TOGGLING (DARK / LIGHT MODE)
// ==========================================================================
const THEME_STORAGE_KEY = 'a_little_mood_jar_theme';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);

  if (themeToggleText) {
    themeToggleText.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    applyTheme(savedTheme);
  } else {
    // Default to light theme as specified in the journal aesthetic
    applyTheme('light');
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  applyTheme(newTheme);
}

// ==========================================================================
// 7. EVENT LISTENERS & INITIALIZATION
// ==========================================================================
function initEventListeners() {
  // Mood Buttons Click
  moodButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mood = btn.dataset.mood;
      if (mood) {
        selectMood(mood);
      }
    });
  });

  // "Another Heart ♥" Button Click
  if (anotherHeartBtn) {
    anotherHeartBtn.addEventListener('click', () => {
      if (currentMood) {
        displayQuote(currentMood, false);
      }
    });
  }

  // Jar Wrapper Click (Playful Interaction)
  if (jarWrapper) {
    jarWrapper.addEventListener('click', () => {
      animateJarHearts();
    });
  }

  // Theme Toggle Button Click
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initJarHearts();
  initTheme();
  initEventListeners();
});
