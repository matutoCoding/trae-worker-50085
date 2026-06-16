export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/production/index',
    'pages/product/index',
    'pages/order/index',
    'pages/material/index',
    'pages/pulping/index',
    'pages/paperMaking/index',
    'pages/drying/index',
    'pages/grading/index',
    'pages/customOrder/index',
    'pages/sales/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#4A7C59',
    navigationBarTitleText: '竹纸工坊',
    navigationBarTextStyle: 'white',
    backgroundColor: '#F7F4ED'
  },
  tabBar: {
    color: '#8B8072',
    selectedColor: '#4A7C59',
    backgroundColor: '#FFFFFF',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页'
      },
      {
        pagePath: 'pages/production/index',
        text: '生产'
      },
      {
        pagePath: 'pages/product/index',
        text: '产品'
      },
      {
        pagePath: 'pages/order/index',
        text: '订单'
      }
    ]
  }
})
