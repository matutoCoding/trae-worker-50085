import React from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';

const ProductionPage: React.FC = () => {
  const { materials, pulpingRecords, paperMakingRecords, dryingRecords } = usePaperMillStore();

  const modules = [
    {
      title: '原料管理',
      desc: '竹麻、皮料等原料入库登记与库存管理',
      iconClass: styles.iconMaterial,
      icon: '竹',
      path: '/pages/material/index',
      stats: [
        { num: materials.length, label: '原料批次' },
        { num: `${(materials.reduce((s, m) => s + m.quantity, 0) / 1000).toFixed(1)}t`, label: '总库存' }
      ]
    },
    {
      title: '制浆记录',
      desc: '沤料、蒸煮、打浆等工序记录与打浆度检测',
      iconClass: styles.iconPulping,
      icon: '浆',
      path: '/pages/pulping/index',
      stats: [
        { num: pulpingRecords.filter(p => p.status === '进行中').length, label: '进行中' },
        { num: pulpingRecords.filter(p => p.stage === '打浆' && p.status === '已完成').length, label: '已完成' }
      ]
    },
    {
      title: '抄纸生产',
      desc: '帘床抄纸批次记录与产量统计',
      iconClass: styles.iconPaperMaking,
      icon: '帘',
      path: '/pages/paperMaking/index',
      stats: [
        { num: paperMakingRecords.filter(p => p.status === '抄纸中').length, label: '抄纸中' },
        { num: paperMakingRecords.reduce((s, p) => s + p.actualCount, 0), label: '总产量' }
      ]
    },
    {
      title: '晾晒压榨',
      desc: '压榨、自然晾晒、火墙烘焙工序管理',
      iconClass: styles.iconDrying,
      icon: '晒',
      path: '/pages/drying/index',
      stats: [
        { num: dryingRecords.filter(d => d.status === '进行中').length, label: '进行中' },
        { num: dryingRecords.filter(d => d.process === '火墙烘焙').length, label: '烘焙批次' }
      ]
    }
  ];

  const techSteps = [
    { title: '备料选料', desc: '精选优质竹麻、檀皮、楮皮等原料，按比例搭配，确保纤维品质。', duration: '3~7天' },
    { title: '沤料发酵', desc: '原料入池，自然沤料发酵，温和分解木质素，保留纤维韧性。', duration: '30~90天' },
    { title: '蒸煮软化', desc: '加入天然草木灰，高温蒸煮软化纤维，去除杂质。', duration: '8~24小时' },
    { title: '洗涤漂白', desc: '清水反复洗涤，日光自然漂白，保持纤维本色。', duration: '3~7天' },
    { title: '舂捣打浆', desc: '石臼舂捣或机械打浆，控制打浆度，确保纤维分丝帚化。', duration: '12~48小时' },
    { title: '抄纸成张', desc: '竹帘入水，荡料入帘，覆帘压纸，千张万张，纯手工成型。', duration: '1~2天/批' },
    { title: '压榨脱水', desc: '层层叠压，重锤压榨，缓慢去除多余水分，保护纤维结构。', duration: '12~24小时' },
    { title: '晾晒烘焙', desc: '自然阴干或火墙烘焙，温湿度精准控制，确保纸张平整。', duration: '1~3天' },
    { title: '检选分级', desc: '逐张检验帘纹、匀度、厚度，按A/B/C级分拣入库。', duration: '1~2天' }
  ];

  const handleNavigate = (path: string) => {
    console.log('[ProductionPage] 跳转:', path);
    Taro.navigateTo({
      url: path,
      fail: (err) => {
        console.error('[ProductionPage] 跳转失败:', err);
        Taro.showToast({ title: '页面跳转失败', icon: 'none' });
      }
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>生产管理</Text>
        <Text className={styles.pageDesc}>从原料到成纸，全流程工艺追溯与管理</Text>
      </View>

      <View className={styles.moduleGrid}>
        {modules.map((mod, index) => (
          <View
            key={index}
            className={styles.moduleCard}
            onClick={() => handleNavigate(mod.path)}
          >
            <View className={styles.moduleArrow}>→</View>
            <View className={classnames(styles.moduleIcon, mod.iconClass)}>
              <Text>{mod.icon}</Text>
            </View>
            <Text className={styles.moduleTitle}>{mod.title}</Text>
            <Text className={styles.moduleDesc}>{mod.desc}</Text>
            <View className={styles.moduleStats}>
              {mod.stats.map((s, i) => (
                <View key={i} className={styles.statItem}>
                  <Text className={styles.statNum}>{s.num}</Text>
                  <Text className={styles.statLabel}>{s.label}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </View>

      <View className={styles.sectionTitle}>
        <View className={styles.titleText}>
          <View className={styles.titleDot} />
          <Text>传统工艺展示</Text>
        </View>
      </View>

      <View className={styles.techShowcase}>
        <View className={styles.techTitle}>
          <View className={styles.sealStamp}>
            <Text>艺</Text>
          </View>
          <Text>古法造纸 · 七十二道工序</Text>
        </View>
        <View className={styles.techSteps}>
          {techSteps.map((step, index) => (
            <View key={index} className={styles.techStep}>
              <View className={styles.stepNum}>
                <Text>{index + 1}</Text>
              </View>
              <View className={styles.stepContent}>
                <Text className={styles.stepTitle}>{step.title}</Text>
                <Text className={styles.stepDesc}>{step.desc}</Text>
                <View className={styles.stepDuration}>
                  <Text>耗时：{step.duration}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

export default ProductionPage;
