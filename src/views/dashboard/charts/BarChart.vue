<template>
  <Bar :data="chartData" :options="chartOptions" />
</template>

<script>
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale)

export default {
  name: 'BarChart',
  components: { Bar },
  data() {
    return {
      chartData: {
        labels: ['جمعه', 'پنجشنبه', 'چهارشنبه', 'سه‌شنبه', 'دوشنبه', 'یکشنبه', 'شنبه'],
        datasets: [
          {
            label: 'ساعات کاری (ساعت)',
            data: [6, 7, 8, 5, 6, 4, 0],
            backgroundColor: '#4caf50',
          },
        ],
      },
      chartOptions: {
        responsive: false,
        maintainAspectRatio: false,
      },
    }
  },
}
</script>

<style scoped>
div {
  height: 400px;
}
</style>
