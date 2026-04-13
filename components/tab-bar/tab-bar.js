Component({
  properties: {
    current: {
      type: String,
      value: 'index'
    }
  },
  data: {
    tabs: [
      { key: 'index', text: '首页', icon: '树', path: '/pages/index/index' },
      { key: 'nutrition', text: '饮食', icon: '食', path: '/pages/nutrition/nutrition' },
      { key: 'sport', text: '运动', icon: '练', path: '/pages/sport/sport' },
      { key: 'mood', text: '情绪', icon: '心', path: '/pages/mood/mood' },
      { key: 'community', text: '社区', icon: '友', path: '/pages/community/community' }
    ]
  },
  methods: {
    switchTab(event) {
      const { path, key } = event.currentTarget.dataset
      if (key === this.properties.current) {
        return
      }
      wx.navigateTo({
        url: path
      })
    }
  }
})
