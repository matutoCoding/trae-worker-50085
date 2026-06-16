import React, { useState } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import OrderCard from '@/components/OrderCard';
import EmptyState from '@/components/EmptyState';
import { CustomOrder, SalesRecord } from '@/types';

const OrderPage: React.FC = () => {
  const { orders, salesRecords, statistics } = usePaperMillStore();
  const [activeTab, setActiveTab] = useState<'order' | 'sales'>('order');

  const handleNavigate = (path: string) => {
    console.log('[OrderPage] 跳转:', path);
    Taro.navigateTo({
      url: path,
      fail: (err) => {
        console.error('[OrderPage] 跳转失败:', err);
        Taro.showToast({ title: '跳转失败', icon: 'none' });
      }
    });
  };

  const handleOrderAction = (order: CustomOrder) => {
    console.log('[OrderPage] 查看订单:', order.orderNo);
    Taro.showModal({
      title: order.orderNo,
      content: `客户：${order.customerName}\n纸品：${order.paperName}\n数量：${order.quantity.toLocaleString()}张\n金额：¥${order.totalPrice.toLocaleString()}`,
      showCancel: false
    });
  };

  const handleSalesAction = (record: SalesRecord) => {
    console.log('[OrderPage] 查看销售:', record.orderNo);
    Taro.showModal({
      title: record.orderNo,
      content: `客户：${record.customerName}\n产品：${record.productName}\n数量：${record.quantity.toLocaleString()}\n金额：¥${record.totalPrice.toLocaleString()}\n付款方式：${record.paymentMethod}`,
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>订单销售</Text>
        <Text className={styles.pageDesc}>定制订单管理 · 销售台账记录</Text>
      </View>

      <View className={styles.statRow}>
        <View className={styles.statCard}>
          <Text className={styles.statNum}>{statistics.pendingOrders}</Text>
          <Text className={styles.statLabel}>待处理订单</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={classnames(styles.statNum, styles.statNumOrange)}>
            {orders.filter(o => o.status === '生产中').length}
          </Text>
          <Text className={styles.statLabel}>生产中</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={classnames(styles.statNum, styles.statNumRed)}>
            ¥{statistics.monthSales.toLocaleString()}
          </Text>
          <Text className={styles.statLabel}>本月销售额</Text>
        </View>
      </View>

      <View className={styles.entryRow}>
        <View className={styles.entryCard} onClick={() => handleNavigate('/pages/customOrder/index')}>
          <View className={classnames(styles.entryIcon, styles.iconOrder)}>
            <Text>订</Text>
          </View>
          <View className={styles.entryInfo}>
            <Text className={styles.entryTitle}>定制订单</Text>
            <Text className={styles.entrySub}>书画纸·修复纸定制</Text>
          </View>
        </View>
        <View className={styles.entryCard} onClick={() => handleNavigate('/pages/sales/index')}>
          <View className={classnames(styles.entryIcon, styles.iconSales)}>
            <Text>销</Text>
          </View>
          <View className={styles.entryInfo}>
            <Text className={styles.entryTitle}>销售台账</Text>
            <Text className={styles.entrySub}>纸品销售记录</Text>
          </View>
        </View>
      </View>

      <View className={styles.tabs}>
        <View
          className={classnames(styles.tabItem, activeTab === 'order' && styles.tabActive)}
          onClick={() => setActiveTab('order')}
        >
          <Text>定制订单 ({orders.length})</Text>
        </View>
        <View
          className={classnames(styles.tabItem, activeTab === 'sales' && styles.tabActive)}
          onClick={() => setActiveTab('sales')}
        >
          <Text>销售记录 ({salesRecords.length})</Text>
        </View>
      </View>

      {activeTab === 'order' ? (
        orders.length > 0 ? (
          orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onAction={handleOrderAction}
              actionText="查看详情"
            />
          ))
        ) : (
          <EmptyState icon="订" title="暂无订单" desc="暂无定制订单记录" />
        )
      ) : (
        <SalesList
          salesRecords={salesRecords}
          onAction={handleSalesAction}
        />
      )}
    </View>
  );
};

const SalesList: React.FC<{
  salesRecords: SalesRecord[];
  onAction: (record: SalesRecord) => void;
}> = ({ salesRecords, onAction }) => {
  return (
    <ScrollView scrollY>
      {salesRecords.length > 0 ? (
        salesRecords.map((record) => (
          <View
            key={record.id}
            style={{
              background: '#fff',
              borderRadius: '16rpx',
              padding: '32rpx',
              boxShadow: '0 2rpx 12rpx rgba(44, 36, 22, 0.08)',
              marginBottom: '24rpx'
            }}
            onClick={() => onAction(record)}
          >
            <View style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16rpx' }}>
              <Text style={{ fontSize: '24rpx', color: '#8B8072', fontFamily: 'monospace' }}>{record.orderNo}</Text>
              <Text style={{
                padding: '6rpx 20rpx',
                borderRadius: '999rpx',
                fontSize: '22rpx',
                background: record.status === '已完成' ? 'rgba(90, 143, 90, 0.12)' :
                            record.status === '已付款' ? 'rgba(74, 124, 89, 0.12)' :
                            record.status === '已发货' ? 'rgba(74, 107, 138, 0.12)' : 'rgba(212, 136, 62, 0.12)',
                color: record.status === '已完成' ? '#5A8F5A' :
                       record.status === '已付款' ? '#4A7C59' :
                       record.status === '已发货' ? '#4A6B8A' : '#D4883E'
              }}>
                {record.status}
              </Text>
            </View>
            <View style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12rpx' }}>
              <Text style={{ fontSize: '28rpx', fontWeight: 600, color: '#2C2416' }}>{record.customerName}</Text>
              <Text style={{ fontSize: '32rpx', fontWeight: 700, color: '#C23A30' }}>
                ¥{record.totalPrice.toLocaleString()}
              </Text>
            </View>
            <Text style={{ fontSize: '26rpx', color: '#5A4F3F', marginBottom: '8rpx' }}>{record.productName}</Text>
            <Text style={{ fontSize: '24rpx', color: '#8B8072' }}>{record.spec} · {record.quantity.toLocaleString()}张</Text>
            <View style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16rpx', paddingTop: '16rpx', borderTop: '2rpx solid #EFE8D6' }}>
              <Text style={{ fontSize: '24rpx', color: '#8B8072' }}>{record.salesDate}</Text>
              <Text style={{ fontSize: '24rpx', color: '#8B8072' }}>{record.paymentMethod}</Text>
            </View>
            {record.remark && (
              <Text style={{
                fontSize: '22rpx', color: '#8B8072',
                marginTop: '12rpx',
                padding: '12rpx 16rpx',
                background: '#FBF8F1',
                borderRadius: '8rpx'
              }}>{record.remark}</Text>
            )}
          </View>
        ))
      ) : (
        <EmptyState icon="销" title="暂无销售" desc="暂无销售记录" />
      )}
    </ScrollView>
  );
};

export default OrderPage;
