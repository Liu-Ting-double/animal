<template>
  <div class="max-w-xl mx-auto px-4 py-8 min-h-screen flex flex-col">
    <!-- Loading -->
    <div v-if="loading" class="flex-1 flex items-center justify-center">
      <p class="text-sm" style="color: var(--c-text-muted)">加载题目中...</p>
    </div>

    <template v-else>
    <!-- Progress -->
    <div class="mb-6">
      <div class="flex justify-between text-sm mb-2" style="color: var(--c-text-muted)">
        <span>第 {{ currentIndex + 1 }} 题</span>
        <span>{{ currentIndex + 1 }} / {{ totalQuestions }}</span>
      </div>
      <div class="w-full rounded-full h-2" style="background: var(--c-border)">
        <div
          class="h-2 rounded-full transition-all duration-500"
          :style="{ width: progressPercent + '%', background: `linear-gradient(90deg, var(--c-accent), #4ecdc4)` }"
        ></div>
      </div>
      <p class="text-xs text-center mt-3" style="color: var(--c-text-muted)">
        放松下来，凭第一直觉选择，找到最贴合你的灵魂动物
      </p>
    </div>

    <!-- Question Card -->
    <div class="flex-1 flex flex-col justify-center">
      <transition name="fade" mode="out-in">
        <div :key="currentQuestion.id" class="rounded-2xl shadow-md p-6" style="background: var(--c-bg-card)">
          <p class="text-lg font-semibold mb-6 leading-relaxed" style="color: var(--c-text)">
            {{ currentQuestion.question }}
          </p>

          <div class="space-y-3">
            <button
              v-for="option in currentQuestion.options"
              :key="option.label"
              @click="selectOption(option)"
              class="option-btn w-full text-left p-4 rounded-xl border-2 transition-all duration-200"
              :class="selectedOption === option.label ? 'option-selected' : 'option-default'"
            >
              <span class="font-bold mr-2">{{ option.label }}.</span>
              {{ option.text }}
            </button>
          </div>
        </div>
      </transition>
    </div>

    <!-- Navigation -->
    <div class="flex justify-between mt-8">
      <button
        v-if="currentIndex > 0"
        @click="prevQuestion"
        class="px-6 py-3 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all"
      >
        ← 上一题
      </button>
      <div v-else></div>

      <button
        v-if="selectedOption"
        @click="nextQuestion"
        class="px-8 py-3 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold shadow-md hover:shadow-lg transition-all active:scale-95"
      >
        {{ isLastQuestion ? "查看结果 →" : "下一题 →" }}
      </button>
    </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { questions as fallbackQuestions, hiddenQuestions as fallbackHidden } from "@/data/questions.js";
import { calculateScores, compressToLMH } from "@/utils/scoring.js";
import { matchPersonality } from "@/utils/matching.js";
import { saveResult } from "@/utils/storage.js";

const router = useRouter();

const currentIndex = ref(0);
const answers = ref([]);
const selectedOption = ref(null);
const allQuestions = ref([]);
const hiddenPool = ref([]);
const loading = ref(true);

onMounted(async () => {
  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("timeout")), 3000));
  try {
    const res = await Promise.race([
      fetch("/api/questions"),
      timeout,
    ]);
    if (res.ok) {
      const data = await res.json();
      allQuestions.value = (data.questions || []).map(q => ({
        id: q.id,
        question: q.questionText,
        options: typeof q.options === "string" ? JSON.parse(q.options) : q.options,
      }));
      hiddenPool.value = (data.hiddenQuestions || []).map(q => ({
        id: q.id,
        trigger: q.triggerCondition,
        question: q.questionText,
        options: typeof q.options === "string" ? JSON.parse(q.options) : q.options,
      }));
      loading.value = false;
      return;
    }
  } catch {}
  // Fallback to static data
  allQuestions.value = [...fallbackQuestions];
  hiddenPool.value = [...fallbackHidden];
  loading.value = false;
});

const currentQuestion = computed(() => allQuestions.value[currentIndex.value]);
const totalQuestions = computed(() => allQuestions.value.length);
const isLastQuestion = computed(
  () => currentIndex.value >= totalQuestions.value - 1
);
const progressPercent = computed(
  () => ((currentIndex.value + 1) / totalQuestions.value) * 100
);

function selectOption(option) {
  selectedOption.value = option.label;
  answers.value[currentIndex.value] = option;
}

function nextQuestion() {
  checkHiddenQuestions();

  if (isLastQuestion.value) {
    finishQuiz();
    return;
  }

  selectedOption.value = null;
  currentIndex.value++;
}

function prevQuestion() {
  if (currentIndex.value > 0) {
    currentIndex.value--;
    selectedOption.value = answers.value[currentIndex.value]?.label || null;
  }
}

function checkHiddenQuestions() {
  const lazyCount = answers.value.filter(
    (a) => a && isLazyOption(a)
  ).length;

  if (
    lazyCount >= 5 &&
    !allQuestions.value.find((q) => q.id === 51)
  ) {
    const hq = hiddenPool.value.find(q => q.id === 51) || fallbackHidden[0];
    allQuestions.value.splice(currentIndex.value + 1, 0, hq);
  }

  if (
    answers.value[answers.value.length - 1]?.label === "A" &&
    !allQuestions.value.find((q) => q.id === 52)
  ) {
    const hq = hiddenPool.value.find(q => q.id === 52) || fallbackHidden[1];
    allQuestions.value.splice(currentIndex.value + 1, 0, hq);
  }
}

function isLazyOption(option) {
  const lazyKeywords = ["躺", "算了", "随便", "无所谓", "不想"];
  return lazyKeywords.some((k) => option.text.includes(k));
}

function finishQuiz() {
  const impacts = answers.value.map((a) => a.impact);
  const rawScores = calculateScores(impacts);
  const lmhProfile = compressToLMH(rawScores);
  const personalityType = matchPersonality(lmhProfile);

  saveResult({
    type: personalityType,
    rawScores,
    lmhProfile,
  });

  router.push({ name: "result", params: { type: personalityType } });
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.option-btn {
  font-family: var(--font-main);
}

.option-default {
  border-color: var(--c-border);
  color: var(--c-text);
  background: var(--c-bg-card);
}
.option-default:hover {
  border-color: var(--c-accent);
  background: rgba(107, 196, 166, 0.05);
}

.option-selected {
  border-color: var(--c-accent);
  background: rgba(107, 196, 166, 0.1);
  color: var(--c-accent);
  transform: scale(1.01);
  box-shadow: 0 2px 12px rgba(107, 196, 166, 0.15);
}
</style>
