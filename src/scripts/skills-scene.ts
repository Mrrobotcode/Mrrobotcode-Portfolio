import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { gsap } from 'gsap';
import { logoGeometry, technologyColor } from './logo-geometry';

export function mountSkills(host: HTMLElement) {
  const stage = host.querySelector<HTMLElement>('.skills-keyboard')!;
  const canvas = stage.querySelector<HTMLCanvasElement>('canvas')!;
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
  renderer.toneMappingExposure = 0.95;
  const scene = new THREE.Scene();
  const board = new THREE.Group();
  scene.add(board);
  const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 100);
  camera.position.set(4, 11, 15);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x444959, 2.2));
  const light = new THREE.DirectionalLight(0xffffff, 2.4);
  light.position.set(-4, 10, 5);
  scene.add(light);
  const rim = new THREE.DirectionalLight(0xd7e7ff, 0.9);
  rim.position.set(5, 3, -5);
  scene.add(rim);
  const bodyGeometry = new RoundedBoxGeometry(0.96, 0.43, 0.96, 3, 0.09);
  const plateGeometry = new RoundedBoxGeometry(1, 0.15, 1, 3, 0.04);
  const plateMaterial = new THREE.MeshStandardMaterial({
    color: 0x32363e,
    metalness: 0.35,
    roughness: 0.38,
  });
  const plate = new THREE.Mesh(plateGeometry, plateMaterial);
  plate.position.y = -0.32;
  board.add(plate);
  const logoMaterial = new THREE.MeshStandardMaterial({
    color: 0xe3e2d9,
    roughness: 0.44,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const entries = [
    ...host.querySelectorAll<HTMLElement>('[data-category]'),
  ].map((element, index) => {
    const button = element.querySelector<HTMLButtonElement>('button')!;
    const symbol = element.querySelector<HTMLElement>('.skill-symbol')!;
    const material = new THREE.MeshStandardMaterial({
      color: new THREE.Color(technologyColor(element.dataset.skill!))
        .lerp(new THREE.Color(0x6a7478), 0.22)
        .multiplyScalar(0.88),
      roughness: 0.52,
      metalness: 0.08,
    });
    const group = new THREE.Group();
    const body = new THREE.Mesh(bodyGeometry, material);
    group.add(body);
    let geometry: THREE.ExtrudeGeometry | null = null;
    try {
      geometry = logoGeometry(symbol.querySelector('svg')!, 0.51, 0.1);
    } catch {}
    const logoEdge = new THREE.MeshStandardMaterial({
      color: technologyColor(element.dataset.skill!),
      roughness: 0.32,
      metalness: 0.24,
      side: THREE.DoubleSide,
    });
    let logo: THREE.Mesh | undefined;
    if (geometry) {
      logo = new THREE.Mesh(geometry, [logoMaterial, logoEdge]);
      logo.rotation.x = -Math.PI / 2;
      logo.position.y = 0.245;
      group.add(logo);
      symbol.dataset.extruded = 'true';
    }
    board.add(group);
    return {
      element,
      button,
      symbol,
      material,
      geometry,
      logo,
      logoEdge,
      group,
      index,
      pose: { x: 0, z: 0, y: 0, scale: 1, relief: 1 },
      shown: false,
      hovered: false,
      focused: false,
      pressed: false,
      screenX: NaN,
      screenY: NaN,
      screenSize: NaN,
    };
  });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const readout = host.querySelector<HTMLOutputElement>('[data-skill-name]')!;
  const screen = new THREE.Vector3();
  let visible = true,
    frame = 0,
    lost = false;
  let stageWidth = stage.clientWidth,
    stageHeight = stage.clientHeight;
  let initialized = false;
  const setActive = (item: (typeof entries)[number]) => {
    readout.textContent = item.button.getAttribute('aria-label');
    entries.forEach((entry) =>
      entry.button.setAttribute('aria-pressed', String(entry === item)),
    );
  };
  const draw = () => {
    if (lost) return;
    const width = stageWidth,
      height = stageHeight;
    board.updateMatrixWorld();
    entries.forEach((item) => {
      item.group.position.set(item.pose.x, item.pose.y, item.pose.z);
      item.group.scale.setScalar(item.pose.scale);
      if (item.logo) {
        item.logo.scale.z = item.pose.relief;
        item.logo.position.y = 0.245;
      }
      if (!item.group.visible) return;
      screen
        .set(item.pose.x, 0.22, item.pose.z)
        .applyMatrix4(board.matrixWorld)
        .project(camera);
      const x = ((screen.x + 1) * width) / 2,
        y = ((1 - screen.y) * height) / 2;
      const size = Math.min(90, (width / (camera.right - camera.left)) * 0.95);
      if (!Number.isFinite(item.screenX) || Math.abs(x - item.screenX) > 0.2) {
        item.element.style.setProperty('--key-x', `${x}px`);
        item.screenX = x;
      }
      if (!Number.isFinite(item.screenY) || Math.abs(y - item.screenY) > 0.2) {
        item.element.style.setProperty('--key-y', `${y}px`);
        item.screenY = y;
      }
      if (size !== item.screenSize) {
        item.element.style.setProperty('--key-size', `${size}px`);
        item.screenSize = size;
      }
    });
    renderer.render(scene, camera);
  };
  const requestDraw = () => {
    if (frame || !visible || document.hidden || lost) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      draw();
    });
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (lost) return;
    if (reduced.matches) {
      tiltX.tween.pause();
      tiltY.tween.pause();
      board.rotation.x = board.rotation.y = 0;
      entries.forEach((item) => {
        gsap.killTweensOf(item.pose);
        item.pose.y = 0;
        item.pose.relief = item.pose.scale = 1;
      });
      layout();
    } else requestDraw();
  };
  const layout = () => {
    const width = stage.clientWidth,
      height = stage.clientHeight;
    stageWidth = width;
    stageHeight = height;
    if (!width || !height) return;
    const shown = entries.filter((item) => !item.element.hidden);
    const columns = Math.min(shown.length, width < 550 ? 4 : 6);
    const rows = Math.ceil(shown.length / columns);
    const aspect = width / height;
    camera.updateMatrixWorld();
    let horizontal = 0,
      vertical = 0;
    for (const x of [-1, 1])
      for (const y of [-0.45, 0.6])
        for (const z of [-1, 1]) {
          screen
            .set(
              (x * (columns * 1.14 + 0.4)) / 2,
              y,
              (z * (rows * 1.14 + 0.4)) / 2,
            )
            .applyMatrix4(camera.matrixWorldInverse);
          horizontal = Math.max(horizontal, Math.abs(screen.x));
          vertical = Math.max(vertical, Math.abs(screen.y));
        }
    const extent = Math.max(vertical, horizontal / aspect) * 1.08;
    camera.left = -extent * aspect;
    camera.right = extent * aspect;
    camera.top = extent;
    camera.bottom = -extent;
    camera.updateProjectionMatrix();
    const pixelRatio = Math.min(
      devicePixelRatio,
      3,
      Math.sqrt(2_500_000 / (width * height)),
    );
    if (renderer.getPixelRatio() !== pixelRatio)
      renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    plate.scale.set(columns * 1.14 + 0.4, 1, rows * 1.14 + 0.4);
    entries.forEach((item) => {
      item.group.visible = !item.element.hidden;
    });
    shown.forEach((item, index) => {
      const x = ((index % columns) - (columns - 1) / 2) * 1.14;
      const z = (Math.floor(index / columns) - (rows - 1) / 2) * 1.14;
      if (!item.shown || reduced.matches)
        Object.assign(item.pose, {
          x,
          z,
          y: reduced.matches || !initialized ? 0 : 0.3,
          scale: reduced.matches || !initialized ? 1 : 0.7,
        });
      gsap.to(item.pose, {
        x,
        z,
        y: 0,
        scale: 1,
        relief: 1,
        duration: reduced.matches || !initialized ? 0 : 0.65,
        delay: reduced.matches || !initialized ? 0 : index * 0.012,
        ease: 'expo.out',
        overwrite: true,
        onUpdate: requestDraw,
      });
    });
    entries.forEach((item) => {
      item.shown = !item.element.hidden;
    });
    const active =
      shown.find(
        (item) => item.button.getAttribute('aria-pressed') === 'true',
      ) ?? shown[0];
    if (active) setActive(active);
    draw();
    initialized = true;
  };
  const tiltX = gsap.quickTo(board.rotation, 'x', {
    duration: 0.3,
    ease: 'power3.out',
    onUpdate: requestDraw,
  });
  const tiltY = gsap.quickTo(board.rotation, 'y', {
    duration: 0.3,
    ease: 'power3.out',
    onUpdate: requestDraw,
  });
  let stageRect = stage.getBoundingClientRect();
  const measurePointer = () => {
    stageRect = stage.getBoundingClientRect();
  };
  const moveBoard = (event: PointerEvent) => {
    if (reduced.matches || event.pointerType === 'touch') return;
    tiltX((0.5 - (event.clientY - stageRect.top) / stageRect.height) * 0.07);
    tiltY(((event.clientX - stageRect.left) / stageRect.width - 0.5) * 0.09);
  };
  const resetBoard = () => {
    tiltX(0);
    tiltY(0);
  };
  stage.addEventListener('pointerenter', measurePointer);
  stage.addEventListener('pointermove', moveBoard, { passive: true });
  stage.addEventListener('pointerleave', resetBoard);
  const cleanups = entries.map((item) => {
    const settle = () => {
      gsap.killTweensOf(item.pose);
      item.button.dataset.keyState = item.pressed
        ? 'pressed'
        : item.hovered || item.focused
          ? 'sunken'
          : 'rest';
      gsap.to(item.pose, {
        y: reduced.matches
          ? 0
          : item.pressed
            ? -0.13
            : item.hovered || item.focused
              ? -0.065
              : 0,
        scale: item.pressed && !reduced.matches ? 0.99 : 1,
        relief: 1,
        duration: reduced.matches ? 0 : item.pressed ? 0.06 : 0.16,
        ease: 'power3.out',
        onUpdate: requestDraw,
      });
      requestDraw();
    };
    const enter = (event: PointerEvent) => {
      item.hovered = event.pointerType !== 'touch';
      setActive(item);
      settle();
    };
    const leave = () => {
      item.hovered = item.pressed = false;
      settle();
    };
    const focus = () => {
      item.focused = item.button.matches(':focus-visible');
      setActive(item);
      settle();
    };
    const blur = () => {
      item.focused = false;
      settle();
    };
    const down = () => {
      item.pressed = true;
      setActive(item);
      settle();
    };
    const up = () => {
      item.pressed = false;
      settle();
    };
    const click = (event: MouseEvent) => {
      setActive(item);
      if (event.detail !== 0 || reduced.matches) return;
      gsap.killTweensOf(item.pose);
      gsap
        .timeline({ onUpdate: requestDraw })
        .to(item.pose, { y: -0.13, scale: 0.99, duration: 0.06 })
        .to(item.pose, {
          y: item.focused ? -0.065 : 0,
          scale: 1,
          duration: 0.16,
          ease: 'power3.out',
        });
    };
    const handlers = {
      pointerenter: enter,
      pointerleave: leave,
      focus,
      blur,
      pointerdown: down,
      pointerup: up,
      pointercancel: up,
      click,
    };
    Object.entries(handlers).forEach(([name, handler]) =>
      item.button.addEventListener(name, handler as EventListener),
    );
    return () =>
      Object.entries(handlers).forEach(([name, handler]) =>
        item.button.removeEventListener(name, handler as EventListener),
      );
  });
  const theme = () => {
    plateMaterial.color.setHex(
      document.documentElement.dataset.theme === 'dark' ? 0x192630 : 0xc4cdd1,
    );
    draw();
  };
  const themeObserver = new MutationObserver(theme);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  const resize = new ResizeObserver(layout);
  resize.observe(stage);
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
    entries.forEach((item) => delete item.symbol.dataset.extruded);
  };
  canvas.addEventListener('webglcontextlost', contextLost);
  host.addEventListener('skills-layout', layout);
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  host.dataset.renderer = 'three';
  theme();
  layout();
  sync();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    themeObserver.disconnect();
    host.removeEventListener('skills-layout', layout);
    reduced.removeEventListener('change', sync);
    document.removeEventListener('visibilitychange', sync);
    canvas.removeEventListener('webglcontextlost', contextLost);
    cleanups.forEach((clean) => clean());
    tiltX.tween.kill();
    tiltY.tween.kill();
    stage.removeEventListener('pointerenter', measurePointer);
    stage.removeEventListener('pointermove', moveBoard);
    stage.removeEventListener('pointerleave', resetBoard);
    entries.forEach((item) => {
      gsap.killTweensOf(item.pose);
      item.geometry?.dispose();
      item.material.dispose();
      item.logoEdge.dispose();
      delete item.symbol.dataset.extruded;
    });
    bodyGeometry.dispose();
    plateGeometry.dispose();
    plateMaterial.dispose();
    logoMaterial.dispose();
    renderer.dispose();
  };
}
