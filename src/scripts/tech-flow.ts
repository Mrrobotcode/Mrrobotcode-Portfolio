import * as THREE from 'three';
import { gsap } from 'gsap';
import { logoGeometry, technologyColor } from './logo-geometry';
import { logoCameraDistance, logoFieldOfView, logoFloat } from './logo-layout';

export function mountTechFlow(host: HTMLElement) {
  const canvas = host.querySelector<HTMLCanvasElement>('canvas')!;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'low-power',
    });
  } catch {
    host.dataset.renderer = 'fallback';
    return () => {};
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(logoFieldOfView, 1, 0.1, 40);
  camera.position.z = 6.7;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x3b4559, 3));
  const key = new THREE.DirectionalLight(0xffffff, 4);
  key.position.set(-3, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xd4e4ff, 2);
  rim.position.set(4, -2, 3);
  scene.add(rim);
  const root = new THREE.Group();
  scene.add(root);
  const edge = new THREE.MeshStandardMaterial({
    color: 0xaab5c5,
    metalness: 0.55,
    roughness: 0.3,
    side: THREE.DoubleSide,
  });
  const candidates = gsap.utils.shuffle([
    ...host.querySelectorAll<HTMLElement>('[data-logo]'),
  ]);
  const resources = candidates.slice(0, 6).flatMap((element) => {
    try {
      const geometry = logoGeometry(element.querySelector('svg')!, 2.8, 0.18);
      if (!geometry) return [];
      geometry.computeBoundingSphere();
      const face = new THREE.MeshPhysicalMaterial({
        color: technologyColor(element.dataset.logo!),
        metalness: 0.18,
        roughness: 0.24,
        clearcoat: 0.9,
        side: THREE.DoubleSide,
      });
      return [{ geometry, face, name: element.dataset.logo! }];
    } catch {
      return [];
    }
  });
  if (!resources.length) {
    renderer.dispose();
    edge.dispose();
    host.dataset.renderer = 'fallback';
    return () => {};
  }
  const logoRadius = Math.max(
    ...resources.map((resource) => resource.geometry.boundingSphere!.radius),
  );
  host.dataset.sequence = resources.map((resource) => resource.name).join(',');
  let current = 0;
  const mesh = new THREE.Mesh(resources[0]!.geometry, [
    resources[0]!.face,
    edge,
  ]);
  root.add(mesh);
  host.dataset.logoCount = '1';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pose = { x: 0, y: 0, speed: 1 };
  const xTo = gsap.quickTo(pose, 'x', { duration: 1.1, ease: 'power3.out' });
  const yTo = gsap.quickTo(pose, 'y', { duration: 1.1, ease: 'power3.out' });
  const speedTo = gsap.quickTo(pose, 'speed', {
    duration: 0.65,
    ease: 'power2.out',
    onUpdate: () => {
      host.dataset.direction = pose.speed < 0 ? 'left' : 'right';
    },
  });
  let frame = 0,
    visible = true,
    lost = false,
    last = 0,
    time = 0.18;
  const draw = () => {
    const angle = time + pose.x * 0.3;
    const next = gsap.utils.wrap(
      0,
      resources.length,
      Math.floor((angle + Math.PI / 2) / Math.PI),
    );
    if (next !== current) {
      current = next;
      mesh.geometry = resources[current]!.geometry;
      mesh.material = [resources[current]!.face, edge];
    }
    mesh.position.y = Math.sin(time * 1.4) * logoFloat;
    mesh.rotation.set(-0.16 + pose.y * 0.16, angle, -0.05);
    renderer.render(scene, camera);
  };
  const tick = (now: number) => {
    frame = 0;
    if (!visible || lost || document.hidden || reduced.matches) return;
    time += Math.min((now - last) / 1000, 0.05) * pose.speed * 0.3;
    last = now;
    draw();
    frame = requestAnimationFrame(tick);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (lost) return;
    if (reduced.matches) {
      [xTo, yTo, speedTo].forEach((tween) => tween.tween.pause());
      pose.x = pose.y = time = 0;
      draw();
    } else if (visible && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };
  let pointerX: number | undefined;
  const point = (event: PointerEvent) => {
    if (reduced.matches || event.pointerType === 'touch') return;
    const rect = host.getBoundingClientRect();
    xTo(((event.clientX - rect.left) / rect.width) * 2 - 1);
    yTo(((event.clientY - rect.top) / rect.height) * 2 - 1);
    const delta =
      pointerX === undefined
        ? event.clientX - rect.left - rect.width / 2
        : event.clientX - pointerX;
    pointerX = event.clientX;
    if (Math.abs(delta) > 0.5)
      speedTo(
        Math.sign(delta) * (1.2 + Math.min(Math.abs(delta) * 0.035, 1.2)),
      );
  };
  const reset = () => {
    pointerX = undefined;
    xTo(0);
    yTo(0);
    speedTo(1);
  };
  const resize = new ResizeObserver(() => {
    const width = host.clientWidth,
      height = host.clientHeight;
    const pixelRatio = Math.min(
      devicePixelRatio,
      3,
      Math.sqrt(2_500_000 / (width * height)),
    );
    if (renderer.getPixelRatio() !== pixelRatio)
      renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.position.z = logoCameraDistance(camera.aspect, logoRadius);
    camera.updateProjectionMatrix();
    if (!lost) draw();
  });
  resize.observe(host);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry!.isIntersecting;
    sync();
  });
  observer.observe(host);
  const contextLost = (event: Event) => {
    event.preventDefault();
    lost = true;
    cancelAnimationFrame(frame);
    host.dataset.renderer = 'fallback';
  };
  canvas.addEventListener('webglcontextlost', contextLost);
  host.addEventListener('pointermove', point, { passive: true });
  host.addEventListener('pointerleave', reset);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  host.dataset.renderer = 'three';
  host.dataset.direction = 'right';
  sync();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    [xTo, yTo, speedTo].forEach((tween) => tween.tween.kill());
    host.removeEventListener('pointermove', point);
    host.removeEventListener('pointerleave', reset);
    reduced.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
    canvas.removeEventListener('webglcontextlost', contextLost);
    resources.forEach((resource) => {
      resource.geometry.dispose();
      resource.face.dispose();
    });
    edge.dispose();
    renderer.dispose();
  };
}
