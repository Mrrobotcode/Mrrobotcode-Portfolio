import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';

export function logoGeometry(svg: SVGElement, size: number, depth = 0.08) {
  const use = svg.querySelector('use');
  const href = use?.getAttribute('href') || use?.getAttribute('xlink:href');
  const source = href?.startsWith('#')
    ? document.getElementById(href.slice(1))
    : svg;
  if (!source) return null;
  const viewBox = svg.getAttribute('viewBox') || '0 0 128 128';
  const data = new SVGLoader().parse(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${source.innerHTML.replaceAll('currentColor', '#000000')}</svg>`,
  );
  const shapes = data.paths
    .filter(
      (path) =>
        (path.userData?.style as { fill?: string } | undefined)?.fill !==
        'none',
    )
    .flatMap((path) => path.toShapes());
  if (!shapes.length) return null;
  const viewWidth = Number(viewBox.split(/[ ,]+/)[2]) || 128;
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: viewWidth * depth,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: viewWidth * 0.009,
    bevelThickness: viewWidth * 0.009,
    steps: 1,
    curveSegments: 8,
  });
  geometry.computeBoundingBox();
  const box = geometry.boundingBox!.getSize(new THREE.Vector3());
  const scale = size / Math.max(box.x, box.y);
  geometry.center();
  geometry.rotateX(Math.PI);
  geometry.scale(scale, scale, scale);
  return geometry;
}

export function technologyColor(name: string) {
  const colors: Record<string, number> = {
    html: 0xc84622,
    css: 0x205fbb,
    javascript: 0xa47a0a,
    typescript: 0x2866a4,
    tailwind: 0x087e91,
    bootstrap: 0x65529c,
    figma: 0xa74554,
    csharp: 0x4c7b35,
    dotnet: 0x5650a1,
    node: 0x397b37,
    express: 0x30343b,
    sql: 0x285c85,
    mysql: 0x246c8e,
    sqlserver: 0xa43e3e,
    postgresql: 0x3b6583,
    supabase: 0x287c5a,
    apache: 0xa44950,
    docker: 0x147caa,
    netlify: 0x087c7e,
    git: 0xc54c30,
    npm: 0xb4373a,
    pnpm: 0x9b7024,
  };
  return (
    colors[name] ??
    [0x287b8d, 0x3b785b, 0x98552e, 0x3a5f9a, 0x6d567f][name.length % 5]!
  );
}
