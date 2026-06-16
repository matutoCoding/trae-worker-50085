import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';
import { SalesRecord } from '@/types';

const SalesPage: React.FC = () => {
  const { salesRecords } = usePaperMillStore();
  const [activeStatus, setActiveStatus] = useState<string>('全部');

  const statusFilters = ['全部', '待付款', '已付款', '已发货', '已完成'];

  const filtered = activeStatus === '全部'
    ? salesRecords
    : salesRecords.filter(s => s.status === activeStatus);

  const statusMap: Record<string, { text: string; className: string }> = {
    '待付款': { text: '待付款', className: styles.payUnpaid },
    '已付款': { text: '已付款', className: styles.payPaid },
    '已发货': { text: '已发货', className: styles.payShipped },
    '已完成': { text: '已完成', className: styles.payDone }
  };

  const totalAmount = salesRecords.reduce((s, r) => s + r.totalPrice, 0);
  const totalPapers = salesRecords.reduce((s, r) => s + r.quantity, 0);
  const paidAmount = salesRecords
    .filter(r => ['已付款', '已发货', '已完成'].includes(r.status))
    .reduce((s, r) => s + r.totalPrice, 0);

  const handleView = (r: SalesRecord) => {
    console.log('[SalesPage] 查看:', r.orderNo);
    const content = [
      `单号：${r.orderNo}`,
      `客户：${r.customerName}`,
      `产品：${r.productName}`,
      `规格：${r.spec}`,
      `数量：${r.quantity.toLocaleString()}张`,
      `单价：¥${r.unitPrice.toFixed(2)}`,
      `合计：¥${r.totalPrice.toLocaleString()}`,
      `━━━━━━━━━━━━━━━━`,
      `批次：${r.batchNos.join('、')}`,
      `支付方式：${r.paymentMethod}`,
      `状态：${r.status}`,
      `销售日期：${r.salesDate}`,
      r.remark ? `备注：${r.remark}` : ''
    ].filter(Boolean).join('\n');

    Taro.showModal({
      title: r.productName,
      content,
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>销售台账</Text>
        <Text className={styles.pageDesc}>纸品销售·交易记录·账款管理</Text>
      </View>

      <View className={styles.statSection}>
        <View className={styles.statMain}>
          <Text className={styles.statMainLabel}>累计销售总额</Text>
          <Text className={styles.statMainAmount}>¥{totalAmount.toLocaleString()}</Text>
        </View>
        <View className={styles.statRow}>
          <View className={styles.statCell}>
            <Text className={styles.statCellNum}>{salesRecords.length}</Text>
            <Text className={styles.statCellLabel}>订单笔数</Text>
          </View>
          <View className={styles.statCell}>
            <Text className={styles.statCellNum}>{totalPapers.toLocaleString()}</Text>
            <Text className={styles.statCellLabel}>销售张数</Text>
          </View>
          <View className={styles.statCell}>
            <Text className={styles.statCellNum}>{paidAmount.toLocaleString()}</Text>
            <Text className={styles.statCellLabel}>已收款(元)</Text>
          </View>
        </View>
      </View>

      <View className={styles.filterBar}>
        {statusFilters.map((s) => (
          <View
            key={s}
            className={classnames(styles.filterItem, activeStatus === s && styles.filterActive)}
            onClick={() => setActiveStatus(s)}
          >
            <Text>{s}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((r) => {
          const status = statusMap[r.status] || statusMap['待付款'];
          return (
            <View key={r.id} className={styles.recordCard} onClick={() => handleView(r)}>
              <View className={styles.cardHeader}>
                <Text className={styles.saleNo}>{r.orderNo}</Text>
                <View className={classnames(styles.payTag, status.className)}>
                  <Text>{status.text}</Text>
                </View>
              </View>

              <Text className={styles.productName}>{r.productName}</Text>

              <View className={styles.batchTags}>
                {r.batchNos.map((b, i) => (
                  <Text key={i} className={styles.batchTag}>{b}</Text>
                ))}
              </View>

              <View className={styles.infoGrid}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>规格尺寸</Text>
                  <Text className={styles.infoValue}>{r.spec}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>销售数量</Text>
                  <Text className={styles.infoValue}>{r.quantity.toLocaleString()}张</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>单价</Text>
                  <Text className={styles.infoValue}>¥{r.unitPrice.toFixed(2)}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>支付方式</Text>
                  <Text className={styles.infoValue}>{r.paymentMethod}</Text>
                </View>
              </View>

              <View className={styles.footerRow}>
                <View className={styles.customerInfo}>
                  <Text className={styles.customerName}>{r.customerName}</Text>
                  <Text className={styles.saleDate}>{r.salesDate}</Text>
                </View>
                <View className={styles.priceCol}>
                  <Text className={styles.priceUnit}>合计金额</Text>
                  <Text className={styles.priceTotal}>¥{r.totalPrice.toLocaleString()}</Text>
                </View>
              </View>
            </View>
          );
        })
      ) : (
        <EmptyState icon="销" title="暂无记录" desc="该状态下暂无销售记录" />
      )}
    </View>
  );
};

export default SalesPage;
