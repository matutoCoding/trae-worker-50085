import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';
import { CustomOrder } from '@/types';

const CustomOrderPage: React.FC = () => {
  const { customOrders } = usePaperMillStore();
  const [activeType, setActiveType] = useState<string>('全部');

  const types = ['全部', '书画用纸定制', '文物修复纸定制', '常规定制'];

  const filtered = activeType === '全部'
    ? customOrders
    : customOrders.filter(o => o.orderType === activeType);

  const typeMap: Record<string, { badge: string; badgeClass: string }> = {
    '书画用纸定制': { badge: '书画定制', badgeClass: styles.typeArt },
    '文物修复纸定制': { badge: '文物修复', badgeClass: styles.typeCultural },
    '常规定制': { badge: '常规', badgeClass: styles.typeStandard }
  };

  const statusMap: Record<string, { text: string; className: string }> = {
    '待确认': { text: '待确认', className: styles.statusPending },
    '生产中': { text: '生产中', className: styles.statusProducing },
    '已完成': { text: '已完成', className: styles.statusDone },
    '已发货': { text: '已发货', className: styles.statusShipped }
  };

  const totalAmount = customOrders.reduce((s, o) => s + o.totalPrice, 0);

  const handleView = (o: CustomOrder) => {
    console.log('[CustomOrderPage] 查看:', o.orderNo);
    Taro.showModal({
      title: o.productName,
      content: `订单号：${o.orderNo}\n类型：${o.orderType}\n客户：${o.customerName}\n电话：${o.contact}\n地址：${o.address}\n规格：${o.spec}\n数量：${o.quantity.toLocaleString()}张\n单价：¥${o.unitPrice.toFixed(2)}\n合计：¥${o.totalPrice.toFixed(2)}\n要求：${o.specialRequirements}\n交期：${o.deliveryDate}\n状态：${o.status}\n下单：${o.orderDate}\n${o.remark ? '备注：' + o.remark : ''}`,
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
          <Text className={styles.summaryNum}>{customOrders.length}</Text>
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
            {customOrders.filter(o => o.status === '生产中').length}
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
          const type = typeMap[o.orderType] || typeMap['常规定制'];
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

              <Text className={styles.productName}>{o.productName}</Text>

              <View className={styles.requirementBox}>
                <Text className={styles.reqLabel}>定制要求</Text>
                <Text className={styles.reqContent}>{o.specialRequirements}</Text>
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
                  <Text className={styles.infoLabel}>期望交期</Text>
                  <Text className={styles.infoValue}>{o.deliveryDate}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>下单时间</Text>
                  <Text className={styles.infoValue}>{o.orderDate}</Text>
                </View>
              </View>

              <View className={styles.customerRow}>
                <View className={styles.customerInfo}>
                  <Text className={styles.customerName}>{o.customerName}</Text>
                  <Text className={styles.customerContact}>{o.contact}</Text>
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
