<template>
  <div class="max-w-xl mx-auto px-4 py-8 min-h-screen">
    <div class="text-center mb-8">
      <h1 class="text-3xl font-extrabold mb-2" style="color: var(--c-text)">排行榜</h1>
      <p class="text-sm" style="color: var(--c-text-secondary)">看看大家都测出了什么动物</p>
    </div>

    <!-- Period Tabs -->
    <div class="flex gap-2 mb-6 justify-center">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        @click="currentPeriod = tab.value"
        class="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
        :class="currentPeriod === tab.value ? 'tab-active' : 'tab-inactive'"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Leaderboard -->
    <div v-if="loading" class="text-center py-12" style="color: var(--c-text-muted)">加载中...</div>

    <div v-else-if="leaderboard.length === 0" class="text-center py-12" style="color: var(--c-text-muted)">
      暂无数据，快来成为第一个提交的人吧！ 🐾
    </div>

    <div v-else class="space-y-3">
      <div
        v-for="(item, index) in leaderboard"
        :key="item.type"
        class="rounded-xl p-4 flex items-center gap-4 transition-all duration-200 hover:shadow-md"
        style="background: var(--c-bg-card); border: 1px solid var(--c-border)"
      >
        <div
          class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
          :class="index === 0 ? 'rank-gold' : 'rank-normal'"
        >
          {{ index + 1 }}
        </div>
        <div class="text-3xl">{{ getEmoji(item.type) }}</div>
        <div class="flex-1">
          <div class="font-bold text-sm" style="color: var(--c-text)">{{ getName(item.type) }}</div>
          <div class="text-xs" style="color: var(--c-text-muted)">{{ item.count }} 人</div>
        </div>
        <div class="text-sm font-bold" style="color: var(--c-accent)">{{ item.percentage }}%</div>
      </div>
    </div>

    <div class="mt-6 text-center text-xs" style="color: var(--c-text-muted)">
      共 {{ total }} 人参与测试
    </div>

    <button
      @click="$router.push('/')"
      class="mt-8 w-full py-3.5 rounded-full font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
      style="border: 2px solid var(--c-border); color: var(--c-text-secondary); background: var(--c-bg-card)"
    >
      ← 返回首页
    </button>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from "vue";
import personalities from "@/data/personalities.js";

const tabs = [
  { label: "全部", value: "all" },
  { label: "本周", value: "week" },
  { label: "本月", value: "month" },
];

const currentPeriod = ref("all");
const leaderboard = ref([]);
const total = ref(0);
const loading = ref(true);

function getEmoji(type) {
  return personalities[type]?.emoji || "🐾";
}

function getName(type) {
  return personalities[type]?.name || type;
}

async function fetchLeaderboard(period) {
  loading.value = true;
  try {
    const res = await fetch(`/api/rank?period=${period}`);
    const data = await res.json();
    leaderboard.value = data.leaderboard || [];
    total.value = data.total || 0;
  } catch {
    leaderboard.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
}

watch(currentPeriod, (p) => fetchLeaderboard(p));
onMounted(() => fetchLeaderboard("all"));
</script>

<style scoped>
.tab-active {
  background: var(--c-accent);
  color: white;
  box-shadow: 0 2px 8px rgba(107, 196, 166, 0.3);
}
.tab-inactive {
  background: var(--c-bg);
  color: var(--c-text-muted);
  border: 1px solid var(--c-border);
}
.tab-inactive:hover {
  border-color: var(--c-accent);
  color: var(--c-accent);
}

.rank-gold {
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  color: #b45309;
}
.rank-normal {
  background: var(--c-bg);
  color: var(--c-text-muted);
}
</style>
