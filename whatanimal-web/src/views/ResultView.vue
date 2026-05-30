<template>
  <div class="max-w-xl mx-auto px-4 py-8 min-h-screen">
    <!-- Animal Card -->
    <div class="result-card rounded-3xl shadow-lg p-8 text-center mb-6 relative overflow-hidden">
      <div class="result-glow" :style="{ background: personality.themeColor + '20' }" />
      <div class="relative z-10">
        <div class="text-8xl mb-4 emoji-breathe">{{ personality.emoji }}</div>
        <h1 class="text-3xl font-extrabold mb-1" style="color: var(--c-text)">{{ personality.name }}</h1>
        <p class="text-sm mb-4" style="color: var(--c-text-secondary)">「{{ personality.tagline }}」</p>
        <span
          class="inline-block px-4 py-1 rounded-full text-xs font-bold"
          :class="rarityClass"
        >
          {{ rarityText }}
        </span>
      </div>
    </div>

    <!-- Description -->
    <div class="rounded-2xl shadow-md p-6 mb-6" style="background: var(--c-bg-card)">
      <p class="leading-relaxed mb-5 text-sm" style="color: var(--c-text-secondary)">
        {{ personality.description }}
      </p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="t in personality.traits"
          :key="t"
          class="trait-pill px-4 py-1.5 rounded-full text-sm font-semibold"
          :style="{
            background: `linear-gradient(135deg, ${personality.themeColor}25, ${personality.themeColor}10)`,
            color: personality.themeColor,
            border: `1px solid ${personality.themeColor}30`
          }"
        >
          {{ t }}
        </span>
      </div>
    </div>

    <!-- Radar Chart -->
    <div class="rounded-2xl shadow-md p-6 mb-6" style="background: var(--c-bg-card)">
      <h3 class="text-lg font-bold mb-1" style="color: var(--c-text)">你的 15 维度画像</h3>
      <p class="text-xs mb-4" style="color: var(--c-text-muted)">基于你的答题数据生成</p>
      <RadarChart :scores="result.rawScores" :avgScores="avgScores" :color="personality.themeColor" />
      <p v-if="avgLoading" class="text-xs text-center mt-2" style="color: var(--c-text-muted)">
        正在加载社区对比数据...
      </p>
      <p v-else-if="avgScores" class="text-xs text-center mt-2" style="color: var(--c-text-muted)">
        灰色虚线 = 同人格社区平均（{{ avgScores.count }} 人）
      </p>
    </div>

    <!-- Insight text -->
    <div
      class="rounded-2xl p-5 mb-6 text-center text-sm font-medium"
      :style="{
        background: `linear-gradient(135deg, ${personality.themeColor}12, ${personality.themeColor}06)`,
        color: personality.themeColor,
        border: `1px solid ${personality.themeColor}20`
      }"
    >
      {{ insightText }}
    </div>

    <!-- Strengths & Weaknesses -->
    <div class="grid grid-cols-2 gap-4 mb-8">
      <div class="rounded-xl p-5" style="background: rgba(107, 196, 166, 0.08)">
        <h4 class="font-bold text-sm mb-3" style="color: var(--c-accent)">优势</h4>
        <ul class="space-y-1.5">
          <li v-for="s in personality.strengths" :key="s" class="text-xs" style="color: var(--c-text-secondary)">
            · {{ s }}
          </li>
        </ul>
      </div>
      <div class="rounded-xl p-5" style="background: rgba(251, 146, 60, 0.08)">
        <h4 class="font-bold text-sm mb-3" style="color: #fb923c">需要注意</h4>
        <ul class="space-y-1.5">
          <li v-for="w in personality.weaknesses" :key="w" class="text-xs" style="color: var(--c-text-secondary)">
            · {{ w }}
          </li>
        </ul>
      </div>
    </div>

    <!-- Share prompt -->
    <div
      class="text-center text-sm mb-6 py-4 rounded-2xl"
      style="background: var(--c-bg); color: var(--c-text-muted)"
    >
      快把你的「{{ personality.name }}」人格分享给朋友，看看你们是不是同类？ 🐾
    </div>

    <!-- Actions -->
    <div class="flex flex-col gap-3">
      <button
        @click="generateShareImage"
        :disabled="generating"
        class="w-full py-3.5 rounded-full font-bold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] disabled:opacity-50"
        style="background: linear-gradient(135deg, #6366f1, #8b5cf6)"
      >
        {{ generating ? '生成中...' : '生成分享图' }}
      </button>
      <button
        @click="submitToRank"
        class="w-full py-3.5 rounded-full font-bold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
        :style="{ background: `linear-gradient(135deg, ${personality.themeColor}, ${personality.themeColor}dd)` }"
      >
        提交到排行榜
      </button>
      <button
        @click="retake"
        class="w-full py-3.5 rounded-full font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        style="border: 2px solid var(--c-border); color: var(--c-text-secondary); background: var(--c-bg-card)"
      >
        再测一次
      </button>
    </div>

    <!-- Hidden Share Card -->
    <div ref="shareCardRef" class="share-card">
      <div class="share-card-bg" :style="{ background: `linear-gradient(160deg, ${personality.themeColor}20, ${personality.themeColor}08)` }" />
      <div class="share-blob share-blob-1" :style="{ background: personality.themeColor + '12' }" />
      <div class="share-blob share-blob-2" :style="{ background: personality.themeColor + '0d' }" />
      <div class="share-blob share-blob-3" :style="{ background: personality.themeColor + '0a' }" />
      <div class="share-blob share-blob-4" :style="{ background: personality.themeColor + '0f' }" />
      <div class="share-card-inner">
        <div class="share-emoji">{{ personality.emoji }}</div>
        <h2 class="share-name">{{ personality.name }}</h2>
        <p class="share-tagline">「{{ personality.tagline }}」</p>
        <div class="share-traits">
          <span
            v-for="t in personality.traits"
            :key="t"
            class="share-trait"
          >{{ t }}</span>
        </div>
        <p class="share-desc">{{ personality.description }}</p>
        <div class="share-rarity">
          {{ rarityText ? '✨ ' + rarityText + '人格' : '' }}
        </div>
        <div class="share-brand">
          <span class="share-brand-name">WhatAnimal</span>
          <span class="share-brand-sub">你是什么动物 · 15维度性格测试</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import html2canvas from "html2canvas";
import personalities from "@/data/personalities.js";
import { getLatestResult } from "@/utils/storage.js";
import RadarChart from "@/components/RadarChart.vue";

const route = useRoute();
const router = useRouter();
const shareCardRef = ref(null);
const generating = ref(false);

const result = computed(() => getLatestResult());
const personality = computed(
  () => personalities[route.params.type] || personalities.CAT
);

const avgScores = ref(null);
const avgLoading = ref(true);

onMounted(async () => {
  try {
    const res = await fetch(`/api/stats/avg-scores?type=${route.params.type}`);
    if (res.ok) {
      const data = await res.json();
      if (data.avgScores) avgScores.value = data;
    }
  } catch {} finally {
    avgLoading.value = false;
  }
});

const rarityText = computed(() => {
  const map = { common: "常见", normal: "普通", rare: "✨ 稀有" };
  return map[personality.value.rarity] || "";
});

const rarityClass = computed(() => {
  const map = {
    common: "rarity-common",
    normal: "rarity-normal",
    rare: "rarity-rare",
  };
  return map[personality.value.rarity] || "";
});

const insightText = computed(() => {
  const insights = {
    CAT: "你的独立性和自我边界感拉满，是典型的高冷细腻型人格。",
    SHIBA: "你的乐观和社交电量爆表，是人群中的快乐源泉。",
    CAPY: "你的情绪稳定性极高，是团队里的定海神针。",
    HONEY: "你的勇气值和行动力拉满，是天生的开拓者。",
    OWL: "你的深度思考能力和独立性极强，是夜晚的思考者。",
    HEDGE: "你的敏感度和忠诚度都很高，是典型的外冷内热型人格。",
    SLOTH: "你的心态极好，不焦虑不内耗，是稳重的代名词。",
    SWAN: "你的自律和精致程度让人佩服，是优雅的努力派。",
    DODO: "你的乐观和天真让人羡慕，是快乐的终极形态。",
    DOLPH: "你的情商和治愈力拉满，是天生的情绪感知器。",
    OCTO: "你的多线程处理能力和适应力极强，是效率达人。",
    PARA: "你的社交电量和记忆力超群，是人群中的气氛担当。",
    POLAR: "你的可靠性和保护力让人安心，是值得信赖的守护者。",
    RACCO: "你的好奇心和探索欲爆棚，是天生的探索者。",
    FOX: "你的聪明和洞察力让人佩服，是社交场上的高手。",
    BEE: "你的自律和执行力爆表，是效率界的天花板。",
    KOALA: "你的心态好到让人羡慕，关键时刻总能出人意料。",
    CROW: "你的洞察力和独立思考能力极强，是被误解的天才。",
    FALCON: "你的目标感和执行力让人敬畏，是精准的猎手。",
    JELLY: "你的适应力和心态极好，是随缘生活的艺术家。",
  };
  return insights[personality.value.code] || "你的独特性格组合，让你成为独一无二的存在。";
});

async function submitToRank() {
  try {
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: personality.value.code,
        scores: result.value.rawScores,
        lmh: result.value.lmhProfile,
      }),
    });
    const data = await res.json();
    if (data.success) alert("提交成功！");
  } catch {
    alert("提交失败，请稍后重试");
  }
}

function retake() {
  router.push("/quiz");
}

async function generateShareImage() {
  if (!shareCardRef.value || generating.value) return;
  generating.value = true;
  try {
    const canvas = await html2canvas(shareCardRef.value, {
      width: 750,
      height: 1000,
      scale: 2,
      useCORS: true,
      backgroundColor: null,
    });
    const link = document.createElement("a");
    link.download = `WhatAnimal-${personality.value.code}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  } catch (e) {
    alert("生成失败，请重试");
  } finally {
    generating.value = false;
  }
}
</script>

<style scoped>
.result-card {
  background: var(--c-bg-card);
  position: relative;
}

.result-glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.4;
  pointer-events: none;
}

.emoji-breathe {
  animation: breathe 3s ease-in-out infinite;
}

.trait-pill {
  transition: all 0.2s;
}
.trait-pill:hover {
  transform: scale(1.05);
  filter: brightness(1.1);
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

.share-card {
  position: absolute;
  left: -9999px;
  top: -9999px;
  width: 750px;
  height: 1000px;
  border-radius: 32px;
  overflow: hidden;
  font-family: 'Nunito', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  background: #f8faf9;
  position: relative;
}

.share-card-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 360px;
  border-radius: 0 0 80px 80px;
}

.share-blob {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.share-blob-1 {
  width: 300px;
  height: 300px;
  top: -60px;
  right: -80px;
}

.share-blob-2 {
  width: 200px;
  height: 200px;
  bottom: 120px;
  left: -60px;
}

.share-blob-3 {
  width: 160px;
  height: 160px;
  top: 400px;
  right: 40px;
}

.share-blob-4 {
  width: 240px;
  height: 240px;
  bottom: -40px;
  right: 100px;
}

.share-card-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 40px 50px;
  text-align: center;
}

.share-emoji {
  font-size: 100px;
  margin-bottom: 16px;
  line-height: 1;
}

.share-name {
  font-size: 42px;
  font-weight: 900;
  color: #111827;
  margin-bottom: 8px;
  letter-spacing: 2px;
}

.share-tagline {
  font-size: 20px;
  color: #6b7280;
  margin-bottom: 20px;
}

.share-traits {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
}

.share-trait {
  font-size: 18px;
  font-weight: 700;
  color: #374151;
  padding: 8px 22px;
  border-radius: 999px;
  border: 2px solid #e5e7eb;
  background: #f9fafb;
}

.share-desc {
  font-size: 15px;
  line-height: 1.75;
  color: #4b5563;
  max-width: 580px;
  margin-bottom: 20px;
  text-align: center;
}

.share-rarity {
  font-size: 18px;
  font-weight: 700;
  color: #6b7280;
  margin-bottom: 30px;
}

.share-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.share-brand-name {
  font-size: 22px;
  font-weight: 900;
  color: #374151;
  letter-spacing: 3px;
}

.share-brand-sub {
  font-size: 13px;
  color: #9ca3af;
}
</style>
