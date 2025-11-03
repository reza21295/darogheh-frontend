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
import RegisterForm from './Dashboard/RegisterForm.vue'
import UserProfile from './Dashboard/UserProfile.vue'
import WorkDesk from './Dashboard/WorkDesk.vue'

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
  flex-direction: row-reverse; /* سایدبار سمت راست */
  height: 100vh;
  overflow: hidden;
  background-color: #f6f7fb;
}

/* دکمه باز و بسته کردن سایدبار */
.toggle-btn {
  position: fixed;
  top: 10px;            /* کمی بالاتر رفت */
  right: 130px;         /* کنار سایدبار */
  z-index: 1000;
  background: linear-gradient(135deg, #1c64a1, #00569a);
;  /* رنگ کمی روشن‌تر برای دیده شدن */
  color: white;
  border: none;
  border-radius: 50%;   /* دکمه گرد شد */
  width: 32px;          /* کوچیک‌تر */
  height: 32px;
  font-size: 14px;      /* فلش کوچیک‌تر */
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: right 0.3s ease, background 0.3s ease;
}

.toggle-btn:hover {
  background: linear-gradient(135deg, #1e88e5, #42a5f5);

}

/* وقتی سایدبار بسته میشه */
.toggle-btn.toggle-collapsed {
  right: 10px; /* میاد کنار صفحه */
}


/* وقتی سایدبار بسته میشه */
.toggle-btn.toggle-collapsed {
  right: 0;
}

/* سایدبار */
.sidebar {
  width: 140px;
  background: linear-gradient(135deg, #1e88e5, #42a5f5);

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

/* دکمه‌های داخل سایدبار */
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

/* محتوای اصلی */
.main-content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  transition: all 0.3s ease;
}
.main-content.expanded {
  margin-right: 0;
}

/* ریسپانسیو */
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
