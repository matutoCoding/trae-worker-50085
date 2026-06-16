import { create } from 'zustand';
import { Material, PulpingRecord, PaperMakingRecord, DryingRecord, GradingRecord, PaperProduct, CustomOrder, SalesRecord, Statistics } from '@/types';
import { mockMaterials } from '@/data/mockMaterials';
import { mockPulpingRecords } from '@/data/mockPulping';
import { mockPaperMakingRecords } from '@/data/mockPaperMaking';
import { mockDryingRecords } from '@/data/mockDrying';
import { mockGradingRecords, mockProducts } from '@/data/mockGrading';
import { mockOrders } from '@/data/mockOrders';
import { mockSalesRecords } from '@/data/mockSales';

interface PaperMillState {
  materials: Material[];
  pulpingRecords: PulpingRecord[];
  paperMakingRecords: PaperMakingRecord[];
  dryingRecords: DryingRecord[];
  gradingRecords: GradingRecord[];
  products: PaperProduct[];
  orders: CustomOrder[];
  salesRecords: SalesRecord[];
  statistics: Statistics;

  addMaterial: (material: Material) => void;
  addPulpingRecord: (record: PulpingRecord) => void;
  addPaperMakingRecord: (record: PaperMakingRecord) => void;
  addDryingRecord: (record: DryingRecord) => void;
  addGradingRecord: (record: GradingRecord) => void;
  addOrder: (order: CustomOrder) => void;
  addSalesRecord: (record: SalesRecord) => void;
  updateOrderStatus: (orderId: string, status: CustomOrder['status']) => void;
  updateSalesStatus: (salesId: string, status: SalesRecord['status']) => void;
}

const calculateStatistics = (
  paperMaking: PaperMakingRecord[],
  products: PaperProduct[],
  sales: SalesRecord[],
  orders: CustomOrder[],
  materials: Material[]
): Statistics => {
  const today = '2026-06-17';
  const todayProduction = paperMaking
    .filter(p => p.endDate && p.endDate.startsWith(today))
    .reduce((sum, p) => sum + p.actualCount, 0);

  const monthStart = '2026-06';
  const monthProduction = paperMaking
    .filter(p => p.endDate && p.endDate.startsWith(monthStart))
    .reduce((sum, p) => sum + p.actualCount, 0);

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);

  const monthSales = sales
    .filter(s => s.salesDate.startsWith(monthStart))
    .reduce((sum, s) => sum + s.totalPrice, 0);

  const pendingOrders = orders.filter(o => ['待确认', '生产中'].includes(o.status)).length;

  const materialStock = materials.reduce((sum, m) => sum + m.quantity, 0);

  return {
    todayProduction,
    monthProduction,
    totalStock,
    monthSales,
    pendingOrders,
    materialStock
  };
};

export const usePaperMillStore = create<PaperMillState>((set, get) => ({
  materials: mockMaterials,
  pulpingRecords: mockPulpingRecords,
  paperMakingRecords: mockPaperMakingRecords,
  dryingRecords: mockDryingRecords,
  gradingRecords: mockGradingRecords,
  products: mockProducts,
  orders: mockOrders,
  salesRecords: mockSalesRecords,
  statistics: calculateStatistics(mockPaperMakingRecords, mockProducts, mockSalesRecords, mockOrders, mockMaterials),

  addMaterial: (material) => set((state) => ({
    materials: [material, ...state.materials],
    statistics: calculateStatistics(state.paperMakingRecords, state.products, state.salesRecords, state.orders, [material, ...state.materials])
  })),

  addPulpingRecord: (record) => set((state) => ({
    pulpingRecords: [record, ...state.pulpingRecords]
  })),

  addPaperMakingRecord: (record) => set((state) => ({
    paperMakingRecords: [record, ...state.paperMakingRecords],
    statistics: calculateStatistics([record, ...state.paperMakingRecords], state.products, state.salesRecords, state.orders, state.materials)
  })),

  addDryingRecord: (record) => set((state) => ({
    dryingRecords: [record, ...state.dryingRecords]
  })),

  addGradingRecord: (record) => set((state) => ({
    gradingRecords: [record, ...state.gradingRecords]
  })),

  addOrder: (order) => set((state) => ({
    orders: [order, ...state.orders],
    statistics: calculateStatistics(state.paperMakingRecords, state.products, state.salesRecords, [order, ...state.orders], state.materials)
  })),

  addSalesRecord: (record) => set((state) => ({
    salesRecords: [record, ...state.salesRecords],
    statistics: calculateStatistics(state.paperMakingRecords, state.products, [record, ...state.salesRecords], state.orders, state.materials)
  })),

  updateOrderStatus: (orderId, status) => set((state) => {
    const newOrders = state.orders.map(o => o.id === orderId ? { ...o, status } : o);
    return {
      orders: newOrders,
      statistics: calculateStatistics(state.paperMakingRecords, state.products, state.salesRecords, newOrders, state.materials)
    };
  }),

  updateSalesStatus: (salesId, status) => set((state) => ({
    salesRecords: state.salesRecords.map(s => s.id === salesId ? { ...s, status } : s)
  }))
}));
