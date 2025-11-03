// تعریف مسیرها
import {createRouter, createWebHistory} from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue'),
  },
  // اگر خواستی صفحات دیگه مثل Home اضافه کنی:
  // {
  //   path: '/',
  //   name: 'Home',
  //   component: () => import('../views/HomeView.vue')
  // }


  // {
  //   path: '/dashboard',
  //   name: 'Dashboard',
  //   component: () => import('../views/DashboardLayout.vue'),
  //   meta: { requiresAuth: true }
  // }


  {
  path: '/dashboard',
  component: () => import('../views/DashboardLayout.vue')
}


]

// ایجاد و خروجی Router
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// router.beforeEach((to, from, next) => {
//   const token = localStorage.getItem('token')
//   if (to.meta.requiresAuth && !token) {
//     next('/login')
//   } else {
//     next()
//   }
// })

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else if (to.path === '/login' && token) {
    next('/dashboard')
  } else {
    next()
  }
})



export default router
