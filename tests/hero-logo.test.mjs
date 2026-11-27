import test from 'node:test';
import assert from 'node:assert/strict';
import { PerspectiveCamera, Vector3 } from 'three';
import {
  logoCameraDistance,
  logoFieldOfView,
  logoFloat,
} from '../src/scripts/logo-layout.ts';

test('the enlarged logo and float stay inside the camera at narrow and wide sizes', () => {
  for (const aspect of [272 / 260, 342 / 260, 620 / 300, 560 / 400, 2.4]) {
    for (const radius of [1, 1.8, 2.5]) {
      const camera = new PerspectiveCamera(logoFieldOfView, aspect, 0.1, 40);
      camera.position.z = logoCameraDistance(aspect, radius);
      camera.updateMatrixWorld();
      for (const float of [-logoFloat, logoFloat])
        for (const x of [-radius, radius])
          for (const y of [-radius, radius])
            for (const z of [-radius, radius]) {
              const projected = new Vector3(x, y + float, z).project(camera);
              assert.ok(
                Math.abs(projected.x) < 0.98 &&
                  Math.abs(projected.y) < 0.98 &&
                  Math.abs(projected.z) < 1,
                `cropped at aspect ${aspect}, radius ${radius}`,
              );
            }
    }
  }
});
