/**
 * Returns the (x, y) coordinate at parameter t in [0, 1) along the
 * perimeter of a rounded rectangle of size (w, h) and corner radius r.
 *
 * Marked as a Reanimated worklet so it can run on the UI thread inside
 * useAnimatedProps without crossing the JS bridge per frame.
 */
export function pointOnPerimeter(t: number, w: number, h: number, r: number) {
  'worklet';
  const cr = Math.min(r, Math.min(w, h) / 2);
  const sw = Math.max(w - 2 * cr, 0);
  const sh = Math.max(h - 2 * cr, 0);
  const arc = (Math.PI * cr) / 2;
  const total = 2 * sw + 2 * sh + 4 * arc;
  let d = ((t % 1) + 1) % 1;
  d = d * total;
  if (d < sw) return { x: cr + d, y: 0 };
  d -= sw;
  if (d < arc) {
    const a = (d / arc) * (Math.PI / 2) - Math.PI / 2;
    return { x: w - cr + Math.cos(a) * cr, y: cr + Math.sin(a) * cr };
  }
  d -= arc;
  if (d < sh) return { x: w, y: cr + d };
  d -= sh;
  if (d < arc) {
    const a = (d / arc) * (Math.PI / 2);
    return { x: w - cr + Math.cos(a) * cr, y: h - cr + Math.sin(a) * cr };
  }
  d -= arc;
  if (d < sw) return { x: w - cr - d, y: h };
  d -= sw;
  if (d < arc) {
    const a = (d / arc) * (Math.PI / 2) + Math.PI / 2;
    return { x: cr + Math.cos(a) * cr, y: h - cr + Math.sin(a) * cr };
  }
  d -= arc;
  if (d < sh) return { x: 0, y: h - cr - d };
  d -= sh;
  const a = (d / arc) * (Math.PI / 2) + Math.PI;
  return { x: cr + Math.cos(a) * cr, y: cr + Math.sin(a) * cr };
}
