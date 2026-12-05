import { ref, computed } from "vue";

/**
 * Lightweight 3D perspective tilt + specular glare composable for interactive cards.
 * @param {number} maxTilt - Maximum tilt angle in degrees.
 */
export function useTilt3D(maxTilt = 8) {
  const rotateX = ref(0);
  const rotateY = ref(0);
  const glareX = ref(50);
  const glareY = ref(50);
  const isHovered = ref(false);

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  function onMouseMove(event) {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    rotateY.value = Number(((x - 0.5) * maxTilt * 2).toFixed(2));
    rotateX.value = Number(((0.5 - y) * maxTilt * 2).toFixed(2));
    glareX.value = Math.round(x * 100);
    glareY.value = Math.round(y * 100);
    isHovered.value = true;
  }

  function onMouseLeave() {
    rotateX.value = 0;
    rotateY.value = 0;
    glareX.value = 50;
    glareY.value = 50;
    isHovered.value = false;
  }

  const cardStyle = computed(() => ({
    transform: `perspective(1000px) rotateX(${rotateX.value}deg) rotateY(${rotateY.value}deg) translateZ(0)`,
    "--glare-x": `${glareX.value}%`,
    "--glare-y": `${glareY.value}%`,
  }));

  return {
    cardStyle,
    isHovered,
    onMouseMove,
    onMouseLeave,
  };
}
