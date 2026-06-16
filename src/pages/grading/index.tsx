import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';
import { GradingRecord } from '@/types';

const GradingPage: React.FC = () => {
  const { gradingRecords } = usePaperMillStore();
  const [activeGrade, setActiveGrade] = useState<string>('全部');

  const grades = ['全部', 'S级·珍品', 'A级·上品', 'B级·良品', 'C级·合格品'];

  const gradeFilterMap: Record<string, string> = {
    '全部': '全部',
    'S级·珍品': 'S',
    'A级·上品': 'A',
    'B级·良品': 'B',
    'C级·合格品': 'C'
  };

  const filtered = activeGrade === '全部'
    ? gradingRecords
    : gradingRecords.filter(g => g.grade === gradeFilterMap[activeGrade]);

  const gradeBadgeMap: Record<string, string> = {
    'S': styles.gradeS,
    'A': styles.gradeA,
    'B': styles.gradeB,
    'C': styles.gradeC
  };

  const stats = [
    { num: gradingRecords.filter(g => g.grade === 'S').length, cls: styles.statS, label: 'S级' },
    { num: gradingRecords.filter(g => g.grade === 'A').length, cls: styles.statA, label: 'A级' },
    { num: gradingRecords.filter(g => g.grade === 'B').length, cls: styles.statB, label: 'B级' },
    { num: gradingRecords.filter(g => g.grade === 'C').length, cls: styles.statC, label: 'C级' }
  ];

  const handleView = (g: GradingRecord) => {
    console.log('[GradingPage] 查看:', g.batchNo);
    Taro.showModal({
      title: `${g.productName} · ${g.grade}级`,
      content: `批次：${g.batchNo}\n抄纸批次：${g.paperMakingBatchNo}\n等级：${g.grade}级（${g.gradeName}）\n帘纹：${g.curtainPattern}\n数量：${g.quantity.toLocaleString()}张\n克重：${g.grammage}g/m²\nPH值：${g.phValue}\n拉力测试：${g.tensileStrength}\n白度：${g.brightness}%\n质检员：${g.checker}\n日期：${g.gradeDate}\n${g.remark ? '备注：' + g.remark : ''}`,
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>成纸分级</Text>
        <Text className={styles.pageDesc}>帘纹品鉴·品质分级·质检溯源</Text>
      </View>

      <View className={styles.statGrid}>
        {stats.map((s, i) => (
          <View key={i} className={styles.statItem}>
            <Text className={classnames(styles.statNum, s.cls)}>{s.num}</Text>
            <Text className={styles.statLabel}>{s.label}批次</Text>
          </View>
        ))}
      </View>

      <View className={styles.filterBar}>
        {grades.map((g) => (
          <View
            key={g}
            className={classnames(styles.filterItem, activeGrade === g && styles.filterActive)}
            onClick={() => setActiveGrade(g)}
          >
            <Text>{g}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((g) => {
          const badgeClass = gradeBadgeMap[g.grade] || gradeBadgeMap['C'];
          return (
            <View key={g.id} className={styles.gradeCard} onClick={() => handleView(g)}>
              <View className={styles.cardHeader}>
                <Text className={styles.productName}>{g.productName}</Text>
                <View className={classnames(styles.gradeBadge, badgeClass)}>
                  <Text>{g.grade}</Text>
                </View>
              </View>

              <View className={styles.batchRef}>
                <Text>批次：{g.batchNo}</Text>
              </View>

              <View className={styles.curtainPattern}>
                <Text>帘纹评级：{g.curtainPattern}</Text>
              </View>

              <View className={styles.specRow}>
                <Text>规格：{g.spec} · {g.quantity.toLocaleString()}张 · 克重{g.grammage}g/m²</Text>
              </View>

              <View className={styles.infoGrid}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>PH值</Text>
                  <Text className={styles.infoValue}>{g.phValue}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>白度</Text>
                  <Text className={styles.infoValue}>{g.brightness}%</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>拉力测试</Text>
                  <Text className={styles.infoValue}>{g.tensileStrength}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>入库批次</Text>
                  <Text className={styles.infoValue}>{g.paperMakingBatchNo}</Text>
                </View>
              </View>

              <View className={styles.checkerRow}>
                <Text className={styles.checkerInfo}>
                  质检：<Text className={styles.checkerName}>{g.checker}</Text>
                </Text>
                <Text className={styles.gradeDate}>{g.gradeDate}</Text>
              </View>
            </View>
          );
        })
      ) : (
        <EmptyState icon="鉴" title="暂无记录" desc="该等级下暂无分级记录" />
      )}
    </View>
  );
};

export default GradingPage;
