<template>
  <div ref="chartRef" class="w-full" style="height: 350px"></div>
</template>

<script setup>
import { ref, onMounted, watch, onBeforeUnmount } from "vue";
import * as echarts from "echarts";

const props = defineProps({
  scores: Object,
  avgScores: {
    type: Object,
    default: null,
  },
  color: {
    type: String,
    default: "#6bc4a6",
  },
});

const chartRef = ref(null);
let chart = null;
let resizeHandler = null;

function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

onMounted(() => {
  chart = echarts.init(chartRef.value);
  updateChart();
  resizeHandler = () => chart?.resize();
  window.addEventListener("resize", resizeHandler);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", resizeHandler);
  chart?.dispose();
});

watch(() => props.scores, updateChart, { deep: true });
watch(() => props.avgScores, updateChart, { deep: true });
watch(() => props.color, updateChart);

// Darken a hex color for better contrast on white backgrounds
function darkenColor(hex, amount) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.max(0, Math.floor(r * (1 - amount)));
  g = Math.max(0, Math.floor(g * (1 - amount)));
  b = Math.max(0, Math.floor(b * (1 - amount)));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function updateChart() {
  if (!chart || !props.scores) return;

  const rawColor = props.color || "#6bc4a6";
  const color = darkenColor(rawColor, 0.25);

  const indicators = [
    { name: "自信度", max: 10 },
    { name: "自我边界", max: 10 },
    { name: "内在驱动", max: 10 },
    { name: "敏感度", max: 10 },
    { name: "表达欲", max: 10 },
    { name: "恢复力", max: 10 },
    { name: "社交电量", max: 10 },
    { name: "关系深度", max: 10 },
    { name: "真实度", max: 10 },
    { name: "行动力", max: 10 },
    { name: "风险偏好", max: 10 },
    { name: "持久度", max: 10 },
    { name: "乐观度", max: 10 },
    { name: "规则态度", max: 10 },
    { name: "竞争心", max: 10 },
  ];

  const keys = [
    "S1", "S2", "S3", "Em1", "Em2", "Em3",
    "So1", "So2", "So3", "Ac1", "Ac2", "Ac3",
    "M1", "M2", "M3",
  ];
  const values = keys.map((k) => props.scores[k] ?? 5);

  const seriesData = [
    {
      value: values,
      name: "我的",
      areaStyle: {
        color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
          { offset: 0, color: hexToRgba(color, 0.1) },
          { offset: 1, color: hexToRgba(color, 0.35) },
        ]),
      },
      lineStyle: { color, width: 2.5, shadowColor: hexToRgba(color, 0.4), shadowBlur: 6 },
      itemStyle: {
        color,
        borderColor: "#fff",
        borderWidth: 2,
        shadowColor: hexToRgba(color, 0.3),
        shadowBlur: 4,
      },
      symbol: "circle",
      symbolSize: 7,
    },
  ];

  if (props.avgScores && props.avgScores.avgScores) {
    const avgValues = keys.map((k) => props.avgScores.avgScores[k] ?? 5);
    const avgColor = "#9ca3af";
    seriesData.push({
      value: avgValues,
      name: "同人格平均",
      areaStyle: {
        color: hexToRgba(avgColor, 0.06),
      },
      lineStyle: { color: avgColor, width: 1.5, type: "dashed" },
      itemStyle: { color: avgColor, borderColor: "#fff", borderWidth: 1 },
      symbol: "circle",
      symbolSize: 4,
    });
  }

  chart.setOption({
    radar: {
      indicator: indicators,
      shape: "circle",
      splitArea: {
        areaStyle: {
          color: [
            hexToRgba(rawColor, 0.04),
            hexToRgba(rawColor, 0.08),
            hexToRgba(rawColor, 0.12),
            hexToRgba(rawColor, 0.16),
          ],
        },
      },
      axisLine: { lineStyle: { color: "#d1d5db" } },
      splitLine: { lineStyle: { color: "#d1d5db", width: 1 } },
      axisName: {
        fontSize: 11,
        fontWeight: 600,
        color: "#6b7280",
        fontFamily: "'Nunito', sans-serif",
      },
    },
    series: [
      {
        type: "radar",
        data: seriesData,
        animationDuration: 1200,
        animationEasing: "cubicOut",
      },
    ],
  });
}
</script>
