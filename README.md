1.1 项目架构

┌─────────────────────────────────────────┐
│              用户浏览器                  │
│  ┌─────────────────────────────────┐    │
│  │        前端 SPA (Vue 3)         │    │
│  │  答题 → 计分 → 结果 → 排行榜     │    │
│  └──────────────┬──────────────────┘    │
│                 │ HTTP/HTTPS            │
└─────────────────┼───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│          后端 API (Java Spring Boot)    │
│  ┌──────────┐  ┌──────────────────┐     │
│  │ 排行榜API │  │ 提交结果API       │     │
│  └──────────┘  └──────────────────┘     │
│                 │                       │
│  ┌──────────────▼──────────────────┐    │
│  │        数据库 (SQLite)           │    │
│  │  排行榜表 | 结果统计表            │    │
│  └─────────────────────────────────┘    │
└─────────────────────────────────────────┘

1.2 技术选型

| 模块 | 技术 | 选择理由 |
|------|------|---------|
| 前端框架 | **Vue 3 + Vite** | 轻量、快速、中文生态好 |
| UI 样式 | **Tailwind CSS** | 原子化CSS，快速出页面 |
| 前端动画 | **CSS Transitions + @vueuse/motion** | 答题切换、结果展示动画 |
| 图表 | **ECharts** | 雷达图展示15维度 |
| 前端路由 | **Vue Router** | SPA 页面切换 |
| 后端框架 | **Java 17 + Spring Boot 3** |Java，生态成熟 |
| 数据库 | **SQLite** | 零配置、单文件、适合小项目 |
| 数据库访问 | **JdbcTemplate** | 轻量，项目简单不需要完整 ORM |
| 构建工具 | **Maven** | Java 项目标准构建工具 |
| 部署 | **Vercel（前端）+ Railway/阿里云（后端）** | 免费额度够用，一键部署 |

2.3 项目目录结构

```
animal-personality-test/
├── animal-test-web/                   # 前端（Vue 3）
│   ├── src/
│   │   ├── assets/
│   │   │   └── animals/              # 动物图片
│   │   ├── components/
│   │   │   ├── QuizCard.vue
│   │   │   ├── ProgressBar.vue
│   │   │   ├── ResultCard.vue
│   │   │   ├── RadarChart.vue
│   │   │   ├── AnimalCard.vue
│   │   │   ├── Leaderboard.vue
│   │   │   └── ShareImage.vue
│   │   ├── views/
│   │   │   ├── HomeView.vue
│   │   │   ├── QuizView.vue
│   │   │   ├── ResultView.vue
│   │   │   ├── TypesView.vue
│   │   │   └── RankView.vue
│   │   ├── data/
│   │   │   ├── questions.js
│   │   │   ├── personalities.js
│   │   │   └── dimensions.js
│   │   ├── utils/
│   │   │   ├── scoring.js
│   │   │   ├── matching.js
│   │   │   └── storage.js
│   │   ├── router/
│   │   │   └── index.js
│   │   ├── App.vue
│   │   └── main.js
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── animal-test-server/                # 后端（Java Spring Boot）
│   ├── src/main/java/com/animaltest/
│   │   ├── AnimalTestApplication.java
│   │   ├── config/
│   │   │   └── WebConfig.java
│   │   ├── controller/
│   │   │   ├── SubmitController.java
│   │   │   └── RankController.java
│   │   ├── service/
│   │   │   ├── SubmitService.java
│   │   │   └── RankService.java
│   │   ├── dao/
│   │   │   └── SubmissionDao.java
│   │   └── model/
│   │       ├── Submission.java
│   │       ├── SubmitRequest.java
│   │       └── RankResponse.java
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   └── schema.sql
│   ├── data/
│   │   └── sqlite.db
│   └── pom.xml
│
├── .gitignore
└── README.md
```

首页展示：
<img width="2538" height="1331" alt="image" src="https://github.com/user-attachments/assets/677613ca-d07d-4782-ae9e-07416c1439c6" />
排行榜展示：
<img width="1126" height="1314" alt="image" src="https://github.com/user-attachments/assets/3a2ec0a1-d3e1-4706-8a7a-567e83725c05" />
全部人格展示：
<img width="1295" height="1322" alt="image" src="https://github.com/user-attachments/assets/e76ff9c9-65ca-4a3d-8696-018ac565e1ba" />
答题页展示：
<img width="1112" height="1309" alt="image" src="https://github.com/user-attachments/assets/9846bc2d-31b6-4a9a-ae3d-df6488ef7425" />
结果页展示：
<img width="987" height="915" alt="image" src="https://github.com/user-attachments/assets/f220a728-18c7-45d7-84e0-cb60eabc01bf" />
<img width="930" height="1233" alt="image" src="https://github.com/user-attachments/assets/887eb5be-6a0b-467e-a2a5-c738fa909a88" />
