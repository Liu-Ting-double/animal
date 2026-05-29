<template>
  <div class="max-w-2xl mx-auto px-4 py-8 min-h-screen">
    <div class="text-center mb-8">
      <h1 class="text-3xl font-extrabold mb-2" style="color: var(--c-text)">全部动物人格</h1>
      <p class="text-sm" style="color: var(--c-text-secondary)">共 20 种，看看你是哪一种？</p>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <div
        v-for="(p, code, index) in personalities"
        :key="code"
        class="personality-card group relative rounded-2xl p-5 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-lg stagger-in"
        :class="cardClass(p.rarity)"
        :style="{ animationDelay: (index % 6) * 60 + 'ms', borderColor: rarityBorderColor(p.rarity, p.themeColor) }"
      >
        <!-- Rare shimmer overlay -->
        <div v-if="p.rarity === 'rare'" class="shimmer-overlay" />

        <div class="relative z-10">
          <div
            class="text-4xl mb-3 transition-transform duration-300 group-hover:scale-110"
          >
            {{ p.emoji }}
          </div>
          <h3 class="font-bold text-base mb-1" style="color: var(--c-text)">{{ p.name }}</h3>
          <p class="text-xs leading-relaxed mb-3" style="color: var(--c-text-muted)">
            「{{ p.tagline }}」
          </p>
          <span
            class="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold"
            :class="rarityBadgeClass(p.rarity)"
          >
            {{ { common: '常见', normal: '普通', rare: '✨ 稀有' }[p.rarity] }}
          </span>
        </div>
      </div>
    </div>

    <button
      @click="$router.push('/')"
      class="mt-10 w-full py-3.5 rounded-full font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
      style="border: 2px solid var(--c-border); color: var(--c-text-secondary); background: var(--c-bg-card)"
    >
      ← 返回首页
    </button>
  </div>
</template>

<script setup>
import personalities from "@/data/personalities.js";

function cardClass(rarity) {
  return {
    "card-common": rarity === "common",
    "card-normal": rarity === "normal",
    "card-rare": rarity === "rare",
  };
}

function rarityBorderColor(rarity, color) {
  if (rarity === "rare") return color || "#c084fc";
  if (rarity === "normal") return "#93c5fd";
  return "var(--c-border)";
}

function rarityBadgeClass(rarity) {
  return {
    common: "rarity-common",
    normal: "rarity-normal",
    rare: "rarity-rare",
  }[rarity];
}
</script>

<style scoped>
.personality-card {
  background: var(--c-bg-card);
  border: 2px solid var(--c-border);
  position: relative;
  overflow: hidden;
}

.card-common {
  background: var(--c-bg-card);
}

.card-normal {
  background: linear-gradient(135deg, var(--c-bg-card), rgba(147, 197, 253, 0.08));
}

.card-rare {
  background: linear-gradient(135deg, var(--c-bg-card), rgba(192, 132, 252, 0.08));
  animation: glowPulse 3s ease-in-out infinite;
}

.shimmer-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 25%,
    rgba(255, 255, 255, 0.12) 37%,
    transparent 63%
  );
  background-size: 200% 100%;
  animation: shimmer 3s ease-in-out infinite;
}

.rarity-common {
  background: var(--c-bg);
  color: var(--c-text-muted);
}
.rarity-normal {
  background: rgba(147, 197, 253, 0.15);
  color: #60a5fa;
}
.rarity-rare {
  background: linear-gradient(135deg, rgba(192, 132, 252, 0.15), rgba(251, 191, 36, 0.1));
  color: #a78bfa;
}
</style>
