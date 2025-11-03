<template>
  <div class="charts-container container mt-4">
    <h3 class="text-center mb-4 text-success fw-bold">📊 نمودار فعالیت کاری</h3>

    <div class="row g-3">
      <!-- نمودار ماهانه -->
      <div class="col-md-6">
        <div class="card shadow-sm p-3">
          <h5 class="text-center text-primary">نمودار ماهانه</h5>
          <canvas ref="monthlyChart" height="150"></canvas>
        </div>
      </div>

      <!-- نمودار سالانه -->
      <div class="col-md-6">
        <div class="card shadow-sm p-3">
          <h5 class="text-center text-primary">نمودار سالانه</h5>
          <canvas ref="yearlyChart" height="150"></canvas>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Chart, registerables } from "chart.js"
import moment from "moment-jalaali"

Chart.register(...registerables)

export default {
  name: "BarChart",
  props: {
    workLogs: { type: Object, required: true }
  },
  mounted() {
    this.renderMonthlyChart()
    this.renderYearlyChart()
  },
  methods: {
    renderMonthlyChart() {
      const ctx = this.$refs.monthlyChart
      const currentMonth = moment().format("jYYYY/jMM")

      const days = Array.from({ length: 30 }, (_, i) => i + 1)
      const labels = days.map(d => `${d}`)
      const data = days.map(d => {
        const date = `${currentMonth}/${String(d).padStart(2, "0")}`
        return this.workLogs[date]?.minutes || 0
      })


      const maxY = Math.max(...data) + 500

      new Chart(ctx, {
        type: "bar",
        data: {
          labels: labels,
          datasets: [
            {
              label: "مجموع دقایق در روز",
              data: data,
              backgroundColor: "#28a74588",
              borderColor: "#28a745",
              borderWidth: 1.5
            }
          ]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { title: { display: true, text: "روزهای ماه" } },
            y: {
              beginAtZero: true,
              max: maxY,
              ticks: { stepSize: Math.ceil(maxY / 5) },
              title: { display: true, text: "دقیقه کار" }
            }
          }
        }
      })
    },

    renderYearlyChart() {
      const ctx = this.$refs.yearlyChart
      const currentYear = moment().format("jYYYY")

      const months = [
        "فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور",
        "مهر","آبان","آذر","دی","بهمن","اسفند"
      ]

      const data = months.map((_, i) => {
        const month = String(i + 1).padStart(2, "0")
        const total = Object.keys(this.workLogs)
          .filter(d => d.startsWith(`${currentYear}/${month}`))
          .reduce((sum, d) => sum + (this.workLogs[d]?.minutes || 0), 0)
        return total
      })

      const maxY = Math.max(...data) + 1500

      new Chart(ctx, {
        type: "line",
        data: {
          labels: months,
          datasets: [
            {
              label: "مجموع دقایق کاری در ماه",
              data: data,
              fill: false,
              borderColor: "#007bff",
              tension: 0.3,
              pointBackgroundColor: "#007bff",
              pointRadius: 4
            }
          ]
        },
        options: {
          responsive: true,
          plugins: { legend: { display: false } },
          scales: {
            x: { title: { display: true, text: "ماه‌های سال" } },
            y: {
              beginAtZero: true,
              max: maxY,
              ticks: { stepSize: Math.ceil(maxY / 5) },
              title: { display: true, text: "مجموع دقیقه" }
            }
          }
        }
      })
    }
  }
}
</script>

<style scoped>
.charts-container {
  direction: ltr;
}

.card {
  border-radius: 12px;
  height: 100%;
}

canvas {
  width: 100% !important;
}
</style>
