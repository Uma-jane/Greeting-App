/**
 * Three celebration animations: confetti, party popper, glowing burst.
 * Only one runs per trigger; container is cleared before each run.
 */

const COLORS = ['#7c5cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff', '#ff9f43'];

/**
 * Clears all children and timeouts from the container and stops any running animation.
 * @param {HTMLElement} container
 * @param {{ timeoutIds: number[], frameIds: number[] }} state
 */
function clearContainer(container, state) {
  state.timeoutIds.forEach(id => clearTimeout(id));
  state.frameIds.forEach(id => cancelAnimationFrame(id));
  state.timeoutIds = [];
  state.frameIds = [];
  container.innerHTML = '';
}

/**
 * Confetti: many small rectangles falling and rotating.
 */
function runConfetti(container, state) {
  const count = 80;
  const duration = 2500;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    el.style.cssText = [
      `left: ${Math.random() * 100}vw`,
      `top: -10px`,
      `background: ${COLORS[Math.floor(Math.random() * COLORS.length)]}`,
      `width: ${6 + Math.random() * 8}px`,
      `height: ${4 + Math.random() * 6}px`,
      `animation-duration: ${1.5 + Math.random() * 1.5}s`,
      `animation-delay: ${Math.random() * 0.5}s`,
    ].join('; ');
    container.appendChild(el);
  }

  const tid = window.setTimeout(() => {
    clearContainer(container, state);
  }, duration);
  state.timeoutIds.push(tid);
}

/**
 * Party popper: burst of larger particles from center.
 */
function runPartyPopper(container, state) {
  const count = 40;
  const duration = 2200;
  const centerX = 50;
  const centerY = 50;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'popper-piece';
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const velocity = 8 + Math.random() * 12;
    const tx = Math.cos(angle) * velocity * 8;
    const ty = Math.sin(angle) * velocity * 8;
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    el.style.cssText = [
      `left: ${centerX}%`,
      `top: ${centerY}%`,
      `background: ${color}`,
      `--tx: ${tx}vmin`,
      `--ty: ${ty}vmin`,
      `width: ${8 + Math.random() * 10}px`,
      `height: ${8 + Math.random() * 10}px`,
      `border-radius: ${Math.random() > 0.5 ? '50%' : '2px'}`,
    ].join('; ');
    container.appendChild(el);
  }

  const tid = window.setTimeout(() => {
    clearContainer(container, state);
  }, duration);
  state.timeoutIds.push(tid);
}

/**
 * Glowing burst: expanding rings and radial glow from center.
 */
function runGlowingBurst(container, state) {
  const ringCount = 3;
  const duration = 1800;

  const wrap = document.createElement('div');
  wrap.className = 'burst-wrap';

  for (let i = 0; i < ringCount; i++) {
    const ring = document.createElement('div');
    ring.className = 'burst-ring';
    ring.style.animationDelay = `${i * 0.15}s`;
    wrap.appendChild(ring);
  }

  const glow = document.createElement('div');
  glow.className = 'burst-glow';
  wrap.appendChild(glow);

  container.appendChild(wrap);

  const tid = window.setTimeout(() => {
    clearContainer(container, state);
  }, duration);
  state.timeoutIds.push(tid);
}

/**
 * @param {HTMLElement} container
 * @returns {{ playRandom: () => void }}
 */
export function initAnimations(container) {
  const state = { timeoutIds: [], frameIds: [] };
  const animations = [runConfetti, runPartyPopper, runGlowingBurst];

  return {
    playRandom() {
      clearContainer(container, state);
      const run = animations[Math.floor(Math.random() * animations.length)];
      run(container, state);
    },
  };
}
