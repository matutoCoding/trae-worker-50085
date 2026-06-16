import React, { useState } from 'react';
import { View, Text, Button } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';
import { Material } from '@/types';

const MaterialPage: React.FC = () => {
  const { materials, statistics } = usePaperMillStore();
  const [activeType, setActiveType] = useState<string>('全部');

  const types = ['全部', '竹麻', '青檀皮', '楮皮', '桑皮', '其他'];

  const filteredMaterials = activeType === '全部'
    ? materials
    : materials.filter(m => m.type === activeType);

  const qualityMap: Record<string, { text: string; className: string }> = {
    '优': { text: '优质', className: styles.qualityEx },
    '良': { text: '良好', className: styles.qualityGood },
    '中': { text: '一般', className: styles.qualityMid }
  };

  const handleAdd = () => {
    console.log('[MaterialPage] 新增原料登记');
    Taro.showActionSheet({
      itemList: ['竹麻原料', '青檀皮', '楮皮', '桑皮', '其他原料'],
      success: (res) => {
        const types = ['竹麻', '青檀皮', '楮皮', '桑皮', '其他'];
        Taro.showToast({
          title: `新增${types[res.tapIndex]}登记`,
          icon: 'none'
        });
      }
    });
  };

  const handleView = (material: Material) => {
    console.log('[MaterialPage] 查看原料:', material.id);
    Taro.showModal({
      title: material.name,
      content: `编号：${material.id}\n产地：${material.origin}\n收割：${material.harvestDate}\n入库：${material.createdAt}\n存放：${material.storage}\n${material.remark ? '备注：' + material.remark : ''}`,
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <View className={styles.headerText}>
          <Text className={styles.pageTitle}>原料管理</Text>
          <Text className={styles.pageDesc}>竹麻·皮料·库存管理</Text>
        </View>
        <Button className={styles.addBtn} onClick={handleAdd}>+</Button>
      </View>

      <View className={styles.summaryRow}>
        <View className={styles.summaryCard}>
          <Text className={styles.summaryNum}>{materials.length}</Text>
          <Text className={styles.summaryLabel}>原料批次</Text>
        </View>
        <View className={styles.summaryCard}>
          <Text className={classnames(styles.summaryNum, styles.summaryNumWarn)}>
            {(statistics.materialStock / 1000).toFixed(1)}t
          </Text>
          <Text className={styles.summaryLabel}>总库存量</Text>
        </View>
        <View className={styles.summaryCard}>
          <Text className={styles.summaryNum}>
            {materials.filter(m => m.quality === '优').length}
          </Text>
          <Text className={styles.summaryLabel}>优质批次</Text>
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

      {filteredMaterials.length > 0 ? (
        filteredMaterials.map((m) => {
          const q = qualityMap[m.quality] || qualityMap['中'];
          return (
            <View key={m.id} className={styles.materialCard} onClick={() => handleView(m)}>
              <View className={styles.cardHeader}>
                <View>
                  <Text className={styles.idTag}>{m.id}</Text>
                  <Text className={styles.materialName}>{m.name}</Text>
                </View>
                <View className={styles.typeTag}>
                  <Text>{m.type}</Text>
                </View>
              </View>

              <View className={styles.qualityTags}>
                <View className={classnames(styles.qualityTag, q.className)}>
                  <Text>品质：{q.text}</Text>
                </View>
                <View className={styles.quantityHighlight}>
                  <Text>{m.quantity.toLocaleString()} {m.unit}</Text>
                </View>
              </View>

              <View className={styles.infoRow}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>原料产地</Text>
                  <Text className={styles.infoValue}>{m.origin}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>收割日期</Text>
                  <Text className={styles.infoValue}>{m.harvestDate}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>存放位置</Text>
                  <Text className={styles.infoValue}>{m.storage}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>登记日期</Text>
                  <Text className={styles.infoValue}>{m.createdAt}</Text>
                </View>
              </View>

              {m.remark && (
                <Text className={styles.remark}>备注：{m.remark}</Text>
              )}
            </View>
          );
        })
      ) : (
        <EmptyState icon="竹" title="暂无原料" desc="该分类下暂无原料数据" />
      )}
    </View>
  );
};

export default MaterialPage;
