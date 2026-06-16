import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';
import { PaperMakingRecord } from '@/types';

const PaperMakingPage: React.FC = () => {
  const { paperMakingRecords } = usePaperMillStore();
  const [activeStatus, setActiveStatus] = useState<string>('全部');

  const statusList = ['全部', '待抄纸', '抄纸中', '已完成'];

  const filtered = activeStatus === '全部'
    ? paperMakingRecords
    : paperMakingRecords.filter(p => p.status === activeStatus);

  const statusMap: Record<string, { text: string; className: string }> = {
    '待抄纸': { text: '待抄纸', className: styles.statusPending },
    '抄纸中': { text: '抄纸中', className: styles.statusDoing },
    '已完成': { text: '已完成', className: styles.statusDone }
  };

  const totalProduced = paperMakingRecords
    .filter(p => p.status === '已完成')
    .reduce((s, p) => s + p.actualCount, 0);
  const totalTarget = paperMakingRecords.reduce((s, p) => s + p.targetCount, 0);

  const handleView = (record: PaperMakingRecord) => {
    console.log('[PaperMakingPage] 查看:', record.batchNo);
    const rate = record.targetCount > 0 ? ((record.actualCount / record.targetCount) * 100).toFixed(1) : '0';
    Taro.showModal({
      title: record.paperType,
      content: `批次：${record.batchNo}\n浆料：${record.pulpingBatchNo}\n帘床规格：${record.curtainSpec}\n目标：${record.targetCount.toLocaleString()}张\n实际：${record.actualCount.toLocaleString()}张\n成品率：${rate}%\n抄纸师：${record.operator}\n开始：${record.startDate}\n${record.endDate ? '完成：' + record.endDate : ''}\n${record.remark ? '备注：' + record.remark : ''}`,
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>抄纸生产</Text>
        <Text className={styles.pageDesc}>帘床抄纸·生产批次·产量统计</Text>
      </View>

      <View className={styles.statGrid}>
        <View className={styles.statCard}>
          <Text className={styles.statNum}>{paperMakingRecords.length}</Text>
          <Text className={styles.statLabel}>生产批次</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statNum}>{totalProduced.toLocaleString()}</Text>
          <Text className={styles.statLabel}>总产量(张)</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statNum}>
            {paperMakingRecords.filter(p => p.status === '抄纸中').length}
          </Text>
          <Text className={styles.statLabel}>抄纸中</Text>
        </View>
      </View>

      <View className={styles.filterBar}>
        {statusList.map((s) => (
          <View
            key={s}
            className={classnames(styles.filterItem, activeStatus === s && styles.filterActive)}
            onClick={() => setActiveStatus(s)}
          >
            <Text>{s}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((r) => {
          const status = statusMap[r.status] || statusMap['待抄纸'];
          const progress = r.targetCount > 0 ? Math.min(100, (r.actualCount / r.targetCount) * 100) : 0;
          const rate = r.targetCount > 0 ? ((r.actualCount / r.targetCount) * 100).toFixed(1) : '0';
          return (
            <View key={r.id} className={styles.recordCard} onClick={() => handleView(r)}>
              <View className={styles.cardHeader}>
                <Text className={styles.batchNo}>{r.batchNo}</Text>
                <View className={classnames(styles.statusTag, status.className)}>
                  <Text>{status.text}</Text>
                </View>
              </View>

              <Text className={styles.paperType}>{r.paperType}</Text>
              <View className={styles.pulpRef}>
                <Text>浆料批次：{r.pulpingBatchNo}</Text>
              </View>

              <View className={styles.curtainSpec}>
                <Text>帘床规格：{r.curtainSpec}</Text>
              </View>

              <View className={styles.progressSection}>
                <View className={styles.progressHeader}>
                  <Text className={styles.progressLabel}>生产进度</Text>
                  <Text className={styles.progressText}>
                    {r.actualCount.toLocaleString()} / {r.targetCount.toLocaleString()} ({rate}%)
                  </Text>
                </View>
                <View className={styles.progressBar}>
                  <View className={styles.progressFill} style={{ width: `${progress}%` }} />
                </View>
              </View>

              <View className={styles.infoGrid}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>抄纸师</Text>
                  <Text className={styles.infoValue}>{r.operator}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>开始时间</Text>
                  <Text className={styles.infoValue}>{r.startDate}</Text>
                </View>
                {r.endDate && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>完成时间</Text>
                    <Text className={styles.infoValue}>{r.endDate}</Text>
                  </View>
                )}
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>成品率</Text>
                  <Text className={styles.infoValue}>{rate}%</Text>
                </View>
              </View>

              {r.remark && (
                <Text className={styles.remark}>备注：{r.remark}</Text>
              )}
            </View>
          );
        })
      ) : (
        <EmptyState icon="帘" title="暂无记录" desc="该状态下暂无抄纸记录" />
      )}
    </View>
  );
};

export default PaperMakingPage;
