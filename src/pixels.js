const S = 32;

function shade(ctx) {
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(0, S - 1, S, 1);
  ctx.fillRect(S - 1, 0, 1, S);
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.fillRect(0, 0, S, 1);
  ctx.fillRect(0, 0, 1, S);
}

function paintBlock(ctx, type) {
  if (type === 'grass') {
    ctx.fillStyle = '#4a8c2a';
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = '#5cb338';
    ctx.fillRect(0, 0, S, 10);
    ctx.fillStyle = '#3d7a22';
    ctx.fillRect(0, 10, S, 2);
    ctx.fillStyle = 'rgba(100,60,10,0.28)';
    [[6, 14], [18, 16], [11, 24], [24, 20], [15, 28]].forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));
  } else if (type === 'dirt') {
    ctx.fillStyle = '#8b6914';
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(100,60,10,0.35)';
    [[5, 8], [18, 4], [10, 22], [26, 16], [14, 12], [3, 26], [22, 28]].forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));
  } else if (type === 'stone') {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    [[4, 6], [12, 3], [22, 10], [8, 20], [26, 24], [16, 18], [6, 28]].forEach(([x, y]) => ctx.fillRect(x, y, 3, 2));
  } else if (type === 'wood') {
    ctx.fillStyle = '#6b4226';
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(80,30,10,0.45)';
    for (let i = 0; i < 4; i += 1) ctx.fillRect(6 + i * 7, 0, 1, S);
    ctx.fillStyle = 'rgba(180,120,70,0.25)';
    ctx.fillRect(14, 0, 3, S);
  } else if (type === 'leaves') {
    ctx.fillStyle = '#2d7a2d';
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(20,100,20,0.55)';
    [[2, 4], [10, 6], [18, 2], [26, 8], [8, 14], [16, 12], [24, 18], [6, 24], [20, 22], [12, 28]].forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));
    ctx.fillStyle = 'rgba(140,210,120,0.4)';
    [[6, 8], [18, 10], [12, 20]].forEach(([x, y]) => ctx.fillRect(x, y, 2, 2));
  } else if (type === 'sand') {
    ctx.fillStyle = '#dbc67b';
    ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    [[3, 5], [10, 2], [20, 8], [5, 18], [25, 22], [14, 26], [28, 12]].forEach(([x, y]) => ctx.fillRect(x, y, 1, 1));
  }
  shade(ctx);
}

export function drawBlockCanvas(canvas, type) {
  canvas.width = S;
  canvas.height = S;
  const ctx = canvas.getContext('2d');
  paintBlock(ctx, type);
}

function blockAt(ctx, x, y, size, type) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, size, size);
  ctx.clip();
  ctx.translate(x, y);
  ctx.scale(size / S, size / S);
  paintBlock(ctx, type);
  ctx.restore();
}

export function drawTerrariaScene(canvas) {
  const w = 320;
  const h = 180;
  const b = 8;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#4488cc');
  sky.addColorStop(0.45, '#87CEEB');
  sky.addColorStop(1, '#d7f3ff');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#fff6b0';
  ctx.fillRect(248, 18, 16, 16);
  ctx.fillStyle = '#ffe56a';
  ctx.fillRect(250, 20, 12, 12);

  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  ctx.fillRect(40, 28, 22, 8);
  ctx.fillRect(52, 24, 16, 8);
  ctx.fillRect(150, 36, 26, 8);
  ctx.fillRect(164, 32, 18, 8);

  const surface = [96, 96, 96, 88, 88, 88, 96, 96, 104, 104, 96, 96, 88, 80, 80, 88, 96, 96, 104, 112, 112, 104, 96, 96, 88, 88, 96, 96, 96, 104, 104, 96, 88, 88, 96, 96, 104, 104, 96, 96];

  for (let x = 0; x < w; x += b) {
    const sy = surface[Math.floor(x / b) % surface.length];
    let depth = 0;
    for (let y = sy; y < h; y += b) {
      let type = 'stone';
      if (depth === 0) type = 'grass';
      else if (depth < 4) type = 'dirt';
      else if ((x * 3 + y) % 48 === 0) type = 'stone';
      blockAt(ctx, x, y, b, type);
      if (type === 'stone' && (x + y) % 40 === 0) {
        ctx.fillStyle = '#222';
        ctx.fillRect(x + 2, y + 3, 3, 2);
      }
      depth += 1;
    }
  }

  blockAt(ctx, 64, 64, b, 'wood');
  blockAt(ctx, 64, 72, b, 'wood');
  blockAt(ctx, 64, 80, b, 'wood');
  blockAt(ctx, 64, 88, b, 'wood');
  [[48, 40], [56, 40], [64, 40], [72, 40], [80, 40], [48, 48], [56, 48], [72, 48], [80, 48], [56, 32], [64, 32], [72, 32]].forEach(([x, y]) => {
    blockAt(ctx, x, y, b, 'leaves');
  });

  blockAt(ctx, 200, 72, b, 'wood');
  blockAt(ctx, 200, 80, b, 'wood');
  blockAt(ctx, 200, 88, b, 'wood');
  blockAt(ctx, 200, 96, b, 'wood');
  [[184, 48], [192, 48], [200, 48], [208, 48], [216, 48], [184, 56], [192, 56], [208, 56], [216, 56], [192, 40], [200, 40], [208, 40]].forEach(([x, y]) => {
    blockAt(ctx, x, y, b, 'leaves');
  });
}

export function paintPixels(root) {
  root.querySelectorAll('canvas[data-pixel]').forEach((canvas) => {
    if (canvas.dataset.ready === '1') return;
    const kind = canvas.dataset.pixel;
    if (kind === 'scene') drawTerrariaScene(canvas);
    else drawBlockCanvas(canvas, kind);
    canvas.dataset.ready = '1';
  });
}
