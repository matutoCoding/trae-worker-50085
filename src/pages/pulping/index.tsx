import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';
import { PulpingRecord } from '@/types';

const PulpingPage: React.FC = () => {
  const { pulpingRecords } = usePaperMillStore();
  const [activeStage, setActiveStage] = useState<string>('全部');

  const stages = ['全部', '沤料', '蒸煮', '洗涤', '打浆'];

  const filtered = activeStage === '全部'
    ? pulpingRecords
    : pulpingRecords.filter(p => p.stage === activeStage);

  const statusMap: Record<string, { text: string; className: string }> = {
    '进行中': { text: '进行中', className: styles.statusDoing },
    '已完成': { text: '已完成', className: styles.statusDone },
    '异常': { text: '异常', className: styles.statusError }
  };

  const stats = [
    { num: pulpingRecords.length, label: '总记录' },
    { num: pulpingRecords.filter(p => p.status === '进行中').length, label: '进行中' },
    { num: pulpingRecords.filter(p => p.stage === '打浆').length, label: '打浆批次' },
    { num: pulpingRecords.filter(p => p.status === '已完成').length, label: '已完成' }
  ];

  const handleView = (record: PulpingRecord) => {
    console.log('[PulpingPage] 查看记录:', record.batchNo);
    Taro.showModal({
      title: `${record.stage} · ${record.batchNo}`,
      content: `原料：${record.materialNames}\n工序：${record.stage}\n操作人：${record.operator}\n开始时间：${record.startDate}\n${record.endDate ? '结束时间：' + record.endDate : ''}\n${record.duration ? '耗时：' + record.duration + '小时' : ''}\n${record.temperature ? '温度：' + record.temperature + '°C' : ''}\n${record.beatingDegree ? '打浆度：' + record.beatingDegree + '°SR' : ''}\n${record.remark ? '备注：' + record.remark : ''}`,
      showCancel: false
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>制浆记录</Text>
        <Text className={styles.pageDesc}>沤料·蒸煮·打浆·打浆度检测</Text>
      </View>

      <View className={styles.statGrid}>
        {stats.map((s, i) => (
          <View key={i} className={styles.statItem}>
            <Text className={styles.statNum}>{s.num}</Text>
            <Text className={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View className={styles.filterBar}>
        {stages.map((s) => (
          <View
            key={s}
            className={classnames(styles.filterItem, activeStage === s && styles.filterActive)}
            onClick={() => setActiveStage(s)}
          >
            <Text>{s}</Text>
          </View>
        ))}
      </View>

      {filtered.length > 0 ? (
        filtered.map((r) => {
          const status = statusMap[r.status] || statusMap['进行中'];
          return (
            <View key={r.id} className={styles.recordCard} onClick={() => handleView(r)}>
              <View className={styles.cardHeader}>
                <Text className={styles.batchNo}>{r.batchNo}</Text>
                <View className={classnames(styles.statusTag, status.className)}>
                  <Text>{status.text}</Text>
                </View>
              </View>

              <View className={styles.stageTag}>
                <Text>{r.stage}工序</Text>
              </View>

              <Text className={styles.materialRow}>使用原料：{r.materialNames}</Text>

              <View className={styles.infoGrid}>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>操作人</Text>
                  <Text className={styles.infoValue}>{r.operator}</Text>
                </View>
                <View className={styles.infoItem}>
                  <Text className={styles.infoLabel}>开始时间</Text>
                  <Text className={styles.infoValue}>{r.startDate}</Text>
                </View>
                {r.duration && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>耗时</Text>
                    <Text className={styles.infoValue}>{r.duration}小时</Text>
                  </View>
                )}
                {r.temperature && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>温度</Text>
                    <Text className={classnames(styles.infoValue, styles.tempHighlight)}>
                      {r.temperature}°C
                    </Text>
                  </View>
                )}
                {r.beatingDegree && (
                  <View className={styles.infoItem}>
                    <Text className={styles.infoLabel}>打浆度</Text>
                    <View className={styles.beatingHighlight}>
                      <Text>{r.beatingDegree}°SR</Text>
                    </View>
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
        <EmptyState icon="浆" title="暂无记录" desc="该工序下暂无制浆记录" />
      )}
    </View>
  );
};

export default PulpingPage;
