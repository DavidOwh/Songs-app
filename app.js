// ============================================================
// APP LOGIC
// ============================================================

let activeDialect = 'all';
let activeTheme = 'all';
let searchQuery = '';
let favorites = JSON.parse(localStorage.getItem('songFavorites') || '[]');
let fontLevel = 0; // 0, 1, 2
let currentSong = null;
let fsVerses = [];
let fsIndex = 0;

const DIALECT_LABELS = {
  hokkien: '福建话 Hokkien',
  cantonese: '广东话 Cantonese',
  mandarin: '华语 Mandarin'
};
const THEME_LABELS = {
  praise: '赞美 Praise',
  worship: '敬拜 Worship',
  gospel: '福音 Gospel',
  comfort: '安慰 Comfort',
  prayer: '祷告 Prayer'
};
const THEME_ICONS = {
  praise: '🙌',
  worship: '🙏',
  gospel: '✝',
  comfort: '💛',
  prayer: '📿'
};

// ===== FONT TOGGLE =====
document.getElementById('fontToggle').addEventListener('click', () => {
  fontLevel = (fontLevel + 1) % 3;
  document.body.classList.remove('font-lg', 'font-xl');
  if (fontLevel === 1) document.body.classList.add('font-lg');
  if (fontLevel === 2) document.body.classList.add('font-xl');
  const labels = ['A+', 'AA', 'AAA'];
  document.getElementById('fontToggle').textContent = labels[fontLevel];
});

// ===== SEARCH =====
document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value.toLowerCase();
  renderGrid();
});

// ===== DIALECT FILTER =====
document.getElementById('dialectFilter').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-dialect]');
  if (!btn) return;
  activeDialect = btn.dataset.dialect;
  document.querySelectorAll('[data-dialect]').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGrid();
});

// ===== THEME FILTER =====
document.getElementById('themeFilter').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-theme]');
  if (!btn) return;
  activeTheme = btn.dataset.theme;
  document.querySelectorAll('[data-theme]').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGrid();
});

// ===== FILTER SONGS =====
function filterSongs() {
  return SONGS.filter(song => {
    const matchDialect = activeDialect === 'all' || song.dialect === activeDialect;
    const matchTheme = activeTheme === 'all' || song.theme === activeTheme;
    const matchSearch = !searchQuery ||
      song.title.toLowerCase().includes(searchQuery) ||
      (song.titleEn && song.titleEn.toLowerCase().includes(searchQuery)) ||
      song.verses.some(v => v.text.toLowerCase().includes(searchQuery));
    return matchDialect && matchTheme && matchSearch;
  });
}

// ===== RENDER GRID =====
function renderGrid() {
  const songs = filterSongs();
  const grid = document.getElementById('songGrid');
  const info = document.getElementById('resultsInfo');

  info.textContent = songs.length === 0
    ? '没有找到歌曲 No songs found'
    : `显示 ${songs.length} 首歌曲 Showing ${songs.length} song${songs.length > 1 ? 's' : ''}`;

  if (songs.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <div class="icon">🎵</div>
      <p>没有找到符合的歌曲<br>No songs match your search</p>
    </div>`;
    return;
  }

  grid.innerHTML = songs.map(song => {
    const isFav = favorites.includes(song.id);
    return `<div class="song-card ${isFav ? 'favorited' : ''}" data-id="${song.id}">
      <span class="card-fav">★</span>
      <span class="card-dialect dialect-${song.dialect}">${DIALECT_LABELS[song.dialect]}</span>
      <div class="card-title">${song.title}</div>
      <div class="card-title-en">${song.titleEn || ''}</div>
      <div class="card-theme">${THEME_ICONS[song.theme] || ''} ${THEME_LABELS[song.theme] || song.theme}</div>
    </div>`;
  }).join('');

  grid.querySelectorAll('.song-card').forEach(card => {
    card.addEventListener('click', () => openSong(parseInt(card.dataset.id)));
  });
}

// ===== OPEN SONG DETAIL =====
function openSong(id) {
  const song = SONGS.find(s => s.id === id);
  if (!song) return;
  currentSong = song;

  const isFav = favorites.includes(song.id);
  const favBtn = document.getElementById('favoriteBtn');
  favBtn.textContent = isFav ? '★' : '☆';
  favBtn.classList.toggle('fav-active', isFav);

  const body = document.getElementById('detailBody');
  body.innerHTML = `
    <div class="detail-song-title">${song.title}</div>
    <div class="detail-song-en">${song.titleEn || ''}</div>
    <div class="detail-tags">
      <span class="tag">${DIALECT_LABELS[song.dialect]}</span>
      <span class="tag">${THEME_ICONS[song.theme]} ${THEME_LABELS[song.theme]}</span>
    </div>
    <div class="lyrics-block">
      ${song.verses.map(verse => `
        <span class="verse-label">${verse.label}</span>
        ${verse.isChorus
          ? `<div class="chorus-block">${verse.text}</div>`
          : `<div>${verse.text}</div>`
        }
      `).join('')}
    </div>
  `;

  document.getElementById('detailView').classList.add('open');
  document.getElementById('mainView').style.display = 'none';
  window.scrollTo(0, 0);
}

// ===== BACK BUTTON =====
document.getElementById('backBtn').addEventListener('click', () => {
  document.getElementById('detailView').classList.remove('open');
  document.getElementById('mainView').style.display = '';
  currentSong = null;
});

// ===== FAVORITE BUTTON =====
document.getElementById('favoriteBtn').addEventListener('click', () => {
  if (!currentSong) return;
  const id = currentSong.id;
  if (favorites.includes(id)) {
    favorites = favorites.filter(f => f !== id);
    document.getElementById('favoriteBtn').textContent = '☆';
    document.getElementById('favoriteBtn').classList.remove('fav-active');
  } else {
    favorites.push(id);
    document.getElementById('favoriteBtn').textContent = '★';
    document.getElementById('favoriteBtn').classList.add('fav-active');
  }
  localStorage.setItem('songFavorites', JSON.stringify(favorites));
  renderGrid();
});

// ===== PRESENT BUTTON (Fullscreen) =====
document.getElementById('presentBtn').addEventListener('click', () => {
  if (!currentSong) return;
  fsVerses = currentSong.verses;
  fsIndex = 0;
  document.getElementById('fullscreenView').classList.add('open');
  renderFullscreen();
});

document.getElementById('fsClose').addEventListener('click', () => {
  document.getElementById('fullscreenView').classList.remove('open');
});

document.getElementById('fsPrev').addEventListener('click', () => {
  if (fsIndex > 0) { fsIndex--; renderFullscreen(); }
});
document.getElementById('fsNext').addEventListener('click', () => {
  if (fsIndex < fsVerses.length - 1) { fsIndex++; renderFullscreen(); }
});

// Keyboard navigation for fullscreen
document.addEventListener('keydown', (e) => {
  if (!document.getElementById('fullscreenView').classList.contains('open')) return;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    if (fsIndex < fsVerses.length - 1) { fsIndex++; renderFullscreen(); }
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    if (fsIndex > 0) { fsIndex--; renderFullscreen(); }
  }
  if (e.key === 'Escape') {
    document.getElementById('fullscreenView').classList.remove('open');
  }
});

function renderFullscreen() {
  const verse = fsVerses[fsIndex];
  document.getElementById('fsContent').textContent = verse.text;
  document.getElementById('fsPage').textContent = `${verse.label}  (${fsIndex + 1} / ${fsVerses.length})`;
  document.getElementById('fsPrev').disabled = fsIndex === 0;
  document.getElementById('fsNext').disabled = fsIndex === fsVerses.length - 1;
}

// ===== SHARE BUTTON (WhatsApp) =====
document.getElementById('shareBtn').addEventListener('click', () => {
  if (!currentSong) return;
  const lyricsText = currentSong.verses.map(v => `【${v.label}】\n${v.text}`).join('\n\n');
  const message = encodeURIComponent(
    `🎵 ${currentSong.title}\n${currentSong.titleEn || ''}\n\n${lyricsText}\n\n(诗歌本 Song Book)`
  );
  window.open(`https://wa.me/?text=${message}`, '_blank');
});

// ===== SWIPE TO GO BACK (Mobile) =====
let touchStartX = 0;
document.getElementById('detailView').addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
});
document.getElementById('detailView').addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (dx > 80) {
    document.getElementById('detailView').classList.remove('open');
    document.getElementById('mainView').style.display = '';
    currentSong = null;
  }
});

// ===== INIT =====
renderGrid();
