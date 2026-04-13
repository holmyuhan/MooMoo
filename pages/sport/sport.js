Page({
  data: {
    deviceStatus: [
      { name: '运动手表', status: '已连接', detail: '同步步数 / 心率 / 睡眠' },
      { name: '蓝牙体脂秤', status: '最近更新 08:20', detail: '体脂率 31.6% / 肌肉量稳定' }
    ],
    trainingCards: [
      { title: 'AI 跟练纠正', desc: '深蹲、开合跳、弹力带动作自动识别姿态', tone: 'leaf' },
      { title: '传统运动视频', desc: '八段锦、健身气功、燃脂舞、经络拉伸', tone: 'sun' },
      { title: '本周计划制定', desc: '根据经期、疲劳度和时间空档生成训练安排', tone: 'river' }
    ],
    sportMetrics: [
      { label: '本周运动时长', value: '286 min' },
      { label: '平均日步数', value: '9134' },
      { label: '力量训练频次', value: '3 次' }
    ],
    routines: [
      { name: '晨起唤醒拉伸', time: '12 分钟', note: '适合久坐人群，减轻启动困难' },
      { name: '八段锦舒展', time: '18 分钟', note: '中国传统跟练，降低压力性进食' },
      { name: '低冲击燃脂循环', time: '25 分钟', note: '膝盖友好，适合大体重起步' }
    ]
  }
})
