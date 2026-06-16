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
  const [activeFilter, setActiveFilter] = useState<string>('全部');

  const filters = ['全部', '帘纹清晰', '帘纹良好', '帘纹一般'];

  const filterMap: Record<string, string> = {
    '全部': '全部',
    '帘纹清晰': '清晰',
    '帘纹良好': '良好',
    '帘纹一般': '一般'
  };

  const filtered = activeFilter === '全部'
    ? gradingRecords
    : gradingRecords.filter(g => g.curtainPattern === filterMap[activeFilter]);

  const totalSheets = gradingRecords.reduce((s, g) => s + g.totalSheets, 0);
  const totalGradeA = gradingRecords.reduce((s, g) => s + g.gradeA, 0);
  const totalGradeB = gradingRecords.reduce((s, g) => s + g.gradeB, 0);
  const totalGradeC = gradingRecords.reduce((s, g) => s + g.gradeC, 0);

  const handleView = (g: GradingRecord) => {
    console.log('[GradingPage] 查看:', g.batchNo);
    const aRate = g.totalSheets > 0 ? ((g.gradeA / g.totalSheets) * 100).toFixed(1) : '0';
    const content = [
      `批次：${g.batchNo}`,
      `纸种：${g.paperType}`,
      `干燥批次：${g.dryingBatchNo}`,
      `总张数：${g.totalSheets.toLocaleString()}张`,
      `━━━━━━━━━━━━━━━━`,
      `A级品：${g.gradeA.toLocaleString()}张 (${aRate}%)`,
      `B级品：${g.gradeB.toLocaleString()}张`,
      `C级品：${g.gradeC.toLocaleString()}张`,
      `废品：${g.defective}张`,
      `━━━━━━━━━━━━━━━━`,
      `帘纹评级：${g.curtainPattern}`,
      `厚度均匀度：${g.thicknessUniformity}`,
      `质检员：${g.inspector}`,
      `质检日期：${g.inspectDate}`,
      g.remark ? `备注：${g.remark}` : ''
    ].filter(Boolean).join('\n');

    Taro.showModal({
      title: `${g.paperType} · 分级报告`,
      content,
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
        <View className={styles.statItem}>
          <Text className={classnames(styles.statNum, styles.statS)}>
            {totalGradeA.toLocaleString()}
          </Text>
          <Text className={styles.statLabel}>A级品</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={classnames(styles.statNum, styles.statA)}>
            {totalGradeB.toLocaleString()}
          </Text>
          <Text className={styles.statLabel}>B级品</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={classnames(styles.statNum, styles.statB)}>
            {totalGradeC.toLocaleString()}
          </Text>
          <Text className={styles.statLabel}>C级品</Text>
        </View>
        <View className={styles.statItem}>
          <Text className={classnames(styles.statNum, styles.statC)}>
            {totalSheets.toLocaleString()}
          </Text>
          <Text className={styles.statLabel}>总计</Text>
        </View>
      </View>

      <View className={styles.filterBar}>
        {filters.map((f) => (
          <View
            key={f}
            className={classnames(styles.filterItem, activeFilter === f && styles.filterActive)}
            onClick={() => setActiveFilter(f)}
          >
            <Text>{f}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((g) => {
          const aRate = g.totalSheets > 0 ? ((g.gradeA / g.totalSheets) * 100).toFixed(1) : '0';
          return (
            <View key={g.id} className={styles.gradeCard} onClick={() => handleView(g)}>
              <View className={styles.cardHeader}>
                <View>
                  <Text className={styles.paperType}>{g.paperType}</Text>
                  <Text className={styles.batchRef}>批次：{g.batchNo}</Text>
                </View>
                <View className={classnames(styles.patternBadge, styles[`pattern${g.curtainPattern}`])}>
                  <Text>帘纹{g.curtainPattern}</Text>
                </View>
              </View>

              <View className={styles.dryingRef}>
                <Text>来源干燥批次：{g.dryingBatchNo}</Text>
              </View>

              <View className={styles.gradeBreakdown}>
                <View className={styles.gradeItem}>
                  <View className={classnames(styles.gradeCircle, styles.gradeCircleA)}>
                    <Text>A</Text>
                  </View>
                  <Text className={styles.gradeCount}>{g.gradeA.toLocaleString()}</Text>
                  <Text className={styles.gradeLabel}>张</Text>
                </View>
                <View className={styles.gradeDivider}>
                  <Text className={styles.totalNum}>{g.totalSheets.toLocaleString()}</Text>
                  <Text className={styles.totalLabel}>总张</Text>
                </View>
                <View className={styles.gradeItem}>
                  <View className={classnames(styles.gradeCircle, styles.gradeCircleB)}>
                    <Text>B</Text>
                  </View>
                  <Text className={styles.gradeCount}>{g.gradeB.toLocaleString()}</Text>
                  <Text className={styles.gradeLabel}>张</Text>
                </View>
                <View className={styles.gradeItem}>
                  <View className={classnames(styles.gradeCircle, styles.gradeCircleC)}>
                    <Text>C</Text>
                  </View>
                  <Text className={styles.gradeCount}>{g.gradeC.toLocaleString()}</Text>
                  <Text className={styles.gradeLabel}>张</Text>
                </View>
              </View>

              <View className={styles.progressRow}>
                <Text className={styles.progressLabel}>A级品率</Text>
                <View className={styles.progressBar}>
                  <View className={styles.progressFill} style={{ width: `${aRate}%` }} />
                </View>
                <Text className={styles.progressText}>{aRate}%</Text>
              </View>

              <View className={styles.footerRow}>
                <View className={styles.inspectorBox}>
                  <Text className={styles.inspectorLabel}>质检</Text>
                  <Text className={styles.inspectorName}>{g.inspector}</Text>
                </View>
                <Text className={styles.inspectDate}>{g.inspectDate}</Text>
              </View>
            </View>
          );
        })
      ) : (
        <EmptyState icon="鉴" title="暂无记录" desc="该筛选下暂无分级记录" />
      )}
    </View>
  );
};

export default GradingPage;
