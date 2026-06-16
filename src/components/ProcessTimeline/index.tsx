import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface TimelineStep {
  title: string;
  operator?: string;
  date?: string;
  status: 'doing' | 'done' | 'pending';
  statusText: string;
  remark?: string;
}

interface ProcessTimelineProps {
  title?: string;
  steps: TimelineStep[];
}

const ProcessTimeline: React.FC<ProcessTimelineProps> = ({
  title = '工艺进度',
  steps
}) => {
  return (
    <View className={styles.container}>
      <View className={styles.header}>
        <Text className={styles.title}>{title}</Text>
      </View>
      <View className={styles.timeline}>
        <View className={styles.line} />
        {steps.map((step, index) => (
          <View key={index} className={styles.item}>
            <View
              className={classnames(
                styles.dot,
                step.status === 'doing' && styles.dotActive,
                step.status === 'done' && styles.dotDone,
                step.status === 'pending' && styles.dotPending
              )}
            />
            <View className={styles.content}>
              <Text className={styles.stepTitle}>{step.title}</Text>
              <View className={styles.stepMeta}>
                {step.operator && (
                  <View className={styles.metaItem}>
                    <Text>师：{step.operator}</Text>
                  </View>
                )}
                {step.date && (
                  <View className={styles.metaItem}>
                    <Text>{step.date}</Text>
                  </View>
                )}
                <Text
                  className={classnames(
                    styles.statusTag,
                    step.status === 'doing' && styles.statusDoing,
                    step.status === 'done' && styles.statusDone,
                    step.status === 'pending' && styles.statusPending
                  )}
                >
                  {step.statusText}
                </Text>
              </View>
              {step.remark && (
                <Text className={styles.remark}>{step.remark}</Text>
              )}
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ProcessTimeline;
