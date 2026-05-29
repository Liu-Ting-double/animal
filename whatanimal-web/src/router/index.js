import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/HomeView.vue"),
  },
  {
    path: "/quiz",
    name: "quiz",
    component: () => import("@/views/QuizView.vue"),
  },
  {
    path: "/result/:type",
    name: "result",
    component: () => import("@/views/ResultView.vue"),
  },
  {
    path: "/types",
    name: "types",
    component: () => import("@/views/TypesView.vue"),
  },
  {
    path: "/rank",
    name: "rank",
    component: () => import("@/views/RankView.vue"),
  },
  {
    path: "/admin",
    name: "admin",
    component: () => import("@/views/AdminView.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
