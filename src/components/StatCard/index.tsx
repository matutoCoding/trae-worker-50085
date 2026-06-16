import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface StatCardProps {
  label: string;
  value: number | string;
  unit?: string;
  icon: string;
  iconType?: 'primary' | 'vermilion' | 'warning' | 'info';
  trend?: string;
  trendUp?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  unit,
  icon,
  iconType = 'primary',
  trend,
  trendUp
}) => {
  return (
    <View className={styles.card}>
      <View className={styles.header}>
        <Text className={styles.label}>{label}</Text>
        <View
          className={classnames(
            styles.iconBox,
            iconType === 'primary' && styles.iconPrimary,
            iconType === 'vermilion' && styles.iconVermilion,
            iconType === 'warning' && styles.iconWarning,
            iconType === 'info' && styles.iconInfo
          )}
        >
          <Text>{icon}</Text>
        </View>
      </View>
      <View>
        <Text className={styles.value}>{value}</Text>
        {unit && <Text className={styles.unit}>{unit}</Text>}
      </View>
      {trend && (
        <View className={styles.trend}>
          <Text className={classnames(
            styles.trendText,
            trendUp ? styles.trendUp : trendUp === false ? styles.trendDown : ''
          )}>
            {trend}
          </Text>
        </View>
      )}
    </View>
  );
};

export default StatCard;
