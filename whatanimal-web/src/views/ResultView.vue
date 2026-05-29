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
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import personalities from "@/data/personalities.js";
import { getLatestResult } from "@/utils/storage.js";
import RadarChart from "@/components/RadarChart.vue";

const route = useRoute();
const router = useRouter();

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
</style>
