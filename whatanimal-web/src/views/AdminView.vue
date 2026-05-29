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
        <button
          @click="logout"
          class="px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105"
          style="border: 1px solid var(--c-border); color: var(--c-text-secondary)"
        >
          退出
        </button>
      </div>

      <!-- Tabs -->
      <div class="flex gap-2 mb-6">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          @click="activeTab = tab.key"
          class="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
          :class="activeTab === tab.key ? 'tab-active' : 'tab-inactive'"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- ===================== 提交记录 ===================== -->
      <div v-if="activeTab === 'submissions'">
        <div class="flex items-center justify-between mb-4">
          <span class="text-sm" style="color: var(--c-text-muted)">共 {{ subTotal }} 条记录</span>
        </div>

        <div v-if="subLoading" class="text-center py-12" style="color: var(--c-text-muted)">加载中...</div>

        <div v-else-if="subItems.length === 0" class="text-center py-12" style="color: var(--c-text-muted)">
          暂无提交记录
        </div>

        <div v-else>
          <div class="rounded-2xl overflow-hidden" style="border: 1px solid var(--c-border)">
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
                  v-for="item in subItems"
                  :key="item.id"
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
                      @click="deleteSubmission(item.id)"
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

          <div class="flex items-center justify-center gap-2 mt-6">
            <button
              @click="goSubPage(subPage - 1)"
              :disabled="subPage <= 0"
              class="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-30"
              style="border: 1px solid var(--c-border); color: var(--c-text-secondary)"
            >上一页</button>
            <span class="text-sm px-3" style="color: var(--c-text-muted)">{{ subPage + 1 }} / {{ subTotalPages }}</span>
            <button
              @click="goSubPage(subPage + 1)"
              :disabled="subPage >= subTotalPages - 1"
              class="px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-30"
              style="border: 1px solid var(--c-border); color: var(--c-text-secondary)"
            >下一页</button>
          </div>
        </div>
      </div>

      <!-- ===================== 题目管理 ===================== -->
      <div v-if="activeTab === 'questions'">
        <div class="flex items-center justify-between mb-4">
          <span class="text-sm" style="color: var(--c-text-muted)">共 {{ qItems.length }} 道题</span>
          <button
            @click="openEditor(null)"
            class="px-4 py-1.5 rounded-full text-xs font-semibold text-white transition-all duration-200 hover:scale-105"
            style="background: var(--c-accent)"
          >
            + 添加题目
          </button>
        </div>

        <div v-if="qLoading" class="text-center py-12" style="color: var(--c-text-muted)">加载中...</div>

        <div v-else class="space-y-2">
          <div
            v-for="q in qItems"
            :key="q.id"
            class="rounded-xl p-4 flex items-center gap-4 transition-all duration-200 hover:shadow-sm"
            style="background: var(--c-bg-card); border: 1px solid var(--c-border)"
          >
            <div class="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
              :style="{ background: q.hidden ? 'rgba(168,85,247,0.1)' : 'var(--c-bg)', color: q.hidden ? '#a855f7' : 'var(--c-text-muted)' }">
              {{ q.id }}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold truncate" style="color: var(--c-text)">{{ q.questionText }}</p>
              <p class="text-xs mt-0.5" style="color: var(--c-text-muted)">
                {{ parseOptions(q.options).length }} 个选项
                <span v-if="q.hidden" class="ml-2 px-1.5 py-0.5 rounded text-xs" style="background: rgba(168,85,247,0.1); color: #a855f7">隐藏题</span>
              </p>
            </div>
            <div class="flex gap-2">
              <button
                @click="openEditor(q)"
                class="px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
                style="color: var(--c-accent); background: rgba(107, 196, 166, 0.1)"
              >编辑</button>
              <button
                @click="deleteQuestion(q.id)"
                class="px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 hover:scale-105"
                style="color: #ef4444; background: rgba(239, 68, 68, 0.1)"
              >删除</button>
            </div>
          </div>
        </div>
      </div>

      <!-- ===================== 题目编辑弹窗 ===================== -->
      <div v-if="showEditor" class="fixed inset-0 z-50 flex items-center justify-center p-4" style="background: rgba(0,0,0,0.5)">
        <div
          class="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl p-6"
          style="background: var(--c-bg-card); border: 1px solid var(--c-border)"
        >
          <div class="flex items-center justify-between mb-5">
            <h3 class="text-lg font-bold" style="color: var(--c-text)">{{ editingId ? '编辑题目' : '添加题目' }}</h3>
            <button @click="showEditor = false" class="text-xl" style="color: var(--c-text-muted)">&times;</button>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-xs font-semibold mb-1.5" style="color: var(--c-text-secondary)">题目 ID</label>
              <input v-model.number="editForm.id" type="number" :disabled="!!editingId"
                class="w-full px-3 py-2 rounded-lg text-sm outline-none"
                :style="{ background: 'var(--c-bg)', color: 'var(--c-text)', border: '1px solid var(--c-border)', opacity: editingId ? 0.5 : 1 }" />
            </div>

            <div>
              <label class="block text-xs font-semibold mb-1.5" style="color: var(--c-text-secondary)">题干</label>
              <textarea v-model="editForm.questionText" rows="2"
                class="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none"
                style="background: var(--c-bg); color: var(--c-text); border: 1px solid var(--c-border)"></textarea>
            </div>

            <div class="flex gap-4">
              <label class="flex items-center gap-2 text-sm" style="color: var(--c-text-secondary)">
                <input type="checkbox" v-model="editForm.hidden" class="rounded" /> 隐藏题
              </label>
              <div v-if="editForm.hidden" class="flex-1">
                <input v-model="editForm.triggerCondition" placeholder="触发条件，如 lazyCount >= 5"
                  class="w-full px-3 py-1.5 rounded-lg text-xs outline-none"
                  style="background: var(--c-bg); color: var(--c-text); border: 1px solid var(--c-border)" />
              </div>
            </div>

            <!-- Options -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-xs font-semibold" style="color: var(--c-text-secondary)">选项</label>
                <button @click="addOption" class="text-xs font-semibold" style="color: var(--c-accent)">+ 添加选项</button>
              </div>
              <div v-for="(opt, oi) in editForm.options" :key="oi" class="rounded-lg p-3 mb-2" style="background: var(--c-bg); border: 1px solid var(--c-border)">
                <div class="flex items-center gap-2 mb-2">
                  <input v-model="opt.label" maxlength="1" class="w-8 px-1 py-1 rounded text-xs text-center font-bold outline-none"
                    style="background: var(--c-bg-card); color: var(--c-text); border: 1px solid var(--c-border)" />
                  <input v-model="opt.text" placeholder="选项文字"
                    class="flex-1 px-2 py-1 rounded text-xs outline-none"
                    style="background: var(--c-bg-card); color: var(--c-text); border: 1px solid var(--c-border)" />
                  <button @click="editForm.options.splice(oi, 1)" class="text-xs" style="color: #ef4444">删除</button>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <div v-for="dim in dimensionKeys" :key="dim" class="flex items-center gap-1">
                    <span class="text-xs" style="color: var(--c-text-muted)">{{ dim }}</span>
                    <input v-model.number="opt.impact[dim]" type="number" step="0.5"
                      class="w-14 px-1.5 py-0.5 rounded text-xs text-center outline-none"
                      style="background: var(--c-bg-card); color: var(--c-text); border: 1px solid var(--c-border)" />
                  </div>
                </div>
              </div>
            </div>

            <div class="flex gap-3 pt-2">
              <button @click="showEditor = false"
                class="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                style="border: 1px solid var(--c-border); color: var(--c-text-secondary)">取消</button>
              <button @click="saveQuestion"
                class="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02]"
                style="background: var(--c-accent)">保存</button>
            </div>
          </div>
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
const dimensionKeys = ["S1","S2","S3","Em1","Em2","Em3","So1","So2","So3","Ac1","Ac2","Ac3","M1","M2","M3"];

const tabs = [
  { key: "submissions", label: "提交记录" },
  { key: "questions", label: "题目管理" },
];

const authenticated = ref(false);
const password = ref("");
const loginError = ref("");
const activeTab = ref("submissions");

// Submissions
const subItems = ref([]);
const subTotal = ref(0);
const subPage = ref(0);
const subSize = 20;
const subLoading = ref(false);
const subTotalPages = computed(() => Math.max(1, Math.ceil(subTotal.value / subSize)));

// Questions
const qItems = ref([]);
const qLoading = ref(false);

// Editor
const showEditor = ref(false);
const editingId = ref(null);
const editForm = ref({ id: 0, questionText: "", options: [], hidden: false, triggerCondition: "" });

function getEmoji(type) { return personalities[type]?.emoji || "🐾"; }
function getName(type) { return personalities[type]?.name || type; }
function formatTime(ts) { return ts ? ts.replace("T", " ").substring(0, 19) : "-"; }
function parseOptions(json) { try { return JSON.parse(json); } catch { return []; } }
function getToken() { return sessionStorage.getItem(TOKEN_KEY); }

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
      fetchSubmissions();
      fetchQuestions();
    } else {
      loginError.value = "密码错误";
    }
  } catch { loginError.value = "网络错误"; }
}

function logout() {
  sessionStorage.removeItem(TOKEN_KEY);
  authenticated.value = false;
  password.value = "";
}

// ===================== Submissions =====================

async function fetchSubmissions() {
  subLoading.value = true;
  try {
    const res = await fetch(`/api/admin/submissions?page=${subPage.value}&size=${subSize}`, {
      headers: { "X-Admin-Token": getToken() },
    });
    if (res.status === 401) { logout(); return; }
    const data = await res.json();
    subItems.value = data.items || [];
    subTotal.value = data.total || 0;
  } catch { subItems.value = []; subTotal.value = 0; }
  finally { subLoading.value = false; }
}

function goSubPage(p) {
  if (p < 0 || p >= subTotalPages.value) return;
  subPage.value = p;
  fetchSubmissions();
}

async function deleteSubmission(id) {
  if (!confirm("确定删除这条记录？")) return;
  const res = await fetch(`/api/admin/submissions/${id}`, {
    method: "DELETE", headers: { "X-Admin-Token": getToken() },
  });
  if (res.ok) fetchSubmissions();
}

// ===================== Questions =====================

async function fetchQuestions() {
  qLoading.value = true;
  try {
    const res = await fetch("/api/admin/questions", {
      headers: { "X-Admin-Token": getToken() },
    });
    if (res.status === 401) { logout(); return; }
    const data = await res.json();
    qItems.value = data.items || [];
  } catch { qItems.value = []; }
  finally { qLoading.value = false; }
}

function openEditor(q) {
  if (q) {
    editingId.value = q.id;
    editForm.value = {
      id: q.id,
      questionText: q.questionText,
      options: parseOptions(q.options).map(o => ({ ...o, impact: { ...o.impact } })),
      hidden: q.hidden,
      triggerCondition: q.triggerCondition || "",
    };
  } else {
    editingId.value = null;
    editForm.value = {
      id: qItems.value.length > 0 ? Math.max(...qItems.value.map(q => q.id)) + 1 : 1,
      questionText: "",
      options: [
        { label: "A", text: "", impact: {} },
        { label: "B", text: "", impact: {} },
        { label: "C", text: "", impact: {} },
        { label: "D", text: "", impact: {} },
      ],
      hidden: false,
      triggerCondition: "",
    };
  }
  showEditor.value = true;
}

function addOption() {
  const labels = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const len = editForm.value.options.length;
  editForm.value.options.push({ label: labels[len] || "?", text: "", impact: {} });
}

async function saveQuestion() {
  const form = editForm.value;
  if (!form.questionText.trim()) { alert("请输入题干"); return; }
  if (form.options.length < 2) { alert("至少需要 2 个选项"); return; }

  // Clean impact: remove empty/zero values
  const cleanOptions = form.options.map(o => {
    const impact = {};
    for (const [k, v] of Object.entries(o.impact)) {
      if (v !== 0 && v !== "" && v !== undefined) impact[k] = v;
    }
    return { label: o.label, text: o.text, impact };
  });

  const body = {
    id: form.id,
    questionText: form.questionText,
    options: JSON.stringify(cleanOptions),
    hidden: form.hidden,
    triggerCondition: form.hidden ? form.triggerCondition : null,
    sortOrder: form.id,
  };

  const method = editingId.value ? "PUT" : "POST";
  const url = editingId.value ? `/api/admin/questions/${editingId.value}` : "/api/admin/questions";

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json", "X-Admin-Token": getToken() },
    body: JSON.stringify(body),
  });

  if (res.ok) {
    showEditor.value = false;
    fetchQuestions();
  } else {
    const data = await res.json();
    alert(data.error || "保存失败");
  }
}

async function deleteQuestion(id) {
  if (!confirm(`确定删除第 ${id} 题？`)) return;
  const res = await fetch(`/api/admin/questions/${id}`, {
    method: "DELETE", headers: { "X-Admin-Token": getToken() },
  });
  if (res.ok) fetchQuestions();
}

onMounted(() => {
  if (getToken()) {
    authenticated.value = true;
    fetchSubmissions();
    fetchQuestions();
  }
});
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
</style>
