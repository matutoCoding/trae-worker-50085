import { DryingRecord } from '@/types';

export const mockDryingRecords: DryingRecord[] = [
  {
    id: 'D001',
    batchNo: 'LS20260616001',
    paperMakingBatchNo: 'CZ20260616001',
    process: '压榨',
    startTime: '2026-06-16 18:00',
    endTime: '2026-06-17 06:00',
    sheets: 486,
    operator: '李师傅',
    status: '已完成',
    remark: '重锤压榨12小时，去除多余水分'
  },
  {
    id: 'D002',
    batchNo: 'LS20260616002',
    paperMakingBatchNo: 'CZ20260616001',
    process: '火墙烘焙',
    startTime: '2026-06-17 08:30',
    temperature: 65,
    sheets: 486,
    operator: '王师傅',
    status: '进行中',
    remark: '逐张焙纸，确保纸面平整'
  },
  {
    id: 'D003',
    batchNo: 'LS20260615001',
    paperMakingBatchNo: 'CZ20260615001',
    process: '压榨',
    startTime: '2026-06-15 18:30',
    endTime: '2026-06-16 06:30',
    sheets: 293,
    operator: '李师傅',
    status: '已完成'
  },
  {
    id: 'D004',
    batchNo: 'LS20260615002',
    paperMakingBatchNo: 'CZ20260615001',
    process: '自然晾晒',
    startTime: '2026-06-16 07:00',
    endTime: '2026-06-16 16:00',
    temperature: 28,
    humidity: 55,
    sheets: 293,
    operator: '赵师傅',
    status: '已完成',
    remark: '天气晴朗，晾晒效果佳'
  },
  {
    id: 'D005',
    batchNo: 'LS20260615003',
    paperMakingBatchNo: 'CZ20260615002',
    process: '压榨',
    startTime: '2026-06-15 17:30',
    endTime: '2026-06-16 05:30',
    sheets: 785,
    operator: '李师傅',
    status: '已完成'
  },
  {
    id: 'D006',
    batchNo: 'LS20260615004',
    paperMakingBatchNo: 'CZ20260615002',
    process: '火墙烘焙',
    startTime: '2026-06-16 08:00',
    endTime: '2026-06-16 17:30',
    temperature: 62,
    sheets: 785,
    operator: '王师傅',
    status: '已完成'
  },
  {
    id: 'D007',
    batchNo: 'LS20260614001',
    paperMakingBatchNo: 'CZ20260614001',
    process: '压榨',
    startTime: '2026-06-14 19:00',
    endTime: '2026-06-15 07:00',
    sheets: 988,
    operator: '李师傅',
    status: '已完成'
  },
  {
    id: 'D008',
    batchNo: 'LS20260614002',
    paperMakingBatchNo: 'CZ20260614001',
    process: '火墙烘焙',
    startTime: '2026-06-15 08:00',
    endTime: '2026-06-15 19:00',
    temperature: 60,
    sheets: 988,
    operator: '王师傅',
    status: '已完成',
    remark: '斗方纸，烘焙效率高'
  },
  {
    id: 'D009',
    batchNo: 'LS20260613001',
    paperMakingBatchNo: 'CZ20260613001',
    process: '自然晾晒',
    startTime: '2026-06-14 06:30',
    endTime: '2026-06-14 17:00',
    temperature: 30,
    humidity: 50,
    sheets: 195,
    operator: '赵师傅',
    status: '已完成',
    remark: '长幅纸，采用自然阴干'
  }
];
