const { getCategories, getSpotsByCategory, searchSpots, getRecommend } = require('../../utils/spot-data');

Page({
  data: {
    keyword: '',
    categories: [],
    activeCategory: '全部',
    spotList: [],
    recommendList: [],
    showSearch: false,
  },

  onLoad() {
    this.setData({
      categories: getCategories(),
      spotList: getSpotsByCategory('全部'),
      recommendList: getRecommend(),
    });
  },

  // 搜索
  onSearchInput(e) {
    const keyword = e.detail.value;
    this.setData({ keyword });
    if (keyword.trim()) {
      this.setData({ spotList: searchSpots(keyword), showSearch: true });
    } else {
      this.setData({ spotList: getSpotsByCategory(this.data.activeCategory), showSearch: false });
    }
  },

  onSearchClear() {
    this.setData({ keyword: '', showSearch: false });
    this.setData({ spotList: getSpotsByCategory(this.data.activeCategory) });
  },

  onSearchFocus() {
    if (this.data.keyword.trim()) {
      this.setData({ showSearch: true });
    }
  },

  // 分类切换
  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({
      activeCategory: category,
      spotList: getSpotsByCategory(category),
      keyword: '',
      showSearch: false,
    });
  },

  // 跳转详情
  onSpotTap(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  // 分享
  onShareAppMessage() {
    return {
      title: '富阳旅游 - 发现富春山居之美',
      path: '/pages/index/index'
    };
  }
});
