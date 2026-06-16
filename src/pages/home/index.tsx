import React, { useState, useCallback } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import StatCard from '@/components/StatCard';
import QuickAction from '@/components/QuickAction';
import ProcessTimeline from '@/components/ProcessTimeline';
import { usePaperMillStore } from '@/store/usePaperMillStore';

const HomePage: React.FC = () => {
  const { statistics, pulpingRecords } = usePaperMillStore();
  const [refreshing, setRefreshing] = useState(false);

  useDidShow(() => {
    console.log('[HomePage] 页面显示');
  });

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    console.log('[HomePage] 下拉刷新');
    setTimeout(() => {
      setRefreshing(false);
      Taro.stopPullDownRefresh();
      Taro.showToast({ title: '刷新成功', icon: 'success' });
    }, 1000);
  }, []);

  const ongoingPulping = pulpingRecords.filter(p => p.status === '进行中').slice(0, 2);

  const timelineSteps = ongoingPulping.length > 0 ? [
    {
      title: `${ongoingPulping[0]?.stage} · ${ongoingPulping[0]?.batchNo}`,
      operator: ongoingPulping[0]?.operator,
      date: ongoingPulping[0]?.startDate,
      status: 'doing' as const,
      statusText: '进行中',
      remark: ongoingPulping[0]?.remark
    },
    {
      title: ongoingPulping[1] ? `${ongoingPulping[1]?.stage} · ${ongoingPulping[1]?.batchNo}` : '抄纸工序待开始',
      operator: ongoingPulping[1]?.operator || '待分配',
      date: ongoingPulping[1]?.startDate || '待排产',
      status: ongoingPulping[1] ? 'doing' as const : 'pending' as const,
      statusText: ongoingPulping[1] ? '进行中' : '待开始',
      remark: ongoingPulping[1]?.remark
    },
    {
      title: '晾晒烘焙工序',
      status: 'pending' as const,
      statusText: '待排产',
      remark: '抄纸完成后进行压榨、晾晒或火墙烘焙'
    },
    {
      title: '成纸检验分级',
      status: 'pending' as const,
      statusText: '待排产',
      remark: '检验帘纹、厚度均匀度，分A/B/C级'
    }
  ] : [];

  return (
    <View className={styles.page}>
      <View className={styles.header}>
        <View className={styles.headerTop}>
          <View className={styles.brand}>
            <View className={styles.seal}>
              <Text>竹</Text>
            </View>
            <View className={styles.brandInfo}>
              <Text className={styles.brandName}>竹纸工坊</Text>
              <Text className={styles.brandSub}>匠心传承 · 古法造纸</Text>
            </View>
          </View>
          <View className={styles.dateBadge}>
            <Text>丙午年五月</Text>
          </View>
        </View>
        <Text className={styles.welcome}>今日诸事皆宜抄纸</Text>
        <Text className={styles.subText}>传承千年技艺 · 每张都是手工的温度</Text>
      </View>

      <ScrollView
        scrollY
        className={styles.content}
        onScrollToLower={() => console.log('[HomePage] 滚动到底部')}
      >
        <View className={styles.heroBanner}>
          <View className={styles.heroContent}>
            <Text className={styles.heroTitle}>手工竹纸 · 千年工艺</Text>
            <Text className={styles.heroDesc}>
              精选优质竹麻，历经沤料、蒸煮、打浆、抄纸、压榨、晾晒、烘焙等数十道工序，手工抄造而成。
            </Text>
            <View className={styles.heroFeatures}>
              <View className={styles.featureItem}>
                <Text className={styles.featureNum}>72</Text>
                <Text className={styles.featureLabel}>道工序</Text>
              </View>
              <View className={styles.featureItem}>
                <Text className={styles.featureNum}>100%</Text>
                <Text className={styles.featureLabel}>纯手工</Text>
              </View>
              <View className={styles.featureItem}>
                <Text className={styles.featureNum}>15+</Text>
                <Text className={styles.featureLabel}>年匠龄</Text>
              </View>
            </View>
          </View>
          <View className={styles.heroDeco}>
            <Text>纸</Text>
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <View className={styles.titleText}>
              <View className={styles.titleDot} />
              <Text>今日概览</Text>
            </View>
          </View>
          <View className={styles.statGrid}>
            <StatCard
              label="今日抄纸"
              value={statistics.todayProduction}
              unit="张"
              icon="抄"
              iconType="primary"
              trend="生产进行中"
            />
            <StatCard
              label="本月产量"
              value={statistics.monthProduction}
              unit="张"
              icon="产"
              iconType="warning"
              trend="同比 ↑ 12%"
              trendUp
            />
            <StatCard
              label="库存总量"
              value={statistics.totalStock}
              unit="张"
              icon="存"
              iconType="info"
            />
            <StatCard
              label="本月销售"
              value={`¥${statistics.monthSales.toLocaleString()}`}
              icon="销"
              iconType="vermilion"
              trend="环比 ↑ 8%"
              trendUp
            />
          </View>
        </View>

        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <View className={styles.titleText}>
              <View className={styles.titleDot} />
              <Text>快捷操作</Text>
            </View>
          </View>
          <QuickAction />
        </View>

        <View className={styles.section}>
          <View className={styles.sectionHeader}>
            <View className={styles.titleText}>
              <View className={styles.titleDot} />
              <Text>在产工序</Text>
            </View>
            <Text
              className={styles.moreBtn}
              onClick={() => Taro.navigateTo({ url: '/pages/production/index' })}
            >
              全部 →
            </Text>
          </View>
          {timelineSteps.length > 0 && (
            <ProcessTimeline
              title="当前进行中的生产"
              steps={timelineSteps}
            />
          )}
        </View>

        <View className={styles.section}>
          <View className={styles.sectionTitle}>
            <View className={styles.titleText}>
              <View className={styles.titleDot} />
              <Text>订单提醒</Text>
            </View>
          </View>
          <StatCard
            label="待处理定制订单"
            value={statistics.pendingOrders}
            unit="单"
            icon="订"
            iconType="vermilion"
            trend="点击前往订单管理"
          />
        </View>
      </ScrollView>
    </View>
  );
};

export default HomePage;
