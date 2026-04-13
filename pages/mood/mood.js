Page({
  data: {
    emotionTrend: [
      { day: '周一', mood: '焦虑', note: '加班后想暴食' },
      { day: '周三', mood: '平稳', note: '午睡 20 分钟后状态回升' },
      { day: '周日', mood: '轻松', note: '八段锦后食欲更平和' }
    ],
    overeatSummary: {
      calories: '+684 kcal',
      reason: '奶茶 + 炸鸡集中在压力高峰时段',
      impact: '可能导致 2-3 天水肿、睡眠变浅和胃部负担'
    },
    repairPlan: [
      '今天剩余两餐回归清淡高蛋白，不再极端节食',
      '晚饭后散步 30 分钟，帮助稳定血糖与情绪',
      '睡前记录诱因，明天提前准备低热量解馋替代品'
    ],
    chatMessages: [
      { role: 'ai', text: '我看到你这次吃多，更多是压力触发，不是“自控力差”。我们先一起拆解。' },
      { role: 'user', text: '我怕这顿又把前几天白费了。' },
      { role: 'ai', text: '一顿不会毁掉趋势。你更需要的是稳住接下来 24 小时，而不是补偿性挨饿。' }
    ]
  }
})
