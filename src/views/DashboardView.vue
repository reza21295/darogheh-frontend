<template>
  <div class="dashboard">
    <h1>🎉 خوش اومدی {{ user?.name || 'کاربر' }}</h1>
    <p>تو با موفقیت وارد شدی!</p>

    <button @click="logout" class="logout-btn">خروج</button>
  </div>
</template>

<script>
export default {
  name: 'DashboardView',
  data() {
    return {
      user: null,
    }
  },
  mounted() {
    // اگر اطلاعات کاربر تو localStorage ذخیره شده، اینجا بخونش
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      this.user = JSON.parse(storedUser)
    }
  },
  methods: {
    logout() {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      this.$router.push('/login')
    },
  },
}
</script>

<style scoped>
.dashboard {
  text-align: center;
  margin-top: 100px;
  color: #333;
}
.logout-btn {
  margin-top: 30px;
  padding: 10px 25px;
  background-color: #e91e63;
  color: #fff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
}
.logout-btn:hover {
  background-color: #c2185b;
}
</style>

