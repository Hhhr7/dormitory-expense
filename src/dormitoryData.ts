// src/data/dormitoryData.ts

export interface DormitoryFeeData {
  queryMonth: string;
  building: string;
  room: string;
  bed: string;
  lastMonthElectric: string;
  currentMonthElectric: string;
  electricUsage: string;
  coldWaterUsage: string;
  hotWaterUsage: string;
  electricFee: string;
  hotWaterFee: string;
  coldWaterFee: string;
  checkInDays: string;
  totalDeduction: string;
}

export const dormitoryFees: Record<string, DormitoryFeeData> = {
  "2025-06": {
    queryMonth: "2025-06",
    building: "B75",
    room: "4G.1",
    bed: "56",
    lastMonthElectric: "99",
    currentMonthElectric: "102",
    electricUsage: "3",
    coldWaterUsage: "1.2",
    hotWaterUsage: "0.8",
    electricFee: "1.8",
    hotWaterFee: "2.4",
    coldWaterFee: "0.6",
    checkInDays: "30",
    totalDeduction: "4.8",
  },
  "2025-05": {
    queryMonth: "2025-05",
    building: "B75",
    room: "4G.1",
    bed: "56",
    lastMonthElectric: "96",
    currentMonthElectric: "99",
    electricUsage: "3",
    coldWaterUsage: "1.1",
    hotWaterUsage: "0.9",
    electricFee: "1.8",
    hotWaterFee: "2.7",
    coldWaterFee: "0.55",
    checkInDays: "31",
    totalDeduction: "5.05",
  },

};