export type SceneMode = "hero" | "project";
export type Triple = [number, number, number];

export type SceneInput = {
  progress: number;
  pointer: [number, number];
  compact: boolean;
  active: boolean;
  modelReady: boolean;
  invalidate?: () => void;
};

export const heroKeyframes = [
  { at: 0, position: [0, 0, 0], rotation: [32, -24, -8], scale: 1, camera: [0, .30, 6.55], target: [0, .05, 0], explosion: 0 },
  { at: .16, position: [0, .03, 0], rotation: [34, -17, -6], scale: 1, camera: [.10, .34, 6.45], target: [0, .06, 0], explosion: 0 },
  { at: .38, position: [.03, .08, 0], rotation: [39, 3, -3], scale: 1.02, camera: [.34, .55, 6.25], target: [0, .10, 0], explosion: .16 },
  { at: .62, position: [.04, .12, 0], rotation: [43, 29, 0], scale: 1.02, camera: [.62, .82, 6.45], target: [0, .12, 0], explosion: .72 },
  { at: .82, position: [.06, .08, 0], rotation: [46, 46, 2], scale: .97, camera: [.78, .92, 6.75], target: [0, .10, 0], explosion: 1 },
  { at: 1, position: [.08, .04, 0], rotation: [47, 52, 2], scale: .94, camera: [.82, .94, 6.95], target: [0, .08, 0], explosion: 1 },
] satisfies { at: number; position: Triple; rotation: Triple; scale: number; camera: Triple; target: Triple; explosion: number }[];

export const clampProgress = (value: number) => Math.max(0, Math.min(1, value));

export function sceneProgress(top: number, height: number, viewport: number, stickyHeight = 0, stickyTop = 0) {
  return stickyHeight > 0
    ? clampProgress((stickyTop - top) / Math.max(1, height - stickyHeight))
    : clampProgress((viewport - top) / (viewport + height));
}

export function timelineSegment(progress: number) {
  const p = clampProgress(progress);
  const index = Math.max(0, heroKeyframes.findIndex((frame) => frame.at >= p) - 1);
  const from = heroKeyframes[index];
  const to = heroKeyframes[index + 1];
  const t = clampProgress((p - from.at) / (to.at - from.at));
  return { from, to, index, mix: t * t * (3 - 2 * t) };
}

export function framedCameraDistance(aspect: number, distance: number) {
  // Preserve the horizontal silhouette in narrow hosts, including the exploded pose.
  return distance * Math.max(1, 1.1 / Math.max(.1, aspect));
}
