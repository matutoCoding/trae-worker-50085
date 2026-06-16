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
  const [activeProcess, setActiveProcess] = useState<string>('全部');

  const processes = ['全部', '压榨', '自然晾晒', '火墙烘焙'];

  const filtered = activeProcess === '全部'
    ? dryingRecords
    : dryingRecords.filter(d => d.process === activeProcess);

  const processMap: Record<string, { text: string; badgeClass: string; fillClass: string }> = {
    '自然晾晒': { text: '自然晾晒', badgeClass: styles.methodSun, fillClass: styles.fillSun },
    '火墙烘焙': { text: '火墙烘焙', badgeClass: styles.methodFire, fillClass: styles.fillFire },
    '压榨': { text: '压榨脱水', badgeClass: styles.methodPress, fillClass: styles.fillPress }
  };

  const calcProgress = (record: DryingRecord): number => {
    if (record.status === '已完成') return 100;
    if (record.endTime) return 100;
    return 65;
  };

  const calcDuration = (record: DryingRecord): string => {
    if (record.endTime) {
      const start = new Date(record.startTime).getTime();
      const end = new Date(record.endTime).getTime();
      const hours = ((end - start) / (1000 * 60 * 60)).toFixed(1);
      return `${hours}小时`;
    }
    return '进行中';
  };

  const handleView = (record: DryingRecord) => {
    console.log('[DryingPage] 查看:', record.batchNo);
    const contentParts: string[] = [
      `批次：${record.batchNo}`,
      `抄纸批次：${record.paperMakingBatchNo}`,
      `方式：${record.process}`,
      `数量：${record.sheets.toLocaleString()}张`,
      `状态：${record.status}`,
      `操作人：${record.operator}`,
      `开始时间：${record.startTime}`
    ];
    if (record.endTime) {
      contentParts.push(`结束时间：${record.endTime}`);
      contentParts.push(`耗时：${calcDuration(record)}`);
    }
    if (record.temperature !== undefined) {
      contentParts.push(`温度：${record.temperature}°C`);
    }
    if (record.humidity !== undefined) {
      contentParts.push(`湿度：${record.humidity}%`);
    }
    if (record.remark) {
      contentParts.push(`备注：${record.remark}`);
    }

    Taro.showModal({
      title: record.process,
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
            {dryingRecords.filter(d => d.process === '自然晾晒').length}
          </Text>
          <Text className={styles.statLabel}>自然晾晒批次</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={classnames(styles.statNum, styles.statFire)}>
            {dryingRecords.filter(d => d.process === '火墙烘焙').length}
          </Text>
          <Text className={styles.statLabel}>火墙烘焙批次</Text>
        </View>
      </View>

      <View className={styles.filterBar}>
        {processes.map((m) => (
          <View
            key={m}
            className={classnames(styles.filterItem, activeProcess === m && styles.filterActive)}
            onClick={() => setActiveProcess(m)}
          >
            <Text>{m}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((r) => {
          const method = processMap[r.process] || processMap['自然晾晒'];
          const progress = calcProgress(r);
          return (
            <View key={r.id} className={styles.recordCard} onClick={() => handleView(r)}>
              <View className={styles.cardHeader}>
                <Text className={styles.batchNo}>{r.batchNo}</Text>
                <View className={classnames(styles.methodBadge, method.badgeClass)}>
                  <Text>{method.text}</Text>
                </View>
              </View>

              <View className={styles.paperRef}>
                <Text>抄纸批次：{r.paperMakingBatchNo} · 共 {r.sheets.toLocaleString()} 张</Text>
              </View>

              <View className={styles.progressSection}>
                <View className={styles.progressHeader}>
                  <Text className={styles.progressLabel}>干燥进度</Text>
                  <Text className={styles.progressText}>{progress}%</Text>
                </View>
                <View className={styles.progressBar}>
                  <View
                    className={classnames(styles.progressFill, method.fillClass)}
                    style={{ width: `${progress}%` }}
                  />
                </View>
              </View>

              <View className={styles.infoGrid}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>操作人</Text>
                  <Text className={styles.infoValue}>{r.operator}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>状态</Text>
                  <Text className={styles.infoValue}>{r.status}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>开始时间</Text>
                  <Text className={styles.infoValue}>{r.startTime}</Text>
                </View>
                {r.endTime && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>结束时间</Text>
                    <Text className={styles.infoValue}>{r.endTime}</Text>
                  </View>
                )}
                {r.temperature !== undefined && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>环境温度</Text>
                    <Text className={styles.infoValue}>{r.temperature}°C</Text>
                  </View>
                )}
                {r.humidity !== undefined && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>环境湿度</Text>
                    <Text className={styles.infoValue}>{r.humidity}%</Text>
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
