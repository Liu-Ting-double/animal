<template>
  <button
    @click="$emit('update:modelValue', !modelValue)"
    class="fixed top-4 right-4 z-50 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
    :class="
      modelValue
        ? 'bg-[var(--c-bg-card)] text-[var(--c-text)] shadow-md'
        : 'bg-white/80 text-gray-600 shadow-sm backdrop-blur-sm'
    "
  >
    <span class="text-lg transition-transform duration-300" :class="modelValue ? 'rotate-180' : ''">
      {{ modelValue ? '🌙' : '☀️' }}
    </span>
  </button>
</template>

<script setup>
defineProps({ modelValue: Boolean });
defineEmits(["update:modelValue"]);
</script>
