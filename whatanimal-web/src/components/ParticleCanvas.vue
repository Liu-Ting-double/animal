<template>
  <canvas ref="canvasRef" class="particle-canvas"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const canvasRef = ref(null);
let ctx = null;
let particles = [];
let mouse = { x: -1000, y: -1000 };
let animId = null;

const COLORS = [
  "rgba(168,230,207,0.35)",
  "rgba(212,184,224,0.3)",
  "rgba(245,216,154,0.3)",
  "rgba(248,196,180,0.3)",
  "rgba(168,230,207,0.2)",
];

const PAWS = ["🐾", "🐱", "🐕", "🦫", "🦉", "🦊", "🐝", "🐨"];

class Particle {
  constructor(w, h) {
    this.reset(w, h);
    this.y = Math.random() * h;
  }
  reset(w, h) {
    this.x = Math.random() * w;
    this.y = h + 20;
    this.size = 10 + Math.random() * 16;
    this.speedY = -(0.15 + Math.random() * 0.35);
    this.speedX = (Math.random() - 0.5) * 0.3;
    this.opacity = 0.15 + Math.random() * 0.25;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.symbol = PAWS[Math.floor(Math.random() * PAWS.length)];
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 0.005 + Math.random() * 0.01;
  }
  update(w, h) {
    this.y += this.speedY;
    this.wobble += this.wobbleSpeed;
    this.x += this.speedX + Math.sin(this.wobble) * 0.15;

    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 120) {
      const force = (120 - dist) / 120;
      this.x += (dx / dist) * force * 0.8;
      this.y += (dy / dist) * force * 0.8;
    }

    if (this.y < -30 || this.x < -30 || this.x > w + 30) {
      this.reset(w, h);
    }
  }
  draw(ctx) {
    ctx.globalAlpha = this.opacity;
    ctx.font = `${this.size}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.symbol, this.x, this.y);
  }
}

function initParticles(w, h) {
  const count = Math.min(Math.floor((w * h) / 18000), 35);
  particles = Array.from({ length: count }, () => new Particle(w, h));
}

function animate() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  for (const p of particles) {
    p.update(w, h);
    p.draw(ctx);
  }
  ctx.globalAlpha = 1;
  animId = requestAnimationFrame(animate);
}

function handleResize() {
  const canvas = canvasRef.value;
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles(canvas.width, canvas.height);
}

function handleMouseMove(e) {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
}

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  ctx = canvas.getContext("2d");
  handleResize();
  animate();
  window.addEventListener("resize", handleResize);
  window.addEventListener("mousemove", handleMouseMove);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(animId);
  window.removeEventListener("resize", handleResize);
  window.removeEventListener("mousemove", handleMouseMove);
});
</script>

<style scoped>
.particle-canvas {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}
</style>
