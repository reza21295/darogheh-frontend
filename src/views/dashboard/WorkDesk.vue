<template>
  <div class="workdesk">
    <h2 class="text-center mb-4">میز کار</h2>

    <div class="row">
      <!-- تقویم -->
      <div class="col-md-6 mb-4">
        <div class="card p-3 shadow-sm">
          <h5 class="mb-3">تقویم کاری</h5>
          <vue-cal
            style="height: 400px"
            :time="false"
            :on-cell-click="dayClicked"
          />
        </div>
      </div>

      <!-- نمودار -->
      <div class="col-md-6 mb-4">
        <div class="card p-3 shadow-sm">
          <h5 class="mb-3">نمودار ساعت کاری</h5>
          <BarChart />
        </div>
      </div>
    </div>

    <!-- فرم اضافه ساعت کاری -->
    <div v-if="showForm" class="card p-3 mt-3 shadow-sm">
      <h5>ثبت ساعت کاری برای {{ selectedDay }}</h5>
      <form @submit.prevent="saveWorkHours">
        <div class="row">
          <div class="col-md-6 mb-3">
            <label>ساعت شروع:</label>
            <input type="time" v-model="startTime" class="form-control" />
          </div>
          <div class="col-md-6 mb-3">
            <label>ساعت پایان:</label>
            <input type="time" v-model="endTime" class="form-control" />
          </div>
        </div>
        <button class="btn btn-success">ذخیره</button>
      </form>
    </div>
  </div>
</template>

<script>
import VueCal from 'vue-cal'
import 'vue-cal/dist/vuecal.css'
import BarChart from './charts/BarChart.vue'

export default {
  name: 'WorkDesk',
  components: { VueCal, BarChart },
  data() {
    return {
      selectedDay: '',
      startTime: '',
      endTime: '',
      showForm: false,
    }
  },
  methods: {
    dayClicked(day) {
      this.selectedDay = day.date
      this.showForm = true
    },
    saveWorkHours() {
      alert(
        `ساعت کاری برای ${this.selectedDay} از ${this.startTime} تا ${this.endTime} ذخیره شد ✅`
      )
      this.showForm = false
    },
  },
}
</script>

<style>
.workdesk {
  direction: rtl;
  text-align: right;
}
</style>
