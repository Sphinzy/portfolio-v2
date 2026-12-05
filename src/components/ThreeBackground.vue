<script setup>
import { onMounted, onUnmounted, ref, watch } from "vue";
import * as THREE from "three";

const props = defineProps({
  theme: {
    type: String,
    default: "dark",
  },
});

const canvasContainer = ref(null);

let renderer = null;
let scene = null;
let camera = null;
let animationFrameId = null;
let heroGroup = null;
let coreMesh = null;
let wireframeMesh = null;
let ringOne = null;
let ringTwo = null;
let particles = null;
let particleMaterial = null;
let wireframeMaterial = null;
let coreMaterial = null;
let ringMatOne = null;
let ringMatTwo = null;

const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
let scrollProgress = 0;

function applyThemeColors(theme) {
  if (!wireframeMaterial || !particleMaterial || !coreMaterial || !ringMatOne || !ringMatTwo) {
    return;
  }
  const isLight = theme === "light";
  wireframeMaterial.color.setHex(isLight ? 0x4f46e5 : 0x818cf8);
  wireframeMaterial.opacity = isLight ? 0.34 : 0.42;

  coreMaterial.color.setHex(isLight ? 0x6366f1 : 0x312e81);
  coreMaterial.emissive.setHex(isLight ? 0x38bdf8 : 0x1e1b4b);
  coreMaterial.opacity = isLight ? 0.25 : 0.55;

  ringMatOne.color.setHex(isLight ? 0x0891b2 : 0x22d3ee);
  ringMatOne.opacity = isLight ? 0.32 : 0.45;

  ringMatTwo.color.setHex(isLight ? 0x9333ea : 0xa855f7);
  ringMatTwo.opacity = isLight ? 0.28 : 0.38;

  particleMaterial.color.setHex(isLight ? 0x4f46e5 : 0x93c5fd);
  particleMaterial.opacity = isLight ? 0.32 : 0.48;
}

function handleMouseMove(e) {
  mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
}

function handleScroll() {
  const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  scrollProgress = window.scrollY / maxScroll;
}

function handleResize() {
  if (!renderer || !camera) return;
  const width = window.innerWidth;
  const height = window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  if (heroGroup) {
    heroGroup.position.x = width < 960 ? 0 : 2.35;
    heroGroup.scale.setScalar(width < 640 ? 0.72 : 1);
  }
}

onMounted(() => {
  const container = canvasContainer.value;
  if (!container) return;

  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  try {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x22d3ee, 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa855f7, 1.8);
    rimLight.position.set(-5, -4, 3);
    scene.add(rimLight);

    // Central 3D Sculptural Group
    heroGroup = new THREE.Group();
    heroGroup.position.x = window.innerWidth < 960 ? 0 : 2.35;
    heroGroup.scale.setScalar(window.innerWidth < 640 ? 0.72 : 1);
    scene.add(heroGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1);
    coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x312e81,
      emissive: 0x1e1b4b,
      roughness: 0.18,
      metalness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      transparent: true,
      opacity: 0.55,
      flatShading: true,
    });
    coreMesh = new THREE.Mesh(coreGeo, coreMaterial);
    heroGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.78, 1);
    wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.42,
    });
    wireframeMesh = new THREE.Mesh(wireGeo, wireframeMaterial);
    heroGroup.add(wireframeMesh);

    const ringGeoOne = new THREE.TorusGeometry(2.45, 0.018, 16, 120);
    ringMatOne = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.45,
    });
    ringOne = new THREE.Mesh(ringGeoOne, ringMatOne);
    ringOne.rotation.x = Math.PI * 0.36;
    ringOne.rotation.y = Math.PI * 0.18;
    heroGroup.add(ringOne);

    const ringGeoTwo = new THREE.TorusGeometry(2.85, 0.014, 16, 120);
    ringMatTwo = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.38,
    });
    ringTwo = new THREE.Mesh(ringGeoTwo, ringMatTwo);
    ringTwo.rotation.x = -Math.PI * 0.28;
    ringTwo.rotation.y = -Math.PI * 0.22;
    heroGroup.add(ringTwo);

    // Ambient depth particles
    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleMaterial = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.04,
      transparent: true,
      opacity: 0.48,
    });
    particles = new THREE.Points(particleGeo, particleMaterial);
    scene.add(particles);

    applyThemeColors(props.theme);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      if (!reducedMotion) {
        coreMesh.rotation.y = elapsed * 0.18 + mouse.x * 0.35;
        coreMesh.rotation.x = elapsed * 0.1 + mouse.y * 0.25;

        wireframeMesh.rotation.y = -elapsed * 0.12 + mouse.x * 0.25;
        wireframeMesh.rotation.z = elapsed * 0.08;

        ringOne.rotation.z = elapsed * 0.16;
        ringTwo.rotation.z = -elapsed * 0.12;

        heroGroup.position.y = Math.sin(elapsed * 0.9) * 0.18 - scrollProgress * 1.1;
        particles.rotation.y = elapsed * 0.02 + mouse.x * 0.06;
        particles.rotation.x = mouse.y * 0.04;
      }

      camera.position.x = mouse.x * 0.32;
      camera.position.y = -mouse.y * 0.22;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();
  } catch {
    // Gracefully fall back to CSS ambient orbs if WebGL is unavailable
  }
});

watch(
  () => props.theme,
  (newTheme) => {
    applyThemeColors(newTheme);
  }
);

onUnmounted(() => {
  if (animationFrameId) cancelAnimationFrame(animationFrameId);
  window.removeEventListener("mousemove", handleMouseMove);
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", handleResize);

  if (scene) {
    scene.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }
  if (renderer) {
    renderer.dispose();
    if (renderer.domElement?.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  }
});
</script>

<template>
  <div ref="canvasContainer" class="three-bg-canvas" aria-hidden="true"></div>
</template>

<style scoped>
.three-bg-canvas {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}
</style>
