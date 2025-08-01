<template>
  <div class="container">
    <!-- 顶部栏 -->
    <div class="top-bar">
      <van-icon name="arrow-left" size="20" class="top-icon" />
      <h1 class="title">宿舍费用明细</h1>
      <van-icon name="ellipsis" size="20" class="top-icon" />
    </div>

    <!-- 日期选择卡片 -->
    <div class="date-card">
      <van-cell
        title="选择年月"
        :value="displayDate"
        @click="openPicker"
        title-style="font-weight: 500;"
        value-style="color: #1989fa;"
      >
        <template #right-icon>
          <van-icon name="arrow-down" size="16" style="padding: 3px 0 0 7px" />
        </template>
      </van-cell>
    </div>

    <!-- 年月选择器（弹窗） -->
    <van-popup v-model:show="show" position="bottom" round>
      <van-date-picker
        v-model="tempDate"
        :columns-type="columnsType"
        :max-date="maxDate"
        @confirm="confirmDate"
        @cancel="closePicker"
        :title="`选择查询年月`"
      />
    </van-popup>

    <!-- 费用详情卡片 -->
    <div class="fee-card">
      <div class="card-header">
        <van-icon name="balance-list" size="18" color="#1989fa" />
        <span class="header-title">费用详情</span>
        <span class="header-subtitle">{{ displayDate }}</span>
      </div>

      <div class="divider"></div>

      <div class="info-grid">
        <!-- 基本信息 -->
        <template v-for="item in basicInfo" :key="item.label">
          <div class="info-item">
            <span class="info-label">{{ item.label }}</span>
            <span class="info-value">{{ item.value }}</span>
          </div>
        </template>

        <!-- 电费信息 -->
        <div class="section-title">
          <span>电费信息</span>
        </div>
        <div class="divider full-width"></div>
        <template v-for="item in electricInfo" :key="item.label">
          <div class="info-item" :class="{ highlight: item.highlight }">
            <span class="info-label">{{ item.label }}</span>
            <span class="info-value">{{ item.value }}</span>
          </div>
        </template>

        <!-- 水费信息 -->
        <div class="section-title">
          <span>水费信息</span>
        </div>
        <div class="divider full-width"></div>
        <template v-for="item in waterInfo" :key="item.label">
          <div class="info-item">
            <span class="info-label">{{ item.label }}</span>
            <span class="info-value">{{ item.value }}</span>
          </div>
        </template>
      </div>
      <div class="divider full-width"></div>

      <!-- 总计 -->
      <div class="info-item total">
        <span class="info-label">总扣费</span>
        <span class="info-value">¥{{ currentData.totalDeduction }}</span>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import type { DatePickerColumnType } from "vant";
import { dormitoryFees, type DormitoryFeeData } from "./dormitoryData";

const show = ref(false);
// 初始化时设置为前一个月
const now = new Date();
let year = now.getFullYear();
let month = now.getMonth(); // 注意：getMonth() 返回 0-11

// 处理跨年情况（如果当前是1月，前一个月就是去年的12月）
if (month === 0) {
  year -= 1;
  month = 11;
} else {
  month -= 1;
}

const currentDate = ref([
  year.toString(),
  (month + 1).toString().padStart(2, "0"), // 转换为1-12的月份格式
]);
const tempDate = ref<string[]>([]);

const maxDate = ref(new Date());

onMounted(() => {
  // 设置最大日期为当前月的前一个月
  const now = new Date();
  maxDate.value = new Date(now.getFullYear(), now.getMonth() - 1, 1);
});

const columnsType: DatePickerColumnType[] = ["year", "month"];

const currentData = computed<DormitoryFeeData>(() => {
  const key = `${currentDate.value[0]}-${currentDate.value[1].padStart(
    2,
    "0"
  )}`;
  return dormitoryFees[key] || getDefaultData();
});

const displayDate = computed(() => {
  return `${currentDate.value[0]}年${currentDate.value[1]}月`;
});

const openPicker = () => {
  tempDate.value = [...currentDate.value];
  show.value = true;
};

const confirmDate = () => {
  currentDate.value = [...tempDate.value];
  closePicker();
};

const closePicker = () => {
  show.value = false;
};
const basicInfo = computed(() => [
  { label: "楼栋", value: currentData.value.building },
  { label: "房间号", value: currentData.value.room },
  { label: "床号", value: currentData.value.bed },
  { label: "入住天数", value: `${currentData.value.checkInDays}天` },
]);

const electricInfo = computed(() => [
  { label: "上月电表数", value: `${currentData.value.lastMonthElectric}度` },
  { label: "本月电表数", value: `${currentData.value.currentMonthElectric}度` },
  {
    label: "用电量",
    value: `${currentData.value.electricUsage}度`,
    highlight: true,
  },
  {
    label: "电费",
    value: `¥${currentData.value.electricFee}`,
    highlight: true,
  },
]);

const waterInfo = computed(() => [
  { label: "凉水用量", value: `${currentData.value.coldWaterUsage}吨` },
  { label: "凉水费", value: `¥${currentData.value.coldWaterFee}` },
  { label: "热水用量", value: `${currentData.value.hotWaterUsage}吨` },
  { label: "热水费", value: `¥${currentData.value.hotWaterFee}` },
]);

function getDefaultData(): DormitoryFeeData {
  return {
    queryMonth: displayDate.value,
    building: "-",
    room: "-",
    bed: "-",
    lastMonthElectric: "-",
    currentMonthElectric: "-",
    electricUsage: "-",
    coldWaterUsage: "-",
    hotWaterUsage: "-",
    electricFee: "-",
    hotWaterFee: "-",
    coldWaterFee: "-",
    checkInDays: "-",
    totalDeduction: "-",
  };
}
</script>

<style scoped lang="scss">
.container {
  width: 100vw;
  min-height: 100vh;
  background-color: #f7f8fa;
}

.top-bar {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  .title {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 0;
  }

  .top-icon {
    color: #1989fa;
    padding: 8px;
  }
}

.date-card {
  margin: 16px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.fee-card {
  margin: 0 16px 16px;
  padding: 16px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  .card-header {
    display: flex;
    align-items: center;
    margin-bottom: 12px;

    .header-title {
      font-size: 16px;
      font-weight: 600;
      margin-left: 8px;
      color: #333;
    }

    .header-subtitle {
      margin-left: auto;
      font-size: 14px;
      color: #969799;
    }
  }

  .divider {
    height: 1px;
    background-color: #f5f5f5;
    margin: 12px 0;

    &.full-width {
      margin-left: -16px;
      margin-right: -16px;
    }
  }

  .section-title {
    display: flex;
    align-items: center;
    font-size: 15px;
    font-weight: 500;
    color: #333;
    margin: 5px 0 10px;
    width: 100%;
  }

  .info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .info-item {
    display: flex;
    flex-direction: column;
    &.total {
      grid-column: span 2;
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
      .info-label {
        font-size: 16px;
        font-weight: 600;
      }

      .info-value {
        font-size: 18px;
        font-weight: 600;
        color: #ee0a24;
      }
    }
  }

  .info-label {
    font-size: 13px;
    color: #969799;
    margin-bottom: 4px;
  }

  .info-value {
    font-size: 14px;
    color: #333;
    font-weight: 500;
  }
}
</style>
