<!--<template>-->
<!--  <div class="work-desk container mt-4">-->
<!--    <h2 class="text-center text-success mb-4 fw-bold">🗓 میز کار</h2>-->

<!--    &lt;!&ndash; تقویم شمسی &ndash;&gt;-->
<!--    <div class="calendar card shadow-sm p-3 mb-4">-->
<!--      <h5 class="text-center text-primary mb-3">تقویم کاری</h5>-->
<!--      <VueJalaliCalendar @select="selectDate" />-->
<!--    </div>-->

<!--    &lt;!&ndash; فرم ثبت دقایق &ndash;&gt;-->
<!--    <div v-if="selectedDate" class="card shadow-sm p-3 mb-4">-->
<!--      <h5 class="text-center mb-3">-->
<!--        ثبت ساعت کاری برای تاریخ:-->
<!--        <span class="text-danger">{{ selectedDate }}</span>-->
<!--      </h5>-->

<!--      <form @submit.prevent="saveWork">-->
<!--        <div class="mb-3">-->
<!--          <label class="form-label">تعداد دقایق کار:</label>-->
<!--          <input type="number" v-model.number="minutes" class="form-control" min="1" required />-->
<!--        </div>-->

<!--        <div class="mb-3">-->
<!--          <label class="form-label">توضیحات:</label>-->
<!--          <textarea-->
<!--            v-model="description"-->
<!--            class="form-control"-->
<!--            rows="3"-->
<!--            placeholder="توضیح درباره کار امروز..."-->
<!--          ></textarea>-->
<!--        </div>-->

<!--        <button type="submit" class="btn btn-success w-100">ذخیره اطلاعات</button>-->
<!--      </form>-->
<!--    </div>-->

<!--    &lt;!&ndash; مجموع کل &ndash;&gt;-->
<!--    <div class="summary card shadow-sm p-3 mb-4 text-center">-->
<!--      <h5 class="mb-2 text-primary">مجموع دقایق کارکرد</h5>-->
<!--      <p class="fs-5 fw-bold text-success">{{ totalMinutes }} دقیقه</p>-->
<!--    </div>-->

<!--    &lt;!&ndash; نمودارها &ndash;&gt;-->
<!--    <BarChart :workLogs="workLogs" />-->
<!--  </div>-->
<!--</template>-->

<!--<script>-->
<!--import * as VueJalaliCalendar from 'vue3-jalali-calendar'-->
<!--import BarChart from './charts/BarChart.vue'-->
<!--import moment from 'moment-jalaali'-->

<!--export default {-->
<!--  name: 'WorkDesk',-->
<!--  components: {VueJalaliCalendar: VueJalaliCalendar.VueJalaliCalendar-->
<!--    , BarChart },-->
<!--  data() {-->
<!--    return {-->
<!--      selectedDate: null,-->
<!--      minutes: '',-->
<!--      description: '',-->
<!--      workLogs: {},-->
<!--    }-->
<!--  },-->
<!--  computed: {-->
<!--    totalMinutes() {-->
<!--      return Object.values(this.workLogs).reduce((sum, log) => sum + (log.minutes || 0), 0)-->
<!--    },-->
<!--  },-->
<!--  mounted() {-->
<!--    const saved = localStorage.getItem('workLogs')-->
<!--    if (saved) this.workLogs = JSON.parse(saved)-->
<!--  },-->
<!--  methods: {-->
<!--    selectDate(date) {-->
<!--      this.selectedDate = moment(date).format('jYYYY/jMM/jDD')-->
<!--      this.minutes = this.workLogs[this.selectedDate]?.minutes || ''-->
<!--      this.description = this.workLogs[this.selectedDate]?.description || ''-->
<!--    },-->
<!--    saveWork() {-->
<!--      if (!this.minutes) return alert('تعداد دقیقه را وارد کنید!')-->
<!--      this.workLogs[this.selectedDate] = {-->
<!--        minutes: this.minutes,-->
<!--        description: this.description,-->
<!--      }-->
<!--      localStorage.setItem('workLogs', JSON.stringify(this.workLogs))-->
<!--      alert('✅ اطلاعات با موفقیت ذخیره شد')-->
<!--      this.minutes = ''-->
<!--      this.description = ''-->
<!--    },-->
<!--  },-->
<!--}-->
<!--</script>-->

<!--<style scoped>-->

<!--.work-desk {-->
<!--  direction: rtl;-->
<!--  text-align: right;-->
<!--}-->
<!--.work-desk input,-->
<!--.work-desk select,-->
<!--.work-desk textarea,-->
<!--.work-desk label {-->
<!--  text-align: right;-->
<!--  direction: rtl;-->
<!--}-->
<!--.vue-jalali-calendar * {-->
<!--  direction: rtl !important;-->
<!--  text-align: right !important;-->
<!--}-->
<!--.work-desk h2,-->
<!--.work-desk h3 {-->
<!--  text-align: center;-->
<!--}-->
<!--</style>-->
<template>
  <div class="work-desk container mt-4">
    <h2 class="text-center text-success mb-4 fw-bold">🗓 میز کار</h2>

    <!-- تقویم انگلیسی -->
    <div class="calendar card shadow-sm p-3 mb-4" style="max-width: 320px; margin:auto;">
      <h5 class="text-center text-primary mb-3">تقویم کاری</h5>
      <input type="date" v-model="selectedDateGregorian" @change="onDateChange" class="form-control" />
      <p v-if="selectedDateJalali" class="text-center mt-2">
        معادل شمسی: <span class="fw-bold">{{ selectedDateJalali }}</span>
      </p>
    </div>

    <!-- فرم ثبت دقایق -->
    <div v-if="selectedDateGregorian" class="card shadow-sm p-3 mb-4">
      <h5 class="text-center mb-3">
        ثبت ساعت کاری برای تاریخ:
        <span class="text-danger">{{ selectedDateJalali }}</span>
      </h5>

      <form @submit.prevent="saveWork">
        <div class="mb-3">
          <label class="form-label">تعداد دقایق کار:</label>
          <input type="number" v-model.number="minutes" class="form-control" min="1" required />
        </div>

        <div class="mb-3">
          <label class="form-label">توضیحات:</label>
          <textarea
            v-model="description"
            class="form-control"
            rows="3"
            placeholder="توضیح درباره کار امروز..."
          ></textarea>
        </div>

        <button type="submit" class="btn btn-success w-100">ذخیره اطلاعات</button>
      </form>
    </div>

    <!-- مجموع کل -->
    <div class="summary card shadow-sm p-3 mb-4 text-center">
      <h5 class="mb-2 text-primary">مجموع دقایق کارکرد</h5>
      <p class="fs-5 fw-bold text-success">{{ totalMinutes }} دقیقه</p>
    </div>

    <!-- نمودارها -->
    <BarChart :workLogs="workLogs" />
  </div>
</template>

<script>
import BarChart from './charts/BarChart.vue'
import moment from 'moment-jalaali'

export default {
  name: 'WorkDesk',
  components: { BarChart },
  data() {
    return {
      selectedDateGregorian: '', // تاریخ میلادی
      selectedDateJalali: '',    // تاریخ شمسی معادل
      minutes: '',
      description: '',
      workLogs: {},
    }
  },
  computed: {
    totalMinutes() {
      return Object.values(this.workLogs).reduce((sum, log) => sum + (log.minutes || 0), 0)
    }
  },
  mounted() {
    const saved = localStorage.getItem('workLogs')
    if (saved) this.workLogs = JSON.parse(saved)
  },
  methods: {
    onDateChange() {
      // تبدیل میلادی به شمسی
      if (this.selectedDateGregorian) {
        this.selectedDateJalali = moment(this.selectedDateGregorian).format('jYYYY/jMM/jDD')
        // پر کردن فرم با مقادیر قبلی اگر موجود باشد
        this.minutes = this.workLogs[this.selectedDateJalali]?.minutes || ''
        this.description = this.workLogs[this.selectedDateJalali]?.description || ''
      } else {
        this.selectedDateJalali = ''
        this.minutes = ''
        this.description = ''
      }
    },
    saveWork() {
      if (!this.minutes) return alert('تعداد دقیقه را وارد کنید!')
      this.workLogs[this.selectedDateJalali] = {
        minutes: this.minutes,
        description: this.description
      }
      localStorage.setItem('workLogs', JSON.stringify(this.workLogs))
      alert('✅ اطلاعات با موفقیت ذخیره شد')
      this.minutes = ''
      this.description = ''
    }
  }
}
</script>

<style scoped>
.work-desk {
  direction: rtl;
  text-align: right;
}

.work-desk input,
.work-desk select,
.work-desk textarea,
.work-desk label {
  text-align: right;
  direction: rtl;
}

.work-desk h2,
.work-desk h3 {
  text-align: center;
}


.calendar {
  max-width: 120px;
  margin: auto;
}
</style>
