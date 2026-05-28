<template>
  <div :class="{ dark: isDark }">
    <div class="app-shell min-h-screen transition-colors duration-300">
      <DarkToggle v-model="isDark" />
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import DarkToggle from "@/components/DarkToggle.vue";

const isDark = ref(false);
</script>

<style scoped>
.app-shell {
  background: var(--c-bg);
  position: relative;
}
</style>
