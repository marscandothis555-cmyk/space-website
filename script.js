const skyButton = document.getElementById('skyButton');
const skyResult = document.getElementById('skyResult');
const quoteText = document.getElementById('quoteText');
const themeToggle = document.getElementById('themeToggle');

const skyObjects = [
  'Venus: visible near sunset and bright in the west.',
  'Mars: find the red planet low in the south after dusk.',
  'Jupiter: the brightest planet after the Moon on clear nights.',
  'Saturn: seek the ringed planet with binoculars or a small telescope.',
  'The Orion Nebula: a glowing star nursery in Orion’s sword.',
  'The Pleiades: a small cluster of blue stars in Taurus.',
];

const quotes = [
  'The cosmos is within us. We are made of star-stuff. — Carl Sagan',
  'Across the sea of space, the stars are other suns. — Carl Sagan',
  'For small creatures such as we the vastness is bearable only through love. — Carl Sagan',
  'Somewhere, something incredible is waiting to be known. — Carl Sagan',
  'The Earth is a very small stage in a vast cosmic arena. — Carl Sagan',
];

skyButton.addEventListener('click', () => {
  const randomObject = skyObjects[Math.floor(Math.random() * skyObjects.length)];
  skyResult.textContent = randomObject;
});

const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
quoteText.textContent = randomQuote;

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode';
  }
}

const savedTheme = localStorage.getItem('theme');
const preferredTheme = savedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
applyTheme(preferredTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
  });
}
