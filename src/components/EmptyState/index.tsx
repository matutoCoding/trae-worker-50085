import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';

interface EmptyStateProps {
  icon?: string;
  title?: string;
  desc?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '空',
  title = '暂无数据',
  desc = '数据正在准备中...'
}) => {
  return (
    <View className={styles.container}>
      <View className={styles.icon}>
        <Text>{icon}</Text>
      </View>
      <Text className={styles.title}>{title}</Text>
      <Text className={styles.desc}>{desc}</Text>
    </View>
  );
};

export default EmptyState;
