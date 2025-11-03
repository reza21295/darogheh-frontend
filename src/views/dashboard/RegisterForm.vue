<template>
  <div class="register-form">
    <h2>فرم ثبت‌نام</h2>
    <form @submit.prevent="submitForm">
      <label>نام:</label>
      <input v-model="form.firstName" required />

      <label>نام خانوادگی:</label>
      <input v-model="form.lastName" required />

      <label>ایمیل:</label>
      <input type="email" v-model="form.email" required />

      <label class="form-label">تاریخ تولد:</label>
      <DatePicker
        v-model="form.birthDate"
        format="jYYYY/jMM/jDD"
        display-format="jYYYY/jMM/jDD"
        placeholder="تاریخ تولد خود را انتخاب کنید"
        class="form-control"
      />

      <label>جنسیت:</label>
      <select v-model="form.gender">
        <option disabled value="">انتخاب کنید</option>
        <option value="male">مرد</option>
        <option value="female">زن</option>
      </select>

      <label>درجه تحصیلی:</label>
      <select v-model="form.education">
        <option disabled value="">انتخاب کنید</option>
        <option value="diploma">دیپلم</option>
        <option value="associate">فوق دیپلم (کاردانی)</option>
        <option value="bachelor">کارشناسی</option>
        <option value="master">کارشناسی ارشد</option>
        <option value="phd">دکترا</option>
      </select>

      <label>وضعیت تحصیلی:</label>
      <select v-model="form.studyStatus">
        <option disabled value="">انتخاب کنید</option>
        <option value="studying">در حال تحصیل</option>
        <option value="withdrawn">انصراف داده</option>
        <option value="graduated">فارغ‌التحصیل</option>
      </select>

      <label class="form-label">وضعیت سربازی:</label>
      <select v-model="form.militaryStatus" class="form-select">
        <option disabled value="">انتخاب وضعیت...</option>
        <option value="female">ویژه بانوان-معاف از خدمت سربازی</option>
        <option value="female">مشمول</option>
        <option value="notgone">دارای معافیت تحصیلی</option>
        <option value="exempted">معاف</option>
        <option value="done">پایان خدمت</option>
      </select>


      <label>وضعیت تأهل:</label>
      <select v-model="form.maritalStatus">
        <option disabled value="">انتخاب کنید</option>
        <option value="single">مجرد</option>
        <option value="married">متأهل</option>
      </select>

      <label>حرفه و تخصص:</label>
      <input v-model="form.profession" />

      <label>زبان خارجی:</label>
      <input v-model="form.language" />

      <label>رزومه (PDF):</label>
      <input type="file" @change="handleResume" accept=".pdf" />

      <label>عکس پروفایل:</label>
      <input type="file" @change="handleProfilePic" accept="image/*" />

      <label>نام مخاطب اضطراری:</label>
      <input v-model="form.emergencyName" />

      <label>شماره تماس مخاطب اضطراری:</label>
      <input v-model="form.emergencyPhone" />

      <button type="submit">ذخیره اطلاعات</button>
    </form>
  </div>
</template>

<script>
export default {
  emits: ['submitted'],
  data() {
    return {
      form: {
        firstName: '',
        lastName: '',
        email: '',
        birthDate:'',
        gender: '',
        education: '',
        studyStatus: '',
        militaryStatus:'',
        maritalStatus: '',
        profession: '',
        language: '',
        emergencyName: '',
        emergencyPhone: '',
        resume: null,
        profilePic: null,
      },
    }
  },
  methods: {
    handleResume(e) {
      this.form.resume = e.target.files[0]
    },
    handleProfilePic(e) {
      this.form.profilePic = e.target.files[0]
    },
    submitForm() {
      localStorage.setItem('userProfile', JSON.stringify(this.form))
      alert('اطلاعات با موفقیت ذخیره شد ✅')
      this.$emit('submitted')
    },
  },
}
</script>

<style scoped>
.register-form {
  max-width: 600px;
  margin: auto;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  min-height: 100vh; /* فرم تا آخر صفحه */
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.register-form h2 {
  text-align: center;
  margin: 12px 0 22px;
  color: #18d0e3;
  font-size: 22px;
  font-weight: 700;
}

.register-form form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  direction: rtl; /* همه راست‌چین */
  text-align: right;
}

.register-form input,
.register-form select {
  padding: 6px 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

button {
  margin-top: 10px;
  background: #18d0e3;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
