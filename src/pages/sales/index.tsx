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
  const [activePay, setActivePay] = useState<string>('全部');

  const pays = ['全部', '已付款', '待付款', '部分付款'];

  const filtered = activePay === '全部'
    ? salesRecords
    : salesRecords.filter(s => s.paymentStatus === activePay);

  const payMap: Record<string, { text: string; className: string }> = {
    '已付款': { text: '已付款', className: styles.payPaid },
    '待付款': { text: '待付款', className: styles.payUnpaid },
    '部分付款': { text: '部分付款', className: styles.payPartial }
  };

  const totalAmount = salesRecords.reduce((s, r) => s + r.totalAmount, 0);
  const totalPapers = salesRecords.reduce((s, r) => s + r.quantity, 0);
  const paidAmount = salesRecords
    .filter(r => r.paymentStatus === '已付款')
    .reduce((s, r) => s + r.totalAmount, 0);

  const handleView = (s: SalesRecord) => {
    console.log('[SalesPage] 查看:', s.saleNo);
    const content = [
      `单号：${s.saleNo}`,
      `客户：${s.customerName}`,
      `电话：${s.contact || '-'}`,
      `产品：${s.productName}`,
      `批次：${s.batchNos.join('、')}`,
      `规格：${s.spec}`,
      `数量：${s.quantity.toLocaleString()}张`,
      `单价：¥${s.unitPrice.toFixed(2)}`,
      `合计：¥${s.totalAmount.toLocaleString()}`,
      `状态：${s.paymentStatus}`,
      `日期：${s.saleDate}`,
      s.remark ? `备注：${s.remark}` : ''
    ].filter(Boolean).join('\n');

    Taro.showModal({
      title: s.productName,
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
        {pays.map((p) => (
          <View
            key={p}
            className={classnames(styles.filterItem, activePay === p && styles.filterActive)}
            onClick={() => setActivePay(p)}
          >
            <Text>{p}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((r) => {
          const pay = payMap[r.paymentStatus] || payMap['待付款'];
          return (
            <View key={r.id} className={styles.recordCard} onClick={() => handleView(r)}>
              <View className={styles.cardHeader}>
                <Text className={styles.saleNo}>{r.saleNo}</Text>
                <View className={classnames(styles.payTag, pay.className)}>
                  <Text>{pay.text}</Text>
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
                  <Text className={styles.infoLabel}>销售日期</Text>
                  <Text className={styles.infoValue}>{r.saleDate}</Text>
                </View>
              </View>

              <View className={styles.footerRow}>
                <View className={styles.customerInfo}>
                  <Text className={styles.customerName}>{r.customerName}</Text>
                  <Text className={styles.saleDate}>{r.saleDate}</Text>
                </View>
                <View className={styles.priceCol}>
                  <Text className={styles.priceUnit}>合计金额</Text>
                  <Text className={styles.priceTotal}>¥{r.totalAmount.toLocaleString()}</Text>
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
