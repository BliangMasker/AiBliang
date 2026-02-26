Page({
  data: {
    classes: [
      { id: 101, name: '新手入门课', time: '周六 10:00-11:30', level: '零基础', spots: 6 },
      { id: 102, name: '进阶造型课', time: '周六 15:00-17:00', level: '有基础', spots: 4 },
      { id: 103, name: '亲子创作课', time: '周日 14:00-16:00', level: '6岁+', spots: 8 }
    ]
  },
  bookClass(e) {
    const classId = e.currentTarget.dataset.id;
    const selected = this.data.classes.find((item) => item.id === classId);
    wx.showToast({
      title: `已预约：${selected.name}`,
      icon: 'success'
    });
  }
});
