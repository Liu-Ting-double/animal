const dimensions = {
  self: {
    name: "自我认知",
    icon: "🪞",
    sub: [
      { code: "S1", name: "自信度", desc: "你对自己能力的相信程度" },
      { code: "S2", name: "自我边界", desc: "你是否清楚'我是谁'" },
      { code: "S3", name: "内在驱动", desc: "你做事靠什么推着走" },
    ],
  },
  emotion: {
    name: "情绪内核",
    icon: "💫",
    sub: [
      { code: "Em1", name: "敏感度", desc: "你是否容易被外界触动" },
      { code: "Em2", name: "表达欲", desc: "你是藏得住事还是外露型" },
      { code: "Em3", name: "恢复力", desc: "被打击后多久能满血" },
    ],
  },
  social: {
    name: "社交模式",
    icon: "🤝",
    sub: [
      { code: "So1", name: "社交电量", desc: "人群给你充电还是耗电" },
      { code: "So2", name: "关系深度", desc: "你是广交还是深交" },
      { code: "So3", name: "真实度", desc: "社交时你做自己还是戴面具" },
    ],
  },
  action: {
    name: "决策风格",
    icon: "⚡",
    sub: [
      { code: "Ac1", name: "行动力", desc: "想到就干还是反复权衡" },
      { code: "Ac2", name: "风险偏好", desc: "爱冒险还是稳字当头" },
      { code: "Ac3", name: "持久度", desc: "三分钟热度还是一条路走到黑" },
    ],
  },
  mindset: {
    name: "生存哲学",
    icon: "🌍",
    sub: [
      { code: "M1", name: "乐观度", desc: "你相信事情会变好还是总怕完蛋" },
      { code: "M2", name: "规则态度", desc: "你是守规矩还是打破常规" },
      { code: "M3", name: "竞争心", desc: "你渴望赢还是觉得无所谓" },
    ],
  },
};

export default dimensions;
