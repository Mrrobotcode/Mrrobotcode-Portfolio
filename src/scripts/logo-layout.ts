export const logoFieldOfView = 37;
export const logoFloat = 0.12;

export function logoCameraDistance(aspect: number, radius: number) {
  const tangent = Math.tan((logoFieldOfView * Math.PI) / 360);
  return (
    radius +
    Math.max(radius / (tangent * aspect), (radius + logoFloat) / tangent) * 1.14
  );
}
