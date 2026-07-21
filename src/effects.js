/** Confetti, floating hearts and the terminal typewriter. */

import { prefersReducedMotion, wait } from './ui.js';

const CONFETTI_COLORS = ['#ff6b9d', '#ffa8c5', '#ffb86b', '#a78bfa', '#5eead4', '#ffffff'];

export function burstConfetti(canvas, { pieces = 160, duration = 4200 } = {}) {
  if (prefersReducedMotion()) return;

  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const width = () => canvas.width / dpr;
  const height = () => canvas.height / dpr;

  const particles = Array.from({ length: pieces }, () => ({
    x: width() * (0.2 + Math.random() * 0.6),
    y: height() * 0.35 + Math.random() * 60,
    vx: (Math.random() - 0.5) * 11,
    vy: -6 - Math.random() * 11,
    size: 4 + Math.random() * 7,
    color: CONFETTI_COLORS[(Math.random() * CONFETTI_COLORS.length) | 0],
    spin: (Math.random() - 0.5) * 0.3,
    angle: Math.random() * Math.PI * 2,
    heart: Math.random() < 0.28,
  }));

  const start = performance.now();

  function finish() {
    window.removeEventListener('resize', resize);
    ctx.clearRect(0, 0, width(), height());
  }

  function draw(now) {
    const elapsed = now - start;
    const fade = Math.max(0, 1 - elapsed / duration);
    ctx.clearRect(0, 0, width(), height());

    for (const p of particles) {
      p.vy += 0.24;
      p.vx *= 0.995;
      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = fade;
      ctx.fillStyle = p.color;
      if (p.heart) drawHeart(ctx, p.size);
      else ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    }

    if (elapsed < duration) requestAnimationFrame(draw);
    else finish();
  }

  requestAnimationFrame(draw);
}

function drawHeart(ctx, size) {
  const s = size / 10;
  ctx.beginPath();
  ctx.moveTo(0, 3 * s);
  ctx.bezierCurveTo(-6 * s, -2 * s, -3 * s, -7 * s, 0, -3 * s);
  ctx.bezierCurveTo(3 * s, -7 * s, 6 * s, -2 * s, 0, 3 * s);
  ctx.fill();
}

/**
 * Types terminal lines one after another into `container`.
 * @returns {Promise<void>} resolves when the last line is done
 */
export async function typeLines(container, lines, { speed = 16, linePause = 130 } = {}) {
  const instant = prefersReducedMotion();

  for (const text of lines) {
    const node = document.createElement('div');
    node.className = `terminal__line ${lineClass(text)}`;
    container.append(node);

    if (instant) {
      node.textContent = text;
    } else {
      for (let i = 1; i <= text.length; i++) {
        node.textContent = text.slice(0, i);
        await wait(speed);
      }
    }
    await wait(instant ? 0 : linePause);
  }
}

function lineClass(text) {
  if (text.startsWith('$')) return 'terminal__line--cmd';
  if (text.startsWith('✓')) return 'terminal__line--ok';
  if (text.startsWith('✗')) return 'terminal__line--fail';
  return '';
}

/** Slow drifting hearts behind the finale. */
export function floatHearts(container, count = 14) {
  if (prefersReducedMotion()) return;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'float-heart';
    heart.textContent = Math.random() < 0.3 ? '♡' : '♥';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 12}s`;
    heart.style.animationDuration = `${11 + Math.random() * 12}s`;
    heart.style.fontSize = `${11 + Math.random() * 22}px`;
    heart.style.opacity = `${0.12 + Math.random() * 0.3}`;
    container.append(heart);
  }
}
