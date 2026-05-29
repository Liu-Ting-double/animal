<template>
  <div class="max-w-4xl mx-auto px-4 py-8 min-h-screen">
    <!-- Login -->
    <div v-if="!authenticated" class="flex items-center justify-center min-h-[60vh]">
      <div
        class="w-full max-w-sm rounded-2xl p-8"
        style="background: var(--c-bg-card); border: 1px solid var(--c-border)"
      >
        <h2 class="text-xl font-bold text-center mb-6" style="color: var(--c-text)">管理员登录</h2>
        <input
          v-model="password"
          type="password"
          placeholder="请输入管理密码"
          class="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 mb-4"
          style="background: var(--c-bg); color: var(--c-text); border: 1px solid var(--c-border)"
          @keyup.enter="login"
        />
        <button
          @click="login"
          :disabled="!password"
          class="w-full py-3 rounded-xl font-semibold text-white text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
          style="background: var(--c-accent)"
        >
          登录
        </button>
        <p v-if="loginError" class="text-xs text-center mt-3" style="color: #ef4444">{{ loginError }}</p>
      </div>
    </div>

    <!-- Dashboard -->
    <div v-else>
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-2xl font-extrabold" style="color: var(--c-text)">管理面板</h1>
        <div class="flex items-center gap-3">
          <span class="text-sm" style="color: var(--c-text-muted)">共 {{ total }} 条记录</span>
          <button
            @click="logout"
            class="px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105"
            style="border: 1px solid var(--c-border); color: var(--c-text-secondary)"
          >
            退出
          </button>
        </div>
      </div>

      <div v-if="loading" class="text-center py-12" style="color: var(--c-text-muted)">加载中...</div>

      <div v-else-if="items.length === 0" class="text-center py-12" style="color: var(--c-text-muted)">
        暂无提交记录
      </div>

      <div v-else>
        <!-- Table -->
        <div
          class="rounded-2xl overflow-hidden"
          style="border: 1px solid var(--c-border)"
        >
          <table class="w-full text-sm">
            <thead>
              <tr style="background: var(--c-bg)">
                <th class="px-4 py-3 text-left font-semibold" style="color: var(--c-text-secondary)">ID</th>
                <th class="px-4 py-3 text-left font-semibold" style="color: var(--c-text-secondary)">人格</th>
                <th class="px-4 py-3 text-left font-semibold" style="color: var(--c-text-secondary)">创建时间</th>
                <th class="px-4 py-3 text-left font-semibold" style="color: var(--c-text-secondary)">IP 哈希</th>
                <th class="px-4 py-3 text-right font-semibold" style="color: var(--c-text-secondary)">操作</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="item in items"
                :key="item.id"
                class="transition-colors duration-150"
                style="border-top: 1px solid var(--c-border)"
              >
                <td class="px-4 py-3" style="color: var(--c-text-muted)">{{ item.id }}</td>
                <td class="px-4 py-3">
                  <span class="flex items-center gap-2">
                    <span class="text-lg">{{ getEmoji(item.type) }}</span>
                    <span class="font-semibold" style="color: var(--c-text)">{{ getName(item.type) }}</span>
                  </span>
                </td>
                <td class="px-4 py-3 text-xs" style="color: var(--c-text-muted)">{{ formatTime(item.createdAt) }}</td>
                <td class="px-4 py-3 text-xs font-mono" style="color: var(--c-text-muted)">
                  {{ item.ipHash ? item.ipHash.substring(0, 8) + '...' : '-' }}
                </td>
                <td class="px-4 py-3 text-right">
                  <button
                    @click="deleteItem(item.id)"
                    class="px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
                    style="color: #ef4444; background: rgba(239, 68, 68, 0.1)"
                  >
                    删除
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="flex items-center justify-center gap-2 mt-6">
          <button
            @click="goPage(page - 1)"
            :disabled="page <= 0"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-30"
            style="border: 1px solid var(--c-border); color: var(--c-text-secondary)"
          >
            上一页
          </button>
          <span class="text-sm px-3" style="color: var(--c-text-muted)">
            {{ page + 1 }} / {{ totalPages }}
          </span>
          <button
            @click="goPage(page + 1)"
            :disabled="page >= totalPages - 1"
            class="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-30"
            style="border: 1px solid var(--c-border); color: var(--c-text-secondary)"
          >
            下一页
          </button>
        </div>
      </div>

      <button
        @click="$router.push('/')"
        class="mt-8 w-full py-3.5 rounded-full font-semibold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        style="border: 2px solid var(--c-border); color: var(--c-text-secondary); background: var(--c-bg-card)"
      >
        ← 返回首页
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import personalities from "@/data/personalities.js";

const TOKEN_KEY = "admin_token";

const authenticated = ref(false);
const password = ref("");
const loginError = ref("");
const items = ref([]);
const total = ref(0);
const page = ref(0);
const size = 20;
const loading = ref(false);

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / size)));

function getEmoji(type) {
  return personalities[type]?.emoji || "🐾";
}

function getName(type) {
  return personalities[type]?.name || type;
}

function formatTime(ts) {
  if (!ts) return "-";
  return ts.replace("T", " ").substring(0, 19);
}

function getToken() {
  return sessionStorage.getItem(TOKEN_KEY);
}

async function login() {
  loginError.value = "";
  try {
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: password.value }),
    });
    if (res.ok) {
      sessionStorage.setItem(TOKEN_KEY, password.value);
      authenticated.value = true;
      fetchData();
    } else {
      loginError.value = "密码错误";
    }
  } catch {
    loginError.value = "网络错误";
  }
}

function logout() {
  sessionStorage.removeItem(TOKEN_KEY);
  authenticated.value = false;
  password.value = "";
}

async function fetchData() {
  loading.value = true;
  try {
    const res = await fetch(`/api/admin/submissions?page=${page.value}&size=${size}`, {
      headers: { "X-Admin-Token": getToken() },
    });
    if (res.status === 401) {
      logout();
      return;
    }
    const data = await res.json();
    items.value = data.items || [];
    total.value = data.total || 0;
  } catch {
    items.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
}

function goPage(p) {
  if (p < 0 || p >= totalPages.value) return;
  page.value = p;
  fetchData();
}

async function deleteItem(id) {
  if (!confirm("确定删除这条记录？")) return;
  try {
    const res = await fetch(`/api/admin/submissions/${id}`, {
      method: "DELETE",
      headers: { "X-Admin-Token": getToken() },
    });
    if (res.ok) {
      fetchData();
    }
  } catch {}
}

onMounted(() => {
  if (getToken()) {
    authenticated.value = true;
    fetchData();
  }
});
</script>
