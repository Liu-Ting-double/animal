const questions = [
  // ===================== 自我认知 (Q1-10) =====================
  {
    id: 1,
    group: "self",
    question: `你完成了一个很难的作品，朋友夸你"好厉害啊"，你的第一反应是？`,
    options: [
      { label: "A", text: "「那当然！我花了好多心思的」（大方接受）", impact: { S1: 1 } },
      { label: "B", text: "「哈哈谢谢」（表面淡定，心里美滋滋）", impact: { S1: 0.5, Em2: 0.5 } },
      { label: "C", text: "「没有啦，运气好而已」（习惯性谦虚）", impact: { S1: -1 } },
      { label: "D", text: "心想「ta 是不是在讽刺我」（开始怀疑）", impact: { S1: -1, Em1: 1 } },
    ],
  },
  {
    id: 2,
    group: "self",
    question: "你看到一个很棒的机会（工作/实习/比赛），但要求很高，你会？",
    options: [
      { label: "A", text: "冲！先试试再说，万一呢", impact: { S1: 1, Ac1: 1 } },
      { label: "B", text: "仔细研究一下要求，觉得有戏就投", impact: { S1: 0.5, S2: 1 } },
      { label: "C", text: "犹豫很久，最后可能还是觉得不够格", impact: { S1: -1, Ac1: -0.5 } },
      { label: "D", text: "算了，我肯定不行，别丢人了", impact: { S1: -1, Ac1: -1 } },
    ],
  },
  {
    id: 3,
    group: "self",
    question: "有人当众指出你方案里的问题，你会？",
    options: [
      { label: "A", text: "当场解释我的思路，我觉得没问题", impact: { S1: 1, So3: 1 } },
      { label: "B", text: "先听完，觉得有道理的部分会接受", impact: { M2: 1, S1: 0.5 } },
      { label: "C", text: "表面点头，心里不太舒服", impact: { S2: 1, Em2: -1 } },
      { label: "D", text: "很受伤，回去反复想是不是自己真的很差", impact: { S1: -1, Em1: 1 } },
    ],
  },
  {
    id: 4,
    group: "self",
    question: "你在一个全是陌生人的聚会上，通常会？",
    options: [
      { label: "A", text: "主动找人聊天，很快就能混熟", impact: { So1: 1, S1: 1 } },
      { label: "B", text: "有人搭话就聊，没人就安静待着", impact: { So1: 0.5 } },
      { label: "C", text: "找个角落待着，等朋友来接应", impact: { So1: -1, S2: 1 } },
      { label: "D", text: "根本不会去这种场合", impact: { So1: -1, S2: 1 } },
    ],
  },
  {
    id: 5,
    group: "self",
    question: "你和别人做同一件事，对方明显比你做得好，你会？",
    options: [
      { label: "A", text: "不服气，我得超过 ta", impact: { M3: 1, S1: 1 } },
      { label: "B", text: "有点受刺激，默默努力", impact: { M3: 0.5, S1: 0.5 } },
      { label: "C", text: "正常吧，每个人擅长的不一样", impact: { M3: -1 } },
      { label: "D", text: "挺沮丧的，觉得自己怎么都不行", impact: { S1: -1, Em3: -1 } },
    ],
  },
  {
    id: 6,
    group: "self",
    question: "你最近在坚持做一件事（健身/学习/早起），最大的动力是？",
    options: [
      { label: "A", text: "我真心喜欢，做的时候很享受", impact: { S3: 1 } },
      { label: "B", text: "有个具体目标要达成（考试/比赛）", impact: { S3: -1, M3: 1 } },
      { label: "C", text: "别人都在做，我不做怕落后", impact: { S3: -1, M3: 1 } },
      { label: "D", text: "说实话，我已经快坚持不下去了", impact: { S3: -1, Ac3: -1 } },
    ],
  },
  {
    id: 7,
    group: "self",
    question: `朋友说"你变了"，你的第一反应是？`,
    options: [
      { label: "A", text: "「变就变了，人本来就会成长啊」", impact: { S2: 1, M2: 1 } },
      { label: "B", text: "「哪里变了？」然后认真听 ta 说", impact: { S2: 1, So3: 1 } },
      { label: "C", text: "有点不安，开始反思自己", impact: { S2: -1, Em1: 0.5 } },
      { label: "D", text: "很难受，觉得自己是不是变差了", impact: { S2: -1, Em1: 1 } },
    ],
  },
  {
    id: 8,
    group: "self",
    question: "你在做重要决定时，最容易被什么影响？",
    options: [
      { label: "A", text: "自己内心的声音", impact: { S2: 1 } },
      { label: "B", text: "信任的人给的建议", impact: { S2: 0.5, So2: 0.5 } },
      { label: "C", text: "网上的测评/攻略/网友意见", impact: { S2: -1, M2: -1 } },
      { label: "D", text: "拖着不做决定，等形势逼我", impact: { S2: -1, Ac1: -1 } },
    ],
  },
  {
    id: 9,
    group: "self",
    question: "你更想成为哪种人？",
    options: [
      { label: "A", text: "有影响力，被很多人认识和认可", impact: { M3: 1, S1: 1 } },
      { label: "B", text: "在某个领域做到顶尖，成为专家", impact: { S3: 1, M3: 0.5 } },
      { label: "C", text: "做自己觉得有意义的事，不在乎别人怎么看", impact: { S2: 1, S3: 1 } },
      { label: "D", text: "平安快乐就好，不想给自己太大压力", impact: { M3: -1, S3: -1 } },
    ],
  },
  {
    id: 10,
    group: "self",
    question: "如果可以拥有一种超能力，你会选？",
    options: [
      { label: "A", text: "读心术——知道别人在想什么", impact: { S2: 1, Em1: 1 } },
      { label: "B", text: "时间暂停——想休息就暂停世界", impact: { So1: -1, S2: 1 } },
      { label: "C", text: "瞬间移动——想去哪就去哪", impact: { Ac1: 1, Ac2: 1 } },
      { label: "D", text: "隐身——想消失就消失", impact: { So1: -1, S2: 1 } },
    ],
  },

  // ===================== 情绪感知 (Q11-20) =====================
  {
    id: 11,
    group: "emotion",
    question: "看一部很感人的电影，你通常会？",
    options: [
      { label: "A", text: "看到一半就哭了，止不住那种", impact: { Em1: 1, Em2: 1 } },
      { label: "B", text: "眼眶会湿，但能忍住", impact: { Em1: 1, Em2: -1 } },
      { label: "C", text: "心里有点触动，但不会哭", impact: { Em1: 0.5, Em2: -1 } },
      { label: "D", text: "完全没感觉，不太理解别人为什么哭", impact: { Em1: -1 } },
    ],
  },
  {
    id: 12,
    group: "emotion",
    question: "你心情特别差的时候，通常会？",
    options: [
      { label: "A", text: "找人倾诉，说出来就好一半", impact: { Em2: 1, So1: 1 } },
      { label: "B", text: "写下来（日记/备忘录），自己消化", impact: { Em2: 1, Em1: 1 } },
      { label: "C", text: "做点别的事转移注意力", impact: { Em2: -1, Em3: 0.5 } },
      { label: "D", text: "自己扛着，不想让任何人知道", impact: { Em2: -1 } },
    ],
  },
  {
    id: 13,
    group: "emotion",
    question: "你和好朋友吵架了，冷战三天了，你会？",
    options: [
      { label: "A", text: "受不了了，主动去找 ta 和好", impact: { Em3: 1, Em2: 1 } },
      { label: "B", text: "发个消息试探一下，看 ta 态度", impact: { Em3: 0.5, Em2: 0.5 } },
      { label: "C", text: "等对方先来找我，我没错为什么要先开口", impact: { Em3: -1, So1: -1 } },
      { label: "D", text: "爱咋咋地，不行就算了", impact: { Em1: -1, Em3: 1 } },
    ],
  },
  {
    id: 14,
    group: "emotion",
    question: "你在聚会上说错了一句话，回家后你会？",
    options: [
      { label: "A", text: "反复回想，越想越尴尬，可能睡不着", impact: { Em1: 1, Em3: -1 } },
      { label: "B", text: "想起来会脸红，但过一会儿就忘了", impact: { Em1: 1, Em3: 1 } },
      { label: "C", text: "发条消息自嘲一下，化解尴尬", impact: { Em2: 1, Em3: 1 } },
      { label: "D", text: "根本不记得了，说都说了", impact: { Em1: -1 } },
    ],
  },
  {
    id: 15,
    group: "emotion",
    question: "好朋友突然对你变得很冷淡，你会？",
    options: [
      { label: "A", text: "立刻焦虑，是不是我做错了什么？", impact: { Em1: 1, M1: -1 } },
      { label: "B", text: "主动去问 ta 怎么了", impact: { Em2: 1, Ac1: 1 } },
      { label: "C", text: "先观察一下，可能 ta 只是心情不好", impact: { Em1: 0.5, Em3: 0.5 } },
      { label: "D", text: "等 ta 自己来找我，我不会主动问", impact: { Em1: -1, Em3: 1 } },
    ],
  },
  {
    id: 16,
    group: "emotion",
    question: "你无意中听到同事/同学在背后议论你，你会？",
    options: [
      { label: "A", text: "当场走过去问：你们在说什么？", impact: { Em2: 1, Ac1: 1, So3: 1 } },
      { label: "B", text: "假装没听到，但心里记住了", impact: { Em2: -1, Em3: -1 } },
      { label: "C", text: "回去之后越想越气，想找人吐槽", impact: { Em1: 1, Em2: 0.5 } },
      { label: "D", text: "无所谓，嘴长在别人身上", impact: { Em1: -1, Em3: 1 } },
    ],
  },
  {
    id: 17,
    group: "emotion",
    question: "你收到一个完全没想到的惊喜（礼物/派对），你的反应是？",
    options: [
      { label: "A", text: "超开心！马上拍照发朋友圈", impact: { Em2: 1, Em1: 1 } },
      { label: "B", text: "很感动，会认真感谢对方", impact: { Em1: 1, Em2: 0.5 } },
      { label: "C", text: "内心感动但表面装淡定", impact: { Em1: 1, Em2: -1 } },
      { label: "D", text: "有点尴尬，不知道该怎么反应", impact: { Em2: -1, M1: -1 } },
    ],
  },
  {
    id: 18,
    group: "emotion",
    question: "你最害怕遇到哪种情况？",
    options: [
      { label: "A", text: "被所有人忽视，好像我不存在", impact: { So1: 1, Em1: 1 } },
      { label: "B", text: "被当众批评/出丑", impact: { Em1: 1, Em3: -1 } },
      { label: "C", text: "失去最亲近的人", impact: { Em1: 1, Em2: -1 } },
      { label: "D", text: "发现自己一直在做无用功", impact: { S3: -1, Em3: -1 } },
    ],
  },
  {
    id: 19,
    group: "emotion",
    question: "你的情绪变化通常是？",
    options: [
      { label: "A", text: "起伏很大，一天能经历好几种心情", impact: { Em1: 1, Em2: 1 } },
      { label: "B", text: "有波动但能很快调整回来", impact: { Em1: 1, Em3: 1 } },
      { label: "C", text: "偶尔会突然低落，但整体还好", impact: { Em1: 0.5, Em3: 0.5 } },
      { label: "D", text: "很少有大起大落，一直很平稳", impact: { Em1: -1, Em3: 1 } },
    ],
  },
  {
    id: 20,
    group: "emotion",
    question: "你在网上看到有人被网暴/被欺负，你会？",
    options: [
      { label: "A", text: "感同身受，心里很难受，想帮忙说话", impact: { Em1: 1, Em2: 1 } },
      { label: "B", text: "觉得不好，但不会去参与", impact: { Em1: 1, Em2: -1 } },
      { label: "C", text: "点进去看看怎么回事", impact: { Em1: 0.5, Em2: 0 } },
      { label: "D", text: "每天都在发生，见怪不怪了", impact: { Em1: -1, Em3: 1 } },
    ],
  },

  // ===================== 社交模式 (Q21-30) =====================
  {
    id: 21,
    group: "social",
    question: "周末你最想怎么过？",
    options: [
      { label: "A", text: "约一堆朋友出去玩/聚会", impact: { So1: 1, So2: 1 } },
      { label: "B", text: "和一两个好朋友待着就好", impact: { So2: -1, So3: 1 } },
      { label: "C", text: "一个人待着，做点喜欢的事", impact: { So1: -1 } },
      { label: "D", text: "躺一整天，谁也别来找我", impact: { So1: -1, Ac1: -1 } },
    ],
  },
  {
    id: 22,
    group: "social",
    question: "你更喜欢哪种社交方式？",
    options: [
      { label: "A", text: "大型聚会，人越多越热闹", impact: { So1: 1, So2: 1 } },
      { label: "B", text: "小型聚餐，三五个好友就够了", impact: { So2: -1, So3: 1 } },
      { label: "C", text: "线上聊天就够了，见面好累", impact: { So1: -1 } },
      { label: "D", text: "不需要社交，我自己就很充实", impact: { So1: -1, S2: 1 } },
    ],
  },
  {
    id: 23,
    group: "social",
    question: "你会主动维护朋友关系吗？",
    options: [
      { label: "A", text: "会，定期约出来/发消息关心", impact: { So2: 1, So1: 1 } },
      { label: "B", text: "偶尔会，想起来就联系一下", impact: { So2: 0.5 } },
      { label: "C", text: "不会主动，但别人找我我一定回", impact: { So2: -1 } },
      { label: "D", text: "有事说事，没事别找我", impact: { So2: -1, So3: 1 } },
    ],
  },
  {
    id: 24,
    group: "social",
    question: "你在不同人面前（家人/朋友/同事），表现一样吗？",
    options: [
      { label: "A", text: "完全一样，我就是我", impact: { So3: 1, So2: -1 } },
      { label: "B", text: "大体一样，但会稍微调整", impact: { So3: 1 } },
      { label: "C", text: "有点差别，不同场合不同状态", impact: { So3: -0.5, So1: 0.5 } },
      { label: "D", text: "差别很大，见人说人话见鬼说鬼话", impact: { So3: -1, So1: 1 } },
    ],
  },
  {
    id: 25,
    group: "social",
    question: "有人当面夸你长得好看/有魅力，你会？",
    options: [
      { label: "A", text: "「谢谢！」开心接受", impact: { So3: 1, Em2: 1 } },
      { label: "B", text: "「哈哈没有啦」嘴上谦虚心里乐", impact: { Em2: -1, So3: 1 } },
      { label: "C", text: "脸红，不知道说什么好", impact: { Em2: -1, Em1: 0.5 } },
      { label: "D", text: "怀疑 ta 是不是有事求我", impact: { So3: 1, M1: -1 } },
    ],
  },
  {
    id: 26,
    group: "social",
    question: "你和新认识的人聊天，通常谁先找话题？",
    options: [
      { label: "A", text: "我，我喜欢了解新朋友", impact: { So1: 1, Ac1: 1 } },
      { label: "B", text: "看情况，气氛好我就多聊", impact: { So1: 0.5 } },
      { label: "C", text: "等对方开口，我不太擅长找话题", impact: { So1: -1, Ac1: -1 } },
      { label: "D", text: "希望对方也别开口，安静待着挺好", impact: { So1: -1, S2: 1 } },
    ],
  },
  {
    id: 27,
    group: "social",
    question: "你在群聊里通常是？",
    options: [
      { label: "A", text: "话最多的那个，永远在接梗", impact: { So1: 1, Em2: 1 } },
      { label: "B", text: "偶尔冒个泡，发表情包", impact: { So1: -1, So3: 1 } },
      { label: "C", text: "只看不说，默默围观", impact: { So1: -1, So2: -1 } },
      { label: "D", text: "消息太多直接免打扰", impact: { So1: -1, So2: -1 } },
    ],
  },
  {
    id: 28,
    group: "social",
    question: "你会把秘密告诉好朋友吗？",
    options: [
      { label: "A", text: "会，什么都跟最好的朋友说", impact: { Em2: 1, So2: 1 } },
      { label: "B", text: "看是什么事，有些会有些不会", impact: { So3: 1, Em2: -1 } },
      { label: "C", text: "不太会，怕传出去", impact: { Em2: -1, So2: -0.5 } },
      { label: "D", text: "不会，谁都不告诉", impact: { Em2: -1, So2: -1 } },
    ],
  },
  {
    id: 29,
    group: "social",
    question: "你发现有人在背后说你坏话，你会？",
    options: [
      { label: "A", text: "直接找 ta 当面说清楚", impact: { So3: 1, Ac1: 1, Em2: 1 } },
      { label: "B", text: "发消息问 ta 什么意思", impact: { Ac1: 0.5, So3: 0.5 } },
      { label: "C", text: "假装不知道，但默默疏远 ta", impact: { So3: -1, Em2: -1 } },
      { label: "D", text: "无所谓，反正 ta 也不重要", impact: { Em1: -1, Em3: 1 } },
    ],
  },
  {
    id: 30,
    group: "social",
    question: "你最希望别人怎么评价你？",
    options: [
      { label: "A", text: "「ta 好有趣，跟 ta 在一起很开心」", impact: { So1: 1, Em2: 1 } },
      { label: "B", text: "「ta 靠谱，什么事交给 ta 都放心」", impact: { So3: 1, So2: -1 } },
      { label: "C", text: "「ta 人真好，特别温柔体贴」", impact: { Em2: 1, So1: 1 } },
      { label: "D", text: "「ta 很厉害，在某个领域特别强」", impact: { S1: 1, M3: 1 } },
    ],
  },

  // ===================== 行动力 (Q31-40) =====================
  {
    id: 31,
    group: "action",
    question: "你看到一个超想买的东西但有点贵，你会？",
    options: [
      { label: "A", text: "先买了再说，喜欢最重要", impact: { Ac1: 1, Ac2: 1 } },
      { label: "B", text: "加购物车，等打折再买", impact: { Ac1: -1, Ac2: -1 } },
      { label: "C", text: "纠结好几天，最后大概率不买", impact: { Ac1: -1, Ac3: 1 } },
      { label: "D", text: "算了，看看就好，买了也没地方放", impact: { Ac1: -1, Ac3: -1 } },
    ],
  },
  {
    id: 32,
    group: "action",
    question: "你开始学一个新技能（乐器/编程/画画），能坚持多久？",
    options: [
      { label: "A", text: "一旦开始就会一直学到学会", impact: { Ac3: 1, Ac1: 1 } },
      { label: "B", text: "能坚持一阵子，但需要有正反馈", impact: { Ac3: 1, Ac1: -1 } },
      { label: "C", text: "断断续续，想起来就练一下", impact: { Ac3: -0.5 } },
      { label: "D", text: "三天热度，过了新鲜劲就放下了", impact: { Ac3: -1 } },
    ],
  },
  {
    id: 33,
    group: "action",
    question: "你面前有两条路：一条稳定但无聊，一条充满不确定性但很刺激，你选？",
    options: [
      { label: "A", text: "刺激的！人生就是要折腾", impact: { Ac2: 1, Ac1: 1 } },
      { label: "B", text: "先试试刺激的，不行再换", impact: { Ac2: 0.5, Ac1: 0.5 } },
      { label: "C", text: "稳定的好，我不想冒险", impact: { Ac2: -1, Ac1: -1 } },
      { label: "D", text: "纠结很久，最后还是选了稳定的", impact: { Ac2: -1, Ac1: -1 } },
    ],
  },
  {
    id: 34,
    group: "action",
    question: "你做决定通常要多久？",
    options: [
      { label: "A", text: "很快，凭直觉几分钟就定了", impact: { Ac1: 1 } },
      { label: "B", text: "想一想，几小时到一天", impact: { Ac1: -0.5 } },
      { label: "C", text: "要纠结好几天，反复权衡", impact: { Ac1: -1, Ac3: 1 } },
      { label: "D", text: "能拖就拖，直到不得不做决定", impact: { Ac1: -1, Ac3: -1 } },
    ],
  },
  {
    id: 35,
    group: "action",
    question: "你做一个项目做了一半，发现方向可能有问题，你会？",
    options: [
      { label: "A", text: "立刻推翻重来，不能将错就错", impact: { Ac1: 1, M2: 1 } },
      { label: "B", text: "停下来重新评估，再决定要不要改", impact: { Ac1: 0.5, M2: 0.5 } },
      { label: "C", text: "在现有基础上修补，尽量少浪费", impact: { Ac3: 1, Ac1: -1 } },
      { label: "D", text: "先做完再说，以后再改", impact: { Ac3: 1, Ac1: -1, M2: -1 } },
    ],
  },
  {
    id: 36,
    group: "action",
    question: "你更容易因为什么而放弃一件事？",
    options: [
      { label: "A", text: "遇到困难/太麻烦了", impact: { Ac3: -1 } },
      { label: "B", text: "发现没有想象中有趣", impact: { Ac3: -1, S3: 1 } },
      { label: "C", text: "有了更想做的事", impact: { Ac3: -0.5, Ac1: 0.5 } },
      { label: "D", text: "很少放弃，除非真的做不下去", impact: { Ac3: 1 } },
    ],
  },
  {
    id: 37,
    group: "action",
    question: "面对一个高风险高回报的机会（创业/投资），你会？",
    options: [
      { label: "A", text: "冲！富贵险中求", impact: { Ac2: 1, Ac1: 1 } },
      { label: "B", text: "小试一下，投一点试试水", impact: { Ac2: 0.5, Ac1: 0.5 } },
      { label: "C", text: "犹豫，如果有人陪我一起就敢", impact: { Ac2: -1 } },
      { label: "D", text: "算了，我赔不起", impact: { Ac2: -1, Ac1: -1 } },
    ],
  },
  {
    id: 38,
    group: "action",
    question: "你做一件事的动力通常来自？",
    options: [
      { label: "A", text: "想到就做，不需要什么动力", impact: { Ac1: 1, S3: 1 } },
      { label: "B", text: "有个明确的目标/奖励", impact: { Ac1: 0.5, S3: 0.5 } },
      { label: "C", text: "需要 deadline 或别人催", impact: { Ac1: -1, S3: -1 } },
      { label: "D", text: "看到别人的成功案例才有信心", impact: { Ac1: -1, Ac2: -1 } },
    ],
  },
  {
    id: 39,
    group: "action",
    question: "你有一个很棒的想法但还没准备好，你会？",
    options: [
      { label: "A", text: "先做起来，边做边调整", impact: { Ac1: 1, Ac2: 1 } },
      { label: "B", text: "先做个简单计划再动手", impact: { Ac1: 0.5, Ac3: 0.5 } },
      { label: "C", text: "做好充分准备再开始", impact: { Ac1: -1, Ac3: 1 } },
      { label: "D", text: "一直想着但就是不动手", impact: { Ac1: -1, Ac3: -1 } },
    ],
  },
  {
    id: 40,
    group: "action",
    question: "如果只能选一个，你更看重？",
    options: [
      { label: "A", text: "速度——能多快就多快", impact: { Ac1: 1, M3: 1 } },
      { label: "B", text: "质量——要做就做到最好", impact: { Ac3: 1, Ac1: -1 } },
      { label: "C", text: "灵活——随时可以调整方向", impact: { Ac3: -1, M2: 1 } },
      { label: "D", text: "安全——别出岔子就好", impact: { Ac2: -1, M2: -1 } },
    ],
  },

  // ===================== 价值观/心态 (Q41-50) =====================
  {
    id: 41,
    group: "mindset",
    question: "你觉得这个世界总体上是？",
    options: [
      { label: "A", text: "越来越好的，未来充满希望", impact: { M1: 1 } },
      { label: "B", text: "好坏参半，看运气和位置", impact: { M1: -0.5 } },
      { label: "C", text: "挺难的，普通人活着就不容易", impact: { M1: -1 } },
      { label: "D", text: "一天不如一天，完蛋了", impact: { M1: -1, M3: -1 } },
    ],
  },
  {
    id: 42,
    group: "mindset",
    question: `你看到一条"禁止通行"的标识，但你知道绕过去其实更快，你会？`,
    options: [
      { label: "A", text: "直接绕过去，标识又不是法律", impact: { M2: 1 } },
      { label: "B", text: "犹豫一下，大概率还是绕", impact: { M2: 1, Ac1: -1 } },
      { label: "C", text: "看看有没有人管，没人管就绕", impact: { M2: 0.5 } },
      { label: "D", text: "老老实实走正常路，别惹麻烦", impact: { M2: -1 } },
    ],
  },
  {
    id: 43,
    group: "mindset",
    question: "你更认同哪句话？",
    options: [
      { label: "A", text: "「不争馒头争口气」", impact: { M3: 1 } },
      { label: "B", text: "「尽人事，听天命」", impact: { M3: 0.5, M1: 0.5 } },
      { label: "C", text: "「佛系一点，不争不抢」", impact: { M3: -1, M1: 1 } },
      { label: "D", text: "「差不多就行了，别太累」", impact: { M3: -1, Ac1: -1 } },
    ],
  },
  {
    id: 44,
    group: "mindset",
    question: `你对"成功"的定义是？`,
    options: [
      { label: "A", text: "在某个领域做到顶尖，被人认可", impact: { M3: 1, M2: -1 } },
      { label: "B", text: "做自己热爱的事，过想过的生活", impact: { S3: 1, S2: 1 } },
      { label: "C", text: "经济自由，不用为钱发愁", impact: { M3: 0.5, Ac1: 0.5 } },
      { label: "D", text: "健康平安，家人开心就好", impact: { M3: -1, M1: 1 } },
    ],
  },
  {
    id: 45,
    group: "mindset",
    question: "好朋友做了一件你觉得不太对的事，你会？",
    options: [
      { label: "A", text: "直接告诉 ta，我觉得你这样不好", impact: { So3: 1, M2: 1 } },
      { label: "B", text: "委婉提醒一下，听不听随 ta", impact: { So3: 0.5, M2: 0.5 } },
      { label: "C", text: "虽然觉得不对，但尊重 ta 的选择", impact: { M2: -1, Em2: -1 } },
      { label: "D", text: "跟我没关系，又没影响我", impact: { M1: -1, So2: -1 } },
    ],
  },
  {
    id: 46,
    group: "mindset",
    question: "你更容易被什么打动？",
    options: [
      { label: "A", text: "一个热血的逆袭故事", impact: { M3: 1, M1: 1 } },
      { label: "B", text: "一个温暖的治愈瞬间", impact: { Em1: 1, M1: 1 } },
      { label: "C", text: "一个深刻的哲理/反思", impact: { S2: 1, Em1: 1 } },
      { label: "D", text: "一个普通人认真生活的日常", impact: { M1: 0.5, So3: 0.5 } },
    ],
  },
  {
    id: 47,
    group: "mindset",
    question: `你对"规则"的态度是？`,
    options: [
      { label: "A", text: "规则就是用来打破的", impact: { M2: 1 } },
      { label: "B", text: "合理的遵守，不合理的想办法绕过", impact: { M2: 1, Ac1: 1 } },
      { label: "C", text: "看情况，对自己有利就遵守", impact: { M2: 0.5 } },
      { label: "D", text: "大部分规则还是应该遵守的", impact: { M2: -1 } },
    ],
  },
  {
    id: 48,
    group: "mindset",
    question: "你更容易因为什么而感动？",
    options: [
      { label: "A", text: "一个人默默努力了很久终于成功了", impact: { M3: 1, S3: 1 } },
      { label: "B", text: "一个很小的善意举动（比如陌生人让座）", impact: { Em1: 1, M1: 1 } },
      { label: "C", text: "一个关于人生意义的深度对话", impact: { S2: 1, Em1: 1 } },
      { label: "D", text: "一首歌/一部电影里的某个画面", impact: { Em1: 1, Em2: 0.5 } },
    ],
  },
  {
    id: 49,
    group: "mindset",
    question: "如果明天就是世界末日，你今晚会做什么？",
    options: [
      { label: "A", text: "和最重要的人待在一起", impact: { So2: 1, Em2: 1 } },
      { label: "B", text: "做一件一直想做但没做的事", impact: { Ac2: 1, S3: 1 } },
      { label: "C", text: "跟所有没来得及说的人说声谢谢/对不起", impact: { Em2: 1, So3: 1 } },
      { label: "D", text: "该干嘛干嘛，说不定只是谣言", impact: { M1: 1, Ac1: -1 } },
    ],
  },
  {
    id: 50,
    group: "mindset",
    question: "你更想成为哪种人？",
    options: [
      { label: "A", text: "改变世界的人", impact: { M3: 1, M2: 1, S1: 1 } },
      { label: "B", text: "理解世界的人", impact: { S2: 1, Em1: 1 } },
      { label: "C", text: "温暖世界的人", impact: { Em2: 1, So2: 1 } },
      { label: "D", text: "享受世界的人", impact: { M1: 1, M3: -1, Ac1: -1 } },
    ],
  },
];

const hiddenQuestions = [
  {
    id: 51,
    trigger: "lazyCount >= 5",
    question: "你现在最想做的事情是？",
    options: [
      { label: "A", text: "来杯冰啤酒，别的什么都不想", impact: { M3: -1, Ac1: -1, M1: 0.5 } },
      { label: "B", text: "继续躺着，什么啤酒不啤酒的", impact: { Ac1: -1, S3: -1 } },
      { label: "C", text: "其实我挺想做点什么的……", impact: { Ac1: 1, S3: 0.5 } },
      { label: "D", text: "刷会手机吧，等有动力了再说", impact: { Ac1: -1, Ac3: -1 } },
    ],
  },
  {
    id: 52,
    trigger: "prevAnswer === 'A'",
    question: "你喝完酒之后，通常会？",
    options: [
      { label: "A", text: "变成话痨，拉着人聊天到天亮", impact: { Em2: 1, So1: 1 } },
      { label: "B", text: "变成哲学家，开始思考人生意义", impact: { Em1: 1, S2: 0.5 } },
      { label: "C", text: "变得感性，容易被小事感动", impact: { Em1: 1, Em2: 0.5 } },
      { label: "D", text: "直接倒头就睡，酒品极好", impact: { Em2: -0.5, Em3: 1 } },
    ],
  },
];

export { questions, hiddenQuestions };
