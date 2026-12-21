/**
 * Lightweight WebGL / device capability check for graceful fallback on weak devices.
 */
export function detect3DCapability() {
  if (typeof window === 'undefined') {
    return { supported: false, reason: 'ssr', tier: 'low' };
  }

  // Respect explicit reduced motion preference
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    return { supported: false, reason: 'reduced-motion', tier: 'low' };
  }

  // Very constrained mobile/embedded hardware check
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  if (cores <= 2 && memory <= 2) {
    return { supported: false, reason: 'low-spec', tier: 'low' };
  }

  // WebGL context availability check
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('experimental-webgl');
    if (!gl) {
      return { supported: false, reason: 'no-webgl', tier: 'low' };
    }
    const tier = cores >= 6 && memory >= 6 ? 'high' : 'medium';
    return { supported: true, reason: 'ok', tier };
  } catch {
    return { supported: false, reason: 'webgl-error', tier: 'low' };
  }
}
