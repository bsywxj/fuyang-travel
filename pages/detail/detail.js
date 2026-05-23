const { getSpotById } = require('../../utils/spot-data');

Page({
  data: {
    spot: null,
    currentTab: 'features',
  },

  onLoad(options) {
    const spot = getSpotById(options.id);
    if (spot) {
      this.setData({ spot });
      wx.setNavigationBarTitle({ title: spot.name });
    }
  },

  // 切换详情Tab
  onTabTap(e) {
    this.setData({ currentTab: e.currentTarget.dataset.tab });
  },

  // 拨打电话
  onCallTap() {
    wx.makePhoneCall({ phoneNumber: '0571-12345678' });
  },

  // 导航
  onNavTap() {
    const { spot } = this.data;
    if (!spot) return;
    wx.openLocation({
      latitude: spot.coordinate.lat,
      longitude: spot.coordinate.lng,
      name: spot.name,
      address: '杭州市富阳区',
      scale: 14,
    });
  },

  // 分享
  onShareAppMessage() {
    const { spot } = this.data;
    return {
      title: spot ? `${spot.name} - 富阳旅游` : '富阳旅游',
      path: spot ? `/pages/detail/detail?id=${spot.id}` : '/pages/index/index',
    };
  },
});
