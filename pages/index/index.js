Page({
  data: {
    userName: '肉肉同学',
    streakDays: 30,
    treeStage: '长出柿子',
    seasonalCard: {
      term: '2026 小满',
      date: '05.21 Thu',
      weather: '杭州 · 24°C / 31°C · 阴转小雨',
      tagline: '小满未满，万物渐盈，最适合把减肥节奏放缓一点、养稳一点。'
    },
    seasonalTips: [
      { type: '饮食', tip: '少冰冷、少重辣，多选薏米、冬瓜、虾仁这类清爽食材，帮助祛湿减负。' },
      { type: '运动', tip: '天气渐热又偏闷，适合快走、八段锦、拉伸这类微微出汗但不过耗的运动。' },
      { type: '情绪', tip: '体重波动别急着否定自己，小满更强调“渐进”，稳定作息比突然加码更重要。' }
    ],
    dailyTasks: [
      { name: '喝水', detail: '8 杯温水', icon: '露', done: true },
      { name: '每日早睡', detail: '23:00 前入睡', icon: '月', done: true },
      { name: '每日运动', detail: '快走 45 分钟', icon: '动', done: true }
    ],
    quickStats: [
      { label: '运动完成率', value: '86%', note: '近 7 天比上周 +12%' },
      { label: '饮食平衡度', value: '78', note: '晚餐油脂下降明显' },
      { label: '情绪晴雨表', value: '平稳', note: '焦虑峰值减少 2 次' }
    ],
    recentOrders: [
      { name: '清润红豆薏米饮', status: '待发货', time: '今日 12:30' },
      { name: '春季轻养暖身贴', status: '配送中', time: '昨天 19:10' }
    ],
    insights: [
      '连续打卡 7 天后，夜间暴食次数明显下降',
      '午后加餐改为酸奶+坚果，晚间饥饿更稳定',
      '早晨拉伸 10 分钟，有助于唤醒代谢感受'
    ],
    navCards: [
      { key: 'nutrition', title: '吃什么不纠结', desc: '热量估算、冰箱规划、菜谱生成', path: '/pages/nutrition/nutrition', tone: 'leaf' },
      { key: 'sport', title: '动起来不受伤', desc: '设备联动、AI 跟练、运动计划', path: '/pages/sport/sport', tone: 'sun' },
      { key: 'mood', title: '焦虑时有人接住你', desc: '数字人陪聊、超额摄入分析、补救计划', path: '/pages/mood/mood', tone: 'river' },
      { key: 'community', title: '找到同频搭子', desc: '热点话题、养生标签、节气补给站', path: '/pages/community/community', tone: 'blush' }
    ],
    treeProgress: 100,
    completedTaskCount: 3,
    todayGrowthText: '今日浇灌进度 100%',
    growthCaption: '三个任务全部完成，生命树已长成完整的小满柿子树。'
  },
  toggleTask(event) {
    const { index } = event.currentTarget.dataset
    const dailyTasks = this.data.dailyTasks.map((task, taskIndex) => {
      if (taskIndex !== index) {
        return task
      }
      return {
        ...task,
        done: !task.done
      }
    })
    const completedTaskCount = dailyTasks.filter((task) => task.done).length
    const stageMap = ['种子待浇灌', '长出树干', '长出树叶', '长出柿子']
    const growthMap = [
      '今天先完成一个任务，生命树就会冒出树干。',
      '完成 1 个任务，树干已经稳稳长出来了。',
      '完成 2 个任务，枝叶舒展开来，离完整只差一步。',
      '三个任务全部完成，生命树已长成完整的小满柿子树。'
    ]
    const treeProgress = Math.round((completedTaskCount / dailyTasks.length) * 100)
    const streakDays = completedTaskCount === dailyTasks.length ? 30 : 29

    this.setData({
      dailyTasks,
      completedTaskCount,
      treeProgress,
      streakDays,
      treeStage: stageMap[completedTaskCount],
      todayGrowthText: `今日浇灌进度 ${treeProgress}%`,
      growthCaption: growthMap[completedTaskCount]
    })
  },
  goPage(event) {
    const { path } = event.currentTarget.dataset
    wx.navigateTo({ url: path })
  }
})
