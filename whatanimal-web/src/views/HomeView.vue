<template>
  <div class="home-page relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
    <ParticleCanvas />

    <div class="relative z-10 text-center max-w-lg">
      <!-- Logo: breathing paw -->
      <div
        class="stagger-in relative inline-block mb-6 cursor-pointer group"
        @mouseenter="showBubble = true"
        @mouseleave="showBubble = false"
      >
        <div class="text-7xl" style="animation: breathe 3s ease-in-out infinite">🐾</div>
        <transition name="bubble">
          <div
            v-if="showBubble"
            class="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium shadow-lg"
            style="background: var(--c-bg-card); color: var(--c-accent); border: 1px solid var(--c-border)"
          >
            找到你的灵魂动物 ✨
          </div>
        </transition>
      </div>

      <!-- Title -->
      <h1 class="stagger-in text-5xl font-extrabold mb-3 tracking-tight" style="font-family: var(--font-main)">
        <span style="color: var(--c-text)">What</span><span style="color: var(--c-accent)">Animal</span>
      </h1>

      <!-- Subtitle -->
      <p class="stagger-in text-xl font-semibold mb-2" style="color: var(--c-text)">
        你是什么动物？
      </p>
      <p class="stagger-in text-sm mb-2" style="color: var(--c-text-secondary)">
        从 15 个性格维度，解锁你的专属灵魂动物
      </p>
      <p class="stagger-in text-xs mb-10 italic" style="color: var(--c-text-muted)">
        别让标签定义你，让动物人格说出你的心里话
      </p>

      <!-- CTA Button -->
      <div class="stagger-in relative inline-block">
        <button
          @click="startQuiz"
          class="cta-btn relative overflow-hidden px-12 py-4 rounded-full text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
          @mousedown="addRipple"
        >
          🐾 开始测试
          <span v-for="r in ripples" :key="r.id" class="ripple-effect" :style="r.style" />
        </button>
      </div>

      <!-- Slogan under button -->
      <p class="stagger-in text-xs mt-4 mb-8" style="color: var(--c-text-muted)">
        20 种动物人格 · 50+ 趣味问答 · 2 分钟发现真实的你
      </p>

      <!-- Bottom links -->
      <div class="stagger-in flex gap-8 justify-center">
        <router-link
          to="/types"
          class="flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:scale-105"
          style="color: var(--c-text-secondary)"
        >
          <span class="text-base">📋</span>
          <span>全部人格</span>
        </router-link>
        <router-link
          to="/rank"
          class="flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:scale-105"
          style="color: var(--c-text-secondary)"
        >
          <span class="text-base">🏆</span>
          <span>排行榜</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import ParticleCanvas from "@/components/ParticleCanvas.vue";

const router = useRouter();
const showBubble = ref(false);
const ripples = ref([]);
let rippleId = 0;

function startQuiz() {
  router.push("/quiz");
}

function addRipple(e) {
  const rect = e.target.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const id = rippleId++;
  ripples.value.push({
    id,
    style: {
      left: x + "px",
      top: y + "px",
    },
  });
  setTimeout(() => {
    ripples.value = ripples.value.filter((r) => r.id !== id);
  }, 600);
}
</script>

<style scoped>
.cta-btn {
  background: linear-gradient(135deg, var(--c-accent), #4ecdc4);
  border: none;
  cursor: pointer;
}
.cta-btn:hover {
  background: linear-gradient(135deg, var(--c-accent-hover), #3dbdb5);
}
.dark .cta-btn {
  background: linear-gradient(135deg, #4ecdc4, var(--c-accent));
}

.ripple-effect {
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  transform: translate(-50%, -50%) scale(0);
  animation: ripple 0.6s ease-out forwards;
  pointer-events: none;
}

.bubble-enter-active {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.bubble-leave-active {
  transition: all 0.2s ease-in;
}
.bubble-enter-from,
.bubble-leave-to {
  opacity: 0;
  transform: translate(-50%, 8px) scale(0.9);
}
</style>
