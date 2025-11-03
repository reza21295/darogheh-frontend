<template>
  <div class="profile">
    <h2>پروفایل کاربر</h2>
    <div v-if="user">
      <p><b>نام:</b> {{ user.firstName }} {{ user.lastName }}</p>
      <p><b>ایمیل:</b> {{ user.email }}</p>
      <p><b>جنسیت:</b> {{ user.gender }}</p>
      <p><b>درجه تحصیلی:</b> {{ user.education }}</p>
      <p><b>وضعیت تحصیلی:</b> {{ user.studyStatus }}</p>
      <p><b>وضعیت تأهل:</b> {{ user.maritalStatus }}</p>
      <p><b>حرفه:</b> {{ user.profession }}</p>
      <p><b>زبان خارجی:</b> {{ user.language }}</p>
      <p><b>مخاطب اضطراری:</b> {{ user.emergencyName }} ({{ user.emergencyPhone }})</p>

      <div v-if="user.profilePic">
        <b>عکس پروفایل:</b>
        <img
          :src="previewProfile"
          alt="Profile"
          class="profile-pic"
        />
      </div>
    </div>
    <div v-else>
      <p>هنوز اطلاعات ثبت نشده است.</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      user: null,
      previewProfile: null,
    }
  },
  mounted() {
    const saved = localStorage.getItem('userProfile')
    if (saved) {
      this.user = JSON.parse(saved)
      if (this.user.profilePic) {
        this.previewProfile = URL.createObjectURL(this.user.profilePic)
      }
    }
  },
}
</script>

<style scoped>
.profile {
  max-width: 600px;
  margin: auto;
  background: white;
  padding: 25px 30px;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}
.profile h2 {
  text-align: center;
  color: #18d0e3;
  margin-bottom: 20px;
}
.profile-pic {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  margin-top: 10px;
}
</style>
