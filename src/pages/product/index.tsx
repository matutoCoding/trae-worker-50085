import React, { useState } from 'react';
import { View, Text } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import classnames from 'classnames';
import { usePaperMillStore } from '@/store/usePaperMillStore';
import EmptyState from '@/components/EmptyState';

const ProductPage: React.FC = () => {
  const { products } = usePaperMillStore();
  const [activeCategory, setActiveCategory] = useState<string>('全部');

  const categories = ['全部', '书画用纸', '古籍修复', '文房雅纸', '特种用纸'];

  const filteredProducts = activeCategory === '全部'
    ? products
    : products.filter(p => p.category === activeCategory);

  const handleCategoryChange = (cat: string) => {
    console.log('[ProductPage] 切换分类:', cat);
    setActiveCategory(cat);
  };

  const handleNavigate = (path: string) => {
    console.log('[ProductPage] 跳转:', path);
    Taro.navigateTo({
      url: path,
      fail: (err) => {
        console.error('[ProductPage] 跳转失败:', err);
        Taro.showToast({ title: '跳转失败', icon: 'none' });
      }
    });
  };

  const gradeMap: Record<string, { text: string; className: string }> = {
    A: { text: 'A级 精品', className: styles.gradeA },
    B: { text: 'B级 优品', className: styles.gradeB },
    C: { text: 'C级 良品', className: styles.gradeC }
  };

  return (
    <View className={styles.page}>
      <View className={styles.pageHeader}>
        <Text className={styles.pageTitle}>产品中心</Text>
        <Text className={styles.pageDesc}>成纸分级管理 · 批次溯源 · 库存查询</Text>
      </View>

      <View className={styles.entryRow}>
        <View className={styles.entryCard} onClick={() => handleNavigate('/pages/grading/index')}>
          <View className={classnames(styles.entryIcon, styles.iconGrade)}>
            <Text>鉴</Text>
          </View>
          <View className={styles.entryInfo}>
            <Text className={styles.entryTitle}>成纸分级</Text>
            <Text className={styles.entrySub}>帘纹·匀度·分级</Text>
          </View>
        </View>
        <View className={styles.entryCard} onClick={() => Taro.showToast({ title: '批次溯源功能', icon: 'none' })}>
          <View className={classnames(styles.entryIcon, styles.iconTrace)}>
            <Text>溯</Text>
          </View>
          <View className={styles.entryInfo}>
            <Text className={styles.entryTitle}>批次溯源</Text>
            <Text className={styles.entrySub}>全流程追溯查询</Text>
          </View>
        </View>
      </View>

      <View className={styles.sectionTitle}>
        <View className={styles.titleText}>
          <View className={styles.titleDot} />
          <Text>产品库存</Text>
        </View>
      </View>

      <View className={styles.filterBar}>
        {categories.map((cat) => (
          <View
            key={cat}
            className={classnames(
              styles.filterItem,
              activeCategory === cat && styles.filterActive
            )}
            onClick={() => handleCategoryChange(cat)}
          >
            <Text>{cat}</Text>
          </View>
        ))}
      </View>

      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => {
          const grade = gradeMap[product.grade] || gradeMap.C;
          return (
            <View key={product.id} className={styles.productCard}>
              <View className={styles.productHeader}>
                <Text className={styles.productName}>{product.name}</Text>
                <View className={classnames(styles.gradeTag, grade.className)}>
                  <Text>{grade.text}</Text>
                </View>
              </View>

              <View className={styles.productCategory}>
                <Text>{product.category}</Text>
              </View>

              <Text className={styles.productSpec}>{product.spec}</Text>

              <Text className={styles.productDesc}>{product.description}</Text>

              <View>
                {product.batchNos.map((batch, i) => (
                  <View key={i} className={styles.batchTag}>
                    <Text>{batch}</Text>
                  </View>
                ))}
              </View>

              <View className={styles.productFooter}>
                <View className={styles.stockInfo}>
                  <Text className={styles.stockNum}>{product.stock.toLocaleString()}</Text>
                  <Text className={styles.stockLabel}>库存（张/套）</Text>
                </View>
                <View className={styles.priceInfo}>
                  <Text className={styles.priceNum}>¥{product.unitPrice}</Text>
                  <Text className={styles.priceLabel}>单价</Text>
                </View>
              </View>
            </View>
          );
        })
      ) : (
        <EmptyState icon="纸" title="暂无产品" desc="该分类下暂无产品数据" />
      )}
    </View>
  );
};

export default ProductPage;
