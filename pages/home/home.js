Page({
  data: {
    featuredItems: [
      { id: 1, name: '像素钥匙扣', price: 39, desc: '30分钟完成，适合初体验' },
      { id: 2, name: '节日冰箱贴', price: 59, desc: '亲子共创，带走温暖记忆' },
      { id: 3, name: '定制角色挂件', price: 99, desc: '根据你的图案设计专属款' }
    ]
  },
  goWorkshop() {
    wx.switchTab({
      url: '/pages/workshop/workshop'
    });
  }
});
