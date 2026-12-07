const stage = document.querySelector<HTMLElement>('[data-robot-stage]');

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function shouldRun(): boolean {
  if (!stage) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (!window.matchMedia('(min-width: 768px)').matches) return false;
  return supportsWebGL();
}

function start() {
  if (!stage || !shouldRun()) return;
  import('./robot/scene')
    .then(({ mountRobot }) => mountRobot(stage))
    .catch(() => stage.removeAttribute('data-live'));
}

// Waiting for load and an idle slot keeps the 3D module off the critical path for LCP.
function schedule() {
  if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 2000 });
  else setTimeout(start, 200);
}

if (document.readyState === 'complete') schedule();
else window.addEventListener('load', schedule, { once: true });
