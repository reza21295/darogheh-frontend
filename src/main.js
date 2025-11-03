import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import '@fortawesome/fontawesome-free/css/all.min.css'
import Vue3PersianDatetimePicker from 'vue3-persian-datetime-picker'


const app = createApp(App)
app.component('DatePicker', Vue3PersianDatetimePicker)
app.use(createPinia())
app.use(router)
app.mount('#app')
