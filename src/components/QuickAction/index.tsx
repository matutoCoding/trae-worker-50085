import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';

interface ActionItem {
  label: string;
  icon: string;
  iconClass: string;
  path?: string;
  onClick?: () => void;
}

interface QuickActionProps {
  items?: ActionItem[];
}

const defaultItems: ActionItem[] = [
  { label: '原料登记', icon: '竹', iconClass: styles.iconBamboo, path: '/pages/material/index' },
  { label: '制浆记录', icon: '浆', iconClass: styles.iconSteam, path: '/pages/pulping/index' },
  { label: '抄纸生产', icon: '帘', iconClass: styles.iconCurtain, path: '/pages/paperMaking/index' },
  { label: '晾晒烘焙', icon: '晒', iconClass: styles.iconSun, path: '/pages/drying/index' },
  { label: '成纸分级', icon: '鉴', iconClass: styles.iconSeal, path: '/pages/grading/index' },
  { label: '定制订单', icon: '订', iconClass: styles.iconOrder, path: '/pages/customOrder/index' },
  { label: '销售台账', icon: '销', iconClass: styles.iconMoney, path: '/pages/sales/index' },
  { label: '工艺展示', icon: '艺', iconClass: styles.iconArt, path: '/pages/production/index' }
];

const QuickAction: React.FC<QuickActionProps> = ({ items = defaultItems }) => {
  const handleClick = (item: ActionItem) => {
    if (item.onClick) {
      item.onClick();
      return;
    }
    if (item.path) {
      console.log('[QuickAction] 跳转页面:', item.path, item.label);
      Taro.navigateTo({
        url: item.path,
        fail: (err) => {
          console.error('[QuickAction] 跳转失败:', err);
          Taro.showToast({ title: '页面跳转失败', icon: 'none' });
        }
      });
    }
  };

  return (
    <View className={styles.grid}>
      {items.map((item, index) => (
        <View
          key={index}
          className={styles.item}
          onClick={() => handleClick(item)}
        >
          <View className={classnames(styles.iconWrap, item.iconClass)}>
            <Text>{item.icon}</Text>
          </View>
          <Text className={styles.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
};

export default QuickAction;
