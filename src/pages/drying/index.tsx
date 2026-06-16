import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';
import { DryingRecord } from '@/types';

const DryingPage: React.FC = () => {
  const { dryingRecords } = usePaperMillStore();
  const [activeMethod, setActiveMethod] = useState<string>('全部');

  const methods = ['全部', '压榨脱水', '自然晾晒', '火墙烘焙'];

  const filtered = activeMethod === '全部'
    ? dryingRecords
    : dryingRecords.filter(d => d.method === activeMethod);

  const methodMap: Record<string, { text: string; badgeClass: string; fillClass: string }> = {
    '自然晾晒': { text: '自然晾晒', badgeClass: styles.methodSun, fillClass: styles.fillSun },
    '火墙烘焙': { text: '火墙烘焙', badgeClass: styles.methodFire, fillClass: styles.fillFire },
    '压榨脱水': { text: '压榨脱水', badgeClass: styles.methodPress, fillClass: styles.fillPress }
  };

  const handleView = (record: DryingRecord) => {
    console.log('[DryingPage] 查看:', record.batchNo);
    const contentParts = [
      `批次：${record.batchNo}`,
      `抄纸批次：${record.paperMakingBatchNo}`,
      `方式：${record.method}`,
      `数量：${record.paperCount}张`
    ];
    if (record.temperature) contentParts.push(`温度：${record.temperature}°C`);
    if (record.humidity) contentParts.push(`湿度：${record.humidity}%`);
    contentParts.push(`操作人：${record.operator}`);
    contentParts.push(`开始：${record.startDate}`);
    if (record.endDate) contentParts.push(`完成：${record.endDate}`);
    if (record.duration) contentParts.push(`耗时：${record.duration}小时`);
    contentParts.push(`进度：${record.progress}%`);
    if (record.remark) contentParts.push(`备注：${record.remark}`);

    Taro.showModal({
      title: record.method,
      content: contentParts.join('\n'),
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>晾晒压榨</Text>
        <Text className={styles.pageDesc}>压榨·自然晾晒·火墙烘焙</Text>
      </View>

      <View className={styles.statCards}>
        <View className={styles.statCard}>
          <Text className={classnames(styles.statNum, styles.statSun)}>
            {dryingRecords.filter(d => d.method === '自然晾晒').length}
          </Text>
          <Text className={styles.statLabel}>自然晾晒批次</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={classnames(styles.statNum, styles.statFire)}>
            {dryingRecords.filter(d => d.method === '火墙烘焙').length}
          </Text>
          <Text className={styles.statLabel}>火墙烘焙批次</Text>
        </View>
      </View>

      <View className={styles.filterBar}>
        {methods.map((m) => (
          <View
            key={m}
            className={classnames(styles.filterItem, activeMethod === m && styles.filterActive)}
            onClick={() => setActiveMethod(m)}
          >
            <Text>{m}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((r) => {
          const method = methodMap[r.method] || methodMap['自然晾晒'];
          return (
            <View key={r.id} className={styles.recordCard} onClick={() => handleView(r)}>
              <View className={styles.cardHeader}>
                <Text className={styles.batchNo}>{r.batchNo}</Text>
                <View className={classnames(styles.methodBadge, method.badgeClass)}>
                  <Text>{method.text}</Text>
                </View>
              </View>

              <View className={styles.paperRef}>
                <Text>抄纸批次：{r.paperMakingBatchNo} · 共 {r.paperCount.toLocaleString()} 张</Text>
              </View>

              <View className={styles.progressSection}>
                <View className={styles.progressHeader}>
                  <Text className={styles.progressLabel}>干燥进度</Text>
                  <Text className={styles.progressText}>{r.progress}%</Text>
                </View>
                <View className={styles.progressBar}>
                  <View
                    className={classnames(styles.progressFill, method.fillClass)}
                    style={{ width: `${r.progress}%` }}
                  />
                </View>
              </View>

              <View className={styles.infoGrid}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>操作人</Text>
                  <Text className={styles.infoValue}>{r.operator}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>开始时间</Text>
                  <Text className={styles.infoValue}>{r.startDate}</Text>
                </View>
                {r.temperature && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>环境温度</Text>
                    <Text className={styles.infoValue}>{r.temperature}°C</Text>
                  </View>
                )}
                {r.humidity && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>环境湿度</Text>
                    <Text className={styles.infoValue}>{r.humidity}%</Text>
                  </View>
                )}
                {r.duration && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>预计耗时</Text>
                    <Text className={styles.infoValue}>{r.duration}小时</Text>
                  </View>
                )}
                {r.endDate && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>完成时间</Text>
                    <Text className={styles.infoValue}>{r.endDate}</Text>
                  </View>
                )}
              </View>

              {r.remark && (
                <Text className={styles.remark}>备注：{r.remark}</Text>
              )}
            </View>
          );
        })
      ) : (
        <EmptyState icon="晒" title="暂无记录" desc="该方式下暂无干燥记录" />
      )}
    </View>
  );
};

export default DryingPage;
