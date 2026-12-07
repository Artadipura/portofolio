import {
  ACESFilmicToneMapping,
  BackSide,
  BoxGeometry,
  CapsuleGeometry,
  Color,
  CylinderGeometry,
  DataTexture,
  DoubleSide,
  Group,
  LatheGeometry,
  LinearFilter,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RGBAFormat,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Texture,
} from 'three';

const HEAD_HALF_HEIGHT = 1.12;
const HEAD_RADIUS = 0.92;
const HEAD_DEPTH = 1.08;
const EYE_HEIGHT = 0.06;
const EYE_ANGLE = 0.34;
const MAX_YAW = 0.5;
const MAX_PITCH = 0.26;
const FOLLOW_RATE = 4.5;
const BLINK_DURATION = 0.34;

/** Egg-shaped head profile: t runs from chin (0) to crown (1), narrowing toward the chin. */
function profileAt(t: number) {
  const angle = t * Math.PI;
  const y = -Math.cos(angle) * HEAD_HALF_HEIGHT;
  const radius = Math.sin(angle) * HEAD_RADIUS * (1 - 0.14 * Math.cos(angle));
  return { y, radius: Math.max(radius, 0.0001) };
}

function headProfile(from: number, to: number, scale = 1, steps = 56) {
  const points: Vector2[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const { y, radius } = profileAt(MathUtils.lerp(from, to, i / steps));
    points.push(new Vector2(radius * scale, y * scale));
  }
  return points;
}

function surfacePoint(y: number, phi: number, scale: number) {
  const t = Math.acos(MathUtils.clamp(-y / HEAD_HALF_HEIGHT, -1, 1)) / Math.PI;
  const { radius } = profileAt(t);
  const r = radius * scale;
  return new Vector3(r * Math.sin(phi), y * scale, r * Math.cos(phi) * HEAD_DEPTH);
}

function createStudioEnvironment(renderer: WebGLRenderer): Texture {
  const studio = new Scene();
  studio.add(new Mesh(new BoxGeometry(24, 24, 24), new MeshBasicMaterial({ color: 0x050505, side: BackSide })));
  const addPanel = (width: number, height: number, position: [number, number, number], intensity: number) => {
    const material = new MeshBasicMaterial({ color: new Color(1, 1, 1).multiplyScalar(intensity), side: DoubleSide });
    const panel = new Mesh(new PlaneGeometry(width, height), material);
    panel.position.set(...position);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  };
  addPanel(7, 4, [-5, 5, 6], 3.2);
  addPanel(1.2, 12, [7, 0.5, -3], 7);
  addPanel(1.2, 12, [-7, 0.5, -3], 4.5);
  addPanel(10, 1.2, [0, 9, -1], 2.4);
  addPanel(3, 8, [8, 0, 4], 1.4);
  addPanel(16, 12, [0, -1, 11], 0.14);
  addPanel(10, 0.7, [0, 3.2, 9], 1.6);
  addPanel(6, 1.2, [1, -5, 7], 0.5);
  const pmrem = new PMREMGenerator(renderer);
  const texture = pmrem.fromScene(studio, 0.035).texture;
  pmrem.dispose();
  return texture;
}

/** Pure white RGB with an alpha falloff; a 2D canvas would store black in transparent pixels and darken the halo edge. */
function createGlowTexture() {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const distance = Math.hypot(x - size / 2 + 0.5, y - size / 2 + 0.5) / (size / 2);
      const falloff = Math.max(0, 1 - distance);
      const index = (y * size + x) * 4;
      data[index] = 255;
      data[index + 1] = 255;
      data[index + 2] = 255;
      data[index + 3] = Math.round(255 * falloff * falloff * 0.9);
    }
  }
  const texture = new DataTexture(data, size, size, RGBAFormat);
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function createEye(phi: number, glowTexture: Texture) {
  const eye = new Group();
  const anchor = surfacePoint(EYE_HEIGHT, phi, 1.016);
  const normal = anchor.clone().normalize();
  eye.position.copy(anchor);
  eye.lookAt(anchor.clone().add(normal));

  const barMaterial = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const barGeometry = new CapsuleGeometry(0.016, 0.2, 4, 8);
  for (const offset of [-0.055, 0, 0.055]) {
    const bar = new Mesh(barGeometry, barMaterial);
    bar.rotation.z = Math.PI / 2;
    bar.position.y = offset;
    eye.add(bar);
  }

  const glow = new Mesh(
    new PlaneGeometry(1.25, 0.8),
    new MeshBasicMaterial({ map: glowTexture, transparent: true, depthWrite: false, opacity: 0.85, toneMapped: false }),
  );
  glow.position.z = 0.02;
  eye.add(glow);
  return eye;
}

function buildRobot() {
  const shell = new MeshPhysicalMaterial({
    color: 0x0b0b0c,
    metalness: 0.25,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
  });
  const visorMaterial = new MeshPhysicalMaterial({
    color: 0x030303,
    metalness: 0.6,
    roughness: 0.08,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
  });
  const steel = new MeshPhysicalMaterial({ color: 0x8c8c8c, metalness: 1, roughness: 0.3 });
  const darkSteel = new MeshPhysicalMaterial({ color: 0x141414, metalness: 0.85, roughness: 0.38 });

  const head = new Group();
  const skull = new Mesh(new LatheGeometry(headProfile(0, 1), 96), shell);
  skull.scale.z = HEAD_DEPTH;
  head.add(skull);

  const visor = new Mesh(new LatheGeometry(headProfile(0.2, 0.6, 1.012), 64, -0.95, 1.9), visorMaterial);
  visor.scale.z = HEAD_DEPTH;
  head.add(visor);

  const glowTexture = createGlowTexture();
  const eyes = new Group();
  eyes.add(createEye(-EYE_ANGLE, glowTexture), createEye(EYE_ANGLE, glowTexture));
  head.add(eyes);


  for (const side of [-1, 1]) {
    const pod = new Mesh(new CylinderGeometry(0.27, 0.27, 0.14, 64), shell);
    pod.rotation.z = Math.PI / 2;
    pod.position.set(side * 0.95, 0.02, -0.04);
    const ring = new Mesh(new TorusGeometry(0.2, 0.018, 16, 72), steel);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(side * 1.025, 0.02, -0.04);
    const cap = new Mesh(new CylinderGeometry(0.15, 0.15, 0.05, 48), visorMaterial);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(side * 1.02, 0.02, -0.04);
    head.add(pod, ring, cap);
  }

  const neck = new Group();
  const column = new Mesh(new CylinderGeometry(0.3, 0.36, 1.1, 48), darkSteel);
  column.position.y = -1.42;
  neck.add(column);
  for (const y of [-1.12, -1.34, -1.56]) {
    const ring = new Mesh(new TorusGeometry(0.335, 0.024, 12, 64), steel);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    neck.add(ring);
  }

  const shoulders = new Mesh(new SphereGeometry(1, 64, 32), shell);
  shoulders.scale.set(1.85, 0.8, 1);
  shoulders.position.y = -2.4;

  return { head, eyes, neck, shoulders };
}

export function mountRobot(stage: HTMLElement) {
  const capture = import.meta.env.DEV && new URLSearchParams(location.search).has('robot-capture');
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  stage.append(canvas);

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: capture });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setPixelRatio(capture ? 1 : Math.min(window.devicePixelRatio, 1.75));

  const scene = new Scene();
  scene.environment = createStudioEnvironment(renderer);
  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, -0.15, 6.4);
  camera.lookAt(0, -0.38, 0);

  const robot = buildRobot();
  scene.add(robot.head, robot.neck, robot.shoulders);

  const resize = () => {
    const size = capture ? 1024 : Math.max(stage.clientWidth, 1);
    renderer.setSize(size, size, !capture);
    camera.aspect = 1;
    camera.updateProjectionMatrix();
    needsRender = true;
  };

  const target = { yaw: 0, pitch: 0 };
  const current = { yaw: 0, pitch: 0 };
  let needsRender = true;
  let blinkStart = -1;
  let nextBlink = performance.now() / 1000 + 2.5;

  window.addEventListener(
    'pointermove',
    (event) => {
      const rect = stage.getBoundingClientRect();
      const nx = (event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2);
      const ny = (event.clientY - (rect.top + rect.height * 0.4)) / (window.innerHeight / 2);
      target.yaw = MathUtils.clamp(nx, -1, 1) * MAX_YAW;
      target.pitch = MathUtils.clamp(ny, -1, 1) * MAX_PITCH;
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => {
    target.yaw = 0;
    target.pitch = 0;
  });

  const update = (time: number, delta: number) => {
    const ease = 1 - Math.exp(-delta * FOLLOW_RATE);
    const dYaw = target.yaw - current.yaw;
    const dPitch = target.pitch - current.pitch;
    current.yaw += dYaw * ease;
    current.pitch += dPitch * ease;
    if (Math.abs(dYaw) + Math.abs(dPitch) > 0.0005) needsRender = true;

    robot.head.rotation.set(current.pitch, current.yaw, -current.yaw * 0.06);
    robot.neck.rotation.y = current.yaw * 0.35;
    robot.eyes.position.x = current.yaw * 0.035;
    robot.eyes.position.y = -current.pitch * 0.03;

    if (blinkStart < 0 && time >= nextBlink) blinkStart = time;
    let openness = 1;
    if (blinkStart >= 0) {
      const progress = (time - blinkStart) / BLINK_DURATION;
      if (progress >= 1) {
        blinkStart = -1;
        nextBlink = time + 3.5 + Math.random() * 3.5;
      } else {
        openness = 1 - 0.92 * Math.sin(progress * Math.PI);
      }
      needsRender = true;
    }
    for (const eye of robot.eyes.children) eye.scale.y = openness;
  };

  const render = () => {
    renderer.render(scene, camera);
    if (!stage.hasAttribute('data-live')) stage.setAttribute('data-live', '');
  };

  resize();

  if (capture) {
    update(0, 0);
    render();
    const output = document.createElement('output');
    output.id = 'robot-capture';
    output.dataset.png = canvas.toDataURL('image/png');
    document.body.append(output);
    return;
  }

  new ResizeObserver(resize).observe(stage);

  let frame = 0;
  let last = performance.now();
  let inView = true;
  const tick = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    update(now / 1000, delta);
    if (needsRender) {
      render();
      needsRender = false;
    }
    frame = requestAnimationFrame(tick);
  };

  const sync = () => {
    const shouldRun = inView && document.visibilityState === 'visible';
    if (shouldRun && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!shouldRun && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  new IntersectionObserver(([entry]) => {
    inView = Boolean(entry?.isIntersecting);
    sync();
  }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  sync();
}
