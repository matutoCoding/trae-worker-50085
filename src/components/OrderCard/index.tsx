import React from 'react';
import { View, Text, Button } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';
import { CustomOrder } from '@/types';

interface OrderCardProps {
  order: CustomOrder;
  onAction?: (order: CustomOrder) => void;
  actionText?: string;
}

const statusMap: Record<string, { text: string; className: string }> = {
  '待确认': { text: '待确认', className: styles.statusPending },
  '生产中': { text: '生产中', className: styles.statusProducing },
  '已完成': { text: '已完成', className: styles.statusDone },
  '已发货': { text: '已发货', className: styles.statusShipped },
  '已取消': { text: '已取消', className: styles.statusCancel }
};

const OrderCard: React.FC<OrderCardProps> = ({ order, onAction, actionText = '查看详情' }) => {
  const status = statusMap[order.status] || statusMap['待确认'];

  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <Text className={styles.orderNo}>{order.orderNo}</Text>
        <Text className={classnames(styles.statusTag, status.className)}>
          {status.text}
        </Text>
      </View>

      <View className={styles.body}>
        <View className={styles.customerRow}>
          <Text className={styles.customerName}>{order.customerName}</Text>
          <Text className={styles.typeTag}>{order.type}</Text>
        </View>

        <View className={styles.paperInfo}>
          <Text className={styles.paperName}>{order.paperName}</Text>
          <Text className={styles.paperSpec}>{order.spec}</Text>
        </View>

        <View className={styles.quantityRow}>
          <Text className={styles.quantity}>数量：{order.quantity.toLocaleString()} 张</Text>
          <Text className={styles.totalPrice}>¥{order.totalPrice.toLocaleString()}</Text>
        </View>

        {order.remark && (
          <Text className={styles.remark}>{order.remark}</Text>
        )}
      </View>

      <View className={styles.footer}>
        <View>
          <Text className={styles.dateRow}>下单：{order.orderDate}</Text>
          {order.deliverDate && (
            <Text className={styles.deliverDate}>交期：{order.deliverDate}</Text>
          )}
        </View>
        {onAction && (
          <Button className={styles.actionBtn} onClick={() => onAction(order)}>
            {actionText}
          </Button>
        )}
      </View>
    </View>
  );
};

export default OrderCard;
