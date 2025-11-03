<template>
  <div class="dashboard-layout">
    <!-- دکمه باز و بسته کردن -->
    <button class="toggle-btn" @click="toggleSidebar" :class="{ 'toggle-collapsed': !sidebarOpen }">
      <span v-if="sidebarOpen">❯</span>
      <span v-else>❮</span>
    </button>

    <!-- سایدبار سمت راست -->
    <aside :class="['sidebar', { 'sidebar-closed': !sidebarOpen }]">
      <button @click="active = 'register'">فرم ثبت‌نام</button>
      <button @click="active = 'profile'">پروفایل</button>
      <button @click="active = 'work-desk'">میز کار</button>
      <button @click="logout">خروج</button>
    </aside>

    <!-- محتوای اصلی -->
    <main :class="['main-content', { expanded: !sidebarOpen }]">
      <RegisterForm v-if="active === 'register'" @submitted="goToProfile" />
      <UserProfile v-if="active === 'profile'" />
      <WorkDesk v-if="active === 'work-desk'"  />
    </main>
  </div>
</template>

<script>
import RegisterForm from './dashboard/RegisterForm.vue'
import UserProfile from './dashboard/UserProfile.vue'
import WorkDesk from './dashboard/WorkDesk.vue'

export default {
  name: 'DashboardLayout',
  components: { RegisterForm, UserProfile,WorkDesk },
  data() {
    return {
      active: 'register',
      sidebarOpen: true,
    }
  },
  methods: {
    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen
    },
    goToProfile() {
      this.active = 'profile'
    },
    logout() {
      localStorage.removeItem('token')
      this.$router.push('/login')
    },
  },
}
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  flex-direction: row-reverse;
  height: 100vh;
  overflow: hidden;
  background-color: #f6f7fb;
}


.toggle-btn {
  position: fixed;
  top: 10px;
  right: 130px;
  z-index: 1000;
  background: #00707d;
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: right 0.3s ease, background 0.3s ease;
}

.toggle-btn:hover {
  background: #22756d;
}

.toggle-btn.toggle-collapsed {
  right: 10px;
}

.toggle-btn.toggle-collapsed {
  right: 0;
}

.sidebar {
  width: 140px;
  background: #34929e;
  color: white;
  display: flex;
  flex-direction: column;
  padding: 40px 20px;
  transition: width 0.3s ease;
}
.sidebar-closed {
  width: 0;
  padding: 0;
  overflow: hidden;
}
.sidebar button {
  background: none;
  border: none;
  color: white;
  text-align: right;
  padding: 6px 10px;
  margin: 4px 0;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
}
.sidebar button:hover {
  background: rgba(255, 255, 255, 0.1);
}


.main-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  transition: all 0.3s ease;
}
.main-content.expanded {
  margin-right: 0;
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    height: 100%;
    z-index: 100;
    right: 0;
  }
  .toggle-btn {
    right: 0;
  }
}
</style>
