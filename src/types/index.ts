// 原料类型
export interface Material {
  id: string;
  name: string;
  type: '竹麻' | '青檀皮' | '楮皮' | '桑皮' | '其他';
  origin: string;
  harvestDate: string;
  quantity: number;
  unit: string;
  quality: '优' | '良' | '中';
  storage: string;
  remark?: string;
  createdAt: string;
}

// 制浆记录类型
export interface PulpingRecord {
  id: string;
  batchNo: string;
  stage: '沤料' | '蒸煮' | '洗涤' | '打浆';
  materialIds: string[];
  materialNames: string;
  startDate: string;
  endDate?: string;
  duration?: number;
  temperature?: number;
  beatingDegree?: number;
  operator: string;
  status: '进行中' | '已完成' | '异常';
  remark?: string;
}

// 抄纸生产类型
export interface PaperMakingRecord {
  id: string;
  batchNo: string;
  pulpingBatchNo: string;
  paperType: string;
  curtainSpec: string;
  targetCount: number;
  actualCount: number;
  startDate: string;
  endDate?: string;
  operator: string;
  status: '待抄纸' | '抄纸中' | '已完成';
  remark?: string;
}

// 晾晒压榨类型
export interface DryingRecord {
  id: string;
  batchNo: string;
  paperMakingBatchNo: string;
  process: '压榨' | '自然晾晒' | '火墙烘焙';
  startTime: string;
  endTime?: string;
  temperature?: number;
  humidity?: number;
  sheets: number;
  operator: string;
  status: '进行中' | '已完成';
  remark?: string;
}

// 成纸分级类型
export interface GradingRecord {
  id: string;
  batchNo: string;
  dryingBatchNo: string;
  paperType: string;
  totalSheets: number;
  gradeA: number;
  gradeB: number;
  gradeC: number;
  defective: number;
  curtainPattern: '清晰' | '良好' | '一般';
  thicknessUniformity: '优' | '良' | '中';
  inspector: string;
  inspectDate: string;
  remark?: string;
}

// 产品类型
export interface PaperProduct {
  id: string;
  name: string;
  category: '书画用纸' | '古籍修复' | '文房雅纸' | '特种用纸';
  grade: 'A' | 'B' | 'C';
  spec: string;
  unitPrice: number;
  stock: number;
  batchNos: string[];
  description: string;
  createdAt: string;
}

// 定制订单类型
export interface CustomOrder {
  id: string;
  orderNo: string;
  customerName: string;
  phone: string;
  type: '书画用纸' | '文物修复纸' | '特种定制';
  paperName: string;
  spec: string;
  quantity: number;
  requirements: string;
  deposit: number;
  totalPrice: number;
  status: '待确认' | '生产中' | '已完成' | '已发货' | '已取消';
  orderDate: string;
  deliverDate?: string;
  remark?: string;
}

// 销售记录类型
export interface SalesRecord {
  id: string;
  orderNo: string;
  customerName: string;
  productName: string;
  spec: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  batchNos: string[];
  salesDate: string;
  paymentMethod: '现金' | '银行转账' | '微信' | '支付宝';
  status: '待付款' | '已付款' | '已发货' | '已完成';
  remark?: string;
}

// 批次溯源类型
export interface BatchTrace {
  batchNo: string;
  materialIds: string[];
  pulpingId: string;
  paperMakingId: string;
  dryingId: string;
  gradingId: string;
  status: string;
  createdAt: string;
}

// 统计数据类型
export interface Statistics {
  todayProduction: number;
  monthProduction: number;
  totalStock: number;
  monthSales: number;
  pendingOrders: number;
  materialStock: number;
}
