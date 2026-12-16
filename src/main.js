import { games, findGame } from './games.js';
import { paintPixels } from './pixels.js';

const main = document.querySelector('#main');
const grid = document.querySelector('#grid');
const detail = document.querySelector('#detail');
const lockup = document.querySelector('#lockup');
const mobkert = document.querySelector('#mobkert');
const letters = [...document.querySelectorAll('.games-word span')];

let introDone = false;
let currentBg = 'home';
let openId = '';

function cardFace(card) {
  return `
    <div class="mini-card">
      <span class="mini-card__type">${card.type}</span>
      <span class="mini-card__name">${card.name}</span>
      <span class="mini-card__stat">${card.stat}</span>
      ${card.text ? `<span class="mini-card__text">${card.text}</span>` : ''}
    </div>
  `;
}

function cardFan() {
  return `
    <div class="fan" aria-hidden="true">
      ${cardFace({ type: 'Character', name: 'Reaper', stat: '90 HP' })}
      ${cardFace({ type: 'Character', name: 'Banana Guy', stat: '100 HP' })}
      ${cardFace({ type: 'Character', name: 'Spider', stat: '110 HP' })}
    </div>
  `;
}

function asset(src) {
  if (!src) return src;
  const path = src.startsWith('/') ? src.slice(1) : src;
  return `${import.meta.env.BASE_URL}${path}`;
}

function frameClass(item) {
  if (item.frame === 'sea') return ' shot--sea';
  if (item.frame === 'sky') return ' shot--sky';
  return '';
}

function renderShot(item) {
  if (item.kind === 'image') {
    const fit = item.fit === 'contain' ? 'shot-media--contain' : 'shot-media--cover';
    return `
      <figure class="shot${frameClass(item)}">
        <img class="${fit}" src="${asset(item.src)}" alt="${item.alt}">
        <figcaption>${item.alt}</figcaption>
      </figure>
    `;
  }
  if (item.kind === 'emoji') {
    return `
      <figure class="shot shot--fruit">
        <div class="fruit-face"><span>${item.emoji}</span></div>
        <figcaption>${item.name}</figcaption>
      </figure>
    `;
  }
  if (item.kind === 'pixel') {
    const wide = item.pixel === 'scene' ? ' shot--wide' : '';
    return `
      <figure class="shot shot--sky${wide}">
        <canvas data-pixel="${item.pixel}" class="${item.pixel === 'scene' ? 'pixel-scene' : 'pixel-block'}"></canvas>
        <figcaption>${item.name}</figcaption>
      </figure>
    `;
  }
  if (item.kind === 'cards') {
    return `<figure class="shot shot--cards">${cardFan()}<figcaption>Three characters</figcaption></figure>`;
  }
  if (item.kind === 'card') {
    return `<figure class="shot shot--cards">${cardFace(item)}<figcaption>${item.name}</figcaption></figure>`;
  }
  return '';
}

function renderBadges(game, extraClass = '', withTip = false) {
  if (!game.badges?.length) return '';
  const chips = game.badges.map((badge) => {
    if (!withTip || !badge.tip) {
      return `<span class="badge badge--${badge.tone}">${badge.label}</span>`;
    }
    return `
      <span class="badge badge--${badge.tone} badge--tip" tabindex="0">
        ${badge.label}
        <span class="tip" role="tooltip">${badge.tip}</span>
      </span>
    `;
  }).join('');
  return `<span class="badges ${extraClass}">${chips}</span>`;
}

function renderIcon(game) {
  const icon = game.icon;
  if (icon.kind === 'cards') return `<div class="tile-art tile-art--cards">${cardFan()}</div>`;
  if (icon.kind === 'pixel') {
    return `
      <div class="tile-art tile-art--sky">
        <canvas data-pixel="${icon.pixel}" class="pixel-icon"></canvas>
      </div>
    `;
  }
  const fit = icon.fit === 'contain' ? 'tile-img--contain' : 'tile-img--cover';
  const frame = icon.frame === 'sea' ? ' tile-art--sea' : '';
  return `
    <div class="tile-art${frame}">
      <img class="${fit}" src="${asset(icon.src)}" alt="">
    </div>
  `;
}

function renderGrid() {
  grid.innerHTML = games.map((game) => `
    <button class="tile" type="button" data-id="${game.id}">
      ${renderBadges(game)}
      ${renderIcon(game)}
      <span class="tile-copy">
        <span class="tile-name">${game.name}</span>
        <span class="tile-blurb">${game.blurb}</span>
      </span>
    </button>
  `).join('');
  paintPixels(grid);
}

function fallingTitle(name) {
  return [...name].map((char, index) => {
    const delay = (index * 0.035).toFixed(3);
    if (char === ' ') {
      return `<span class="fall-letter fall-letter--space" aria-hidden="true" style="animation-delay:${delay}s">&nbsp;</span>`;
    }
    return `<span class="fall-letter" aria-hidden="true" style="animation-delay:${delay}s">${char}</span>`;
  }).join('');
}

function fallWords(root, startAt) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  let index = 0;
  nodes.forEach((node) => {
    if (!node.textContent.trim()) return;
    const fragment = document.createDocumentFragment();
    node.textContent.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
        return;
      }
      const word = document.createElement('span');
      word.className = 'fall-word';
      const delay = Math.min(startAt + index * 0.014, startAt + 0.85);
      word.style.animationDelay = `${delay.toFixed(3)}s`;
      word.textContent = part;
      fragment.append(word);
      index += 1;
    });
    node.parentNode.replaceChild(fragment, node);
  });
}

function playDetailEntrance(root) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll('.back, .play').forEach((control, index) => {
    control.classList.add('fall-chip');
    control.style.animationDelay = `${index * 0.06}s`;
  });
  root.querySelectorAll('.shot').forEach((shot, index) => {
    const media = shot.querySelector(':scope > img, :scope > canvas, :scope > .fruit-face, :scope > .fan, :scope > .mini-card');
    if (!media) return;
    media.classList.add('fall-image');
    media.style.animationDelay = `${(0.12 + index * 0.07).toFixed(3)}s`;
  });
  root.querySelectorAll('.panel .badge').forEach((badge, index) => {
    badge.classList.add('fall-chip');
    badge.style.animationDelay = `${(0.18 + index * 0.08).toFixed(3)}s`;
  });
  root.querySelectorAll('.panel-kicker').forEach((heading, headingIndex) => {
    const text = heading.textContent;
    heading.textContent = '';
    [...text].forEach((char, index) => {
      const letter = document.createElement('span');
      letter.className = 'fall-letter';
      letter.setAttribute('aria-hidden', 'true');
      letter.style.animationDelay = `${(0.08 + headingIndex * 0.12 + index * 0.028).toFixed(3)}s`;
      letter.textContent = char === ' ' ? '\u00a0' : char;
      heading.append(letter);
    });
  });
  root.querySelectorAll('.prose').forEach((prose, index) => {
    fallWords(prose, 0.22 + index * 0.12);
  });
}

function renderDetail(game) {
  detail.innerHTML = `
    <div class="detail-bar">
      <button class="back" type="button" data-back>All games</button>
      <h2 class="fall-title" aria-label="${game.name}">${fallingTitle(game.name)}</h2>
      <a class="play" href="${game.play}" target="_blank" rel="noopener noreferrer">Play</a>
    </div>
    ${game.gallery.length ? `<div class="gallery" tabindex="0" aria-label="${game.name} images">${game.gallery.map(renderShot).join('')}</div>` : ''}
    <div class="detail-copy">
      <section class="panel">
        <h3 class="panel-kicker">Lore</h3>
        ${renderBadges(game, 'badges--inline', true)}
        <div class="prose">${game.lore}</div>
      </section>
      <section class="panel">
        <h3 class="panel-kicker">Tutorial</h3>
        <div class="prose">${game.tutorial}</div>
      </section>
    </div>
  `;
  paintPixels(detail);
  playDetailEntrance(detail);
  detail.querySelector('[data-back]').addEventListener('click', () => {
    location.hash = '';
  });
}

function setBg(id) {
  const next = id || 'home';
  if (currentBg === next) return;
  currentBg = next;
  document.querySelectorAll('.bg-layer').forEach((layer) => {
    layer.classList.toggle('is-on', layer.dataset.bg === next);
  });
  document.body.classList.toggle('has-game', next !== 'home');
}

function openGame(id) {
  const game = findGame(id);
  if (!game) return;
  openId = id;
  setBg(id);
  grid.hidden = true;
  detail.hidden = false;
  renderDetail(game);
  window.scrollTo(0, 0);
  detail.querySelector('[data-back]').focus({ preventScroll: true });
}

function closeGame() {
  detail.hidden = true;
  detail.innerHTML = '';
  grid.hidden = false;
  setBg(null);
  const tile = openId ? grid.querySelector(`[data-id="${openId}"]`) : null;
  openId = '';
  window.scrollTo(0, 0);
  if (tile) tile.focus({ preventScroll: true });
}

function syncFromHash() {
  if (!introDone) return;
  const id = location.hash.replace('#', '');
  if (!id) {
    closeGame();
    return;
  }
  if (!findGame(id)) {
    location.hash = '';
    return;
  }
  openGame(id);
}

function finishIntro() {
  if (introDone) return;
  introDone = true;
  document.body.classList.add('is-ready');
  lockup.classList.add('settled');
  syncFromHash();
}

grid.addEventListener('pointerover', (event) => {
  const tile = event.target.closest('.tile');
  if (!tile || grid.hidden) return;
  setBg(tile.dataset.id);
});

grid.addEventListener('pointerleave', () => {
  if (!grid.hidden) setBg(null);
});

grid.addEventListener('click', (event) => {
  const tile = event.target.closest('.tile');
  if (!tile) return;
  location.hash = tile.dataset.id;
});

window.addEventListener('hashchange', syncFromHash);

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !detail.hidden) location.hash = '';
});

renderGrid();
paintPixels(document.querySelector('#world'));

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) {
  letters.forEach((letter) => letter.classList.add('is-in'));
  finishIntro();
} else {
  mobkert.addEventListener('animationend', () => {
    document.body.classList.add('is-slammed');
    letters.forEach((letter, index) => {
      letter.style.animationDelay = `${index * 0.12}s`;
      letter.classList.add('is-falling');
    });
    const last = letters[letters.length - 1];
    last.addEventListener('animationend', (event) => {
      if (event.target !== last) return;
      window.setTimeout(finishIntro, 420);
    }, { once: true });
  }, { once: true });
  window.setTimeout(finishIntro, 5000);
}
