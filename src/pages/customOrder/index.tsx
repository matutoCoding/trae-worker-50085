import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';
import { CustomOrder } from '@/types';

const CustomOrderPage: React.FC = () => {
  const { orders } = usePaperMillStore();
  const [activeType, setActiveType] = useState<string>('全部');

  const types = ['全部', '书画用纸', '文物修复纸', '特种定制'];

  const filtered = activeType === '全部'
    ? orders
    : orders.filter(o => o.type === activeType);

  const typeMap: Record<string, { badge: string; badgeClass: string }> = {
    '书画用纸': { badge: '书画定制', badgeClass: styles.typeArt },
    '文物修复纸': { badge: '文物修复', badgeClass: styles.typeCultural },
    '特种定制': { badge: '特种定制', badgeClass: styles.typeSpecial }
  };

  const statusMap: Record<string, { text: string; className: string }> = {
    '待确认': { text: '待确认', className: styles.statusPending },
    '生产中': { text: '生产中', className: styles.statusProducing },
    '已完成': { text: '已完成', className: styles.statusDone },
    '已发货': { text: '已发货', className: styles.statusShipped },
    '已取消': { text: '已取消', className: styles.statusCancel }
  };

  const totalAmount = orders.reduce((s, o) => s + o.totalPrice, 0);

  const handleView = (o: CustomOrder) => {
    console.log('[CustomOrderPage] 查看:', o.orderNo);
    const unitPrice = o.quantity > 0 ? (o.totalPrice / o.quantity).toFixed(2) : '0.00';
    const content = [
      `订单号：${o.orderNo}`,
      `类型：${o.type}`,
      `产品：${o.paperName}`,
      `客户：${o.customerName}`,
      `电话：${o.phone}`,
      `规格：${o.spec}`,
      `数量：${o.quantity.toLocaleString()}张`,
      `单价：¥${unitPrice}`,
      `订金：¥${o.deposit.toLocaleString()}`,
      `合计：¥${o.totalPrice.toLocaleString()}`,
      `━━━━━━━━━━━━━━━━`,
      `定制要求：${o.requirements}`,
      `━━━━━━━━━━━━━━━━`,
      `下单：${o.orderDate}`,
      o.deliverDate ? `交期：${o.deliverDate}` : '',
      `状态：${o.status}`,
      o.remark ? `备注：${o.remark}` : ''
    ].filter(Boolean).join('\n');

    Taro.showModal({
      title: o.paperName,
      content,
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>定制订单</Text>
        <Text className={styles.pageDesc}>书画用纸·文物修复·批量定制</Text>
      </View>

      <View className={styles.summaryBar}>
        <View className={styles.summaryItem}>
          <Text className={styles.summaryNum}>{orders.length}</Text>
          <Text className={styles.summaryLabel}>订单总数</Text>
        </View>
        <View className={styles.summaryItem}>
          <Text className={classnames(styles.summaryNum, styles.summaryAmount)}>
            ¥{totalAmount.toLocaleString()}
          </Text>
          <Text className={styles.summaryLabel}>订单总额</Text>
        </View>
        <View className={styles.summaryItem}>
          <Text className={styles.summaryNum}>
            {orders.filter(o => o.status === '生产中').length}
          </Text>
          <Text className={styles.summaryLabel}>生产中</Text>
        </View>
      </View>

      <View className={styles.filterBar}>
        {types.map((t) => (
          <View
            key={t}
            className={classnames(styles.filterItem, activeType === t && styles.filterActive)}
            onClick={() => setActiveType(t)}
          >
            <Text>{t}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((o) => {
          const type = typeMap[o.type] || typeMap['特种定制'];
          const status = statusMap[o.status] || statusMap['待确认'];
          return (
            <View key={o.id} className={styles.orderCard} onClick={() => handleView(o)}>
              <View className={styles.cardHeader}>
                <View>
                  <Text className={styles.orderNo}>{o.orderNo}</Text>
                  <View className={classnames(styles.orderType, type.badgeClass)}>
                    <Text>{type.badge}</Text>
                  </View>
                </View>
                <View className={classnames(styles.statusBadge, status.className)}>
                  <Text>{status.text}</Text>
                </View>
              </View>

              <Text className={styles.productName}>{o.paperName}</Text>

              <View className={styles.requirementBox}>
                <Text className={styles.reqLabel}>定制要求</Text>
                <Text className={styles.reqContent}>{o.requirements}</Text>
              </View>

              <View className={styles.infoGrid}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>规格尺寸</Text>
                  <Text className={styles.infoValue}>{o.spec}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>订购数量</Text>
                  <Text className={styles.infoValue}>{o.quantity.toLocaleString()}张</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>订金</Text>
                  <Text className={styles.infoValue}>¥{o.deposit.toLocaleString()}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>期望交期</Text>
                  <Text className={styles.infoValue}>{o.deliverDate || '待确认'}</Text>
                </View>
              </View>

              <View className={styles.customerRow}>
                <View className={styles.customerInfo}>
                  <Text className={styles.customerName}>{o.customerName}</Text>
                  <Text className={styles.customerContact}>{o.phone}</Text>
                </View>
                <View className={styles.priceBox}>
                  <Text className={styles.priceLabel}>合计金额</Text>
                  <Text className={styles.priceValue}>¥{o.totalPrice.toLocaleString()}</Text>
                </View>
              </View>
            </View>
          );
        })
      ) : (
        <EmptyState icon="订" title="暂无订单" desc="该类型下暂无定制订单" />
      )}
    </View>
  );
};

export default CustomOrderPage;
