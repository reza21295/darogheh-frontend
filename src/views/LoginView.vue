<template>
  <div class="container">
    <div class="content">
      <div class="logo-box">
        <img src="@/assets/MorvaridBackground.png" alt="Morvarid Studio Logo" class="logo" />

        <p class="logo-text">استودیو فرهنگی هنری مروارید</p>
      </div>

      <div class="wrapper" ref="wrapper">
        <!-- ثبت نام -->
        <div class="form-wrapper sign-up">
          <form @submit.prevent="handleSignUp">
            <h2>ثبت‌نام</h2>


            <div class="input-group">
              <span class="input-icon"><i class="fa-solid fa-user"></i></span>
              <input v-model="username" type="text" required placeholder=" " />
              <label>نام کاربری</label>
            </div>


            <div class="input-group">
              <span class="input-icon"><i class="fa-solid fa-envelope"></i></span>
              <input v-model="email" type="email" required placeholder=" " />
              <label>ایمیل</label>
            </div>



            <div class="input-group">
              <span class="input-icon"><i class="fa-solid fa-phone"></i></span>
              <input
                v-model="phone"
                type="text"
                required
                maxlength="11"
                pattern="[0-9]*"
                placeholder=" "
              />
              <label>شماره تلفن</label>
            </div>


            <div class="input-group">
              <span class="input-icon"><i class="fa-solid fa-lock"></i></span>
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                required
                placeholder=" "
              />

              <label>رمز عبور</label>
              <span class="toggle-password" @click="togglePassword('password')">
                <i :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
              </span>
            </div>

            <div class="input-group">
              <span class="input-icon"><i class="fa-solid fa-lock"></i></span>
              <input
                v-model="confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                required
                placeholder=" "
              />
              <label>تکرار رمز عبور</label>
              <span class="toggle-password" @click="togglePassword('confirm')">
                <i :class="showConfirmPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
              </span>
            </div>

            <button type="submit" class="btn">ثبت‌نام</button>

            <div class="sign-link">
              <p>
                حساب داری؟
                <a href="#" class="signIn-link">ورود</a>
              </p>
            </div>
          </form>
        </div>

        <!-- ورود -->

        <div class="form-wrapper sign-in">
          <form @submit.prevent="handleLogin">
            <h2>ورود</h2>

            <div class="input-group">
              <span class="input-icon"><i class="fa-solid fa-user"></i></span>
              <input v-model="loginUsername" type="text" required placeholder=" " />
              <label>نام کاربری</label>
            </div>

            <div class="input-group">
              <span class="input-icon"><i class="fa-solid fa-lock"></i></span>
              <input
                v-model="loginPassword"
                :type="showLoginPassword ? 'text' : 'password'"
                required
                placeholder=" "
              />
              <label>رمز عبور</label>
              <span class="toggle-password" @click="togglePassword('login')">
                <i :class="showLoginPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"></i>
              </span>
            </div>

            <div class="auth-options">
              <div class="forgot-pass">
                <a href="#">فراموشی رمز عبور؟</a>
              </div>
              <div class="remember-me">
                <label>
                  <input type="checkbox" v-model="rememberMe" />
                  مرا به یاد داشته باش
                </label>
              </div>
            </div>

            <button type="submit" class="btn">ورود</button>

            <div class="sign-link">
              <p>
                حساب نداری؟
                <a href="#" class="signUp-link">ثبت‌نام</a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { login, register } from '../Service/authService'

export default {
  name: 'LoginView',
  data() {
    return {

      showPassword: false,
      showConfirmPassword: false,
      showLoginPassword: false,


      username: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      loginUsername: '',
      loginPassword: '',
      rememberMe: false,
    }
  },
  methods: {
    togglePassword(field) {
      if (field === 'password') this.showPassword = !this.showPassword
      else if (field === 'confirm') this.showConfirmPassword = !this.showConfirmPassword
      else if (field === 'login') this.showLoginPassword = !this.showLoginPassword
    },

    async handleLogin() {
      if (!this.loginUsername || !this.loginPassword) {
        alert('⚠️ لطفاً تمام فیلدها را پر کنید.')
        return
      }

      try {

        const response = await login({
          username: this.loginUsername,
          password: this.loginPassword,
        })


        if (response.status === 200) {
          alert('✅ ورود موفق!')
          localStorage.setItem('token', response.data.token)
          localStorage.setItem('user', JSON.stringify(response.data.user))

          this.$router.push('/dashboard')
        }
      } catch (error) {
        console.error(error)
        alert('❌ خطا در ورود: ' + (error.response?.data?.message || 'مشکلی پیش آمد'))
      }
    },

    async handleSignUp() {
      if (this.password !== this.confirmPassword) {
        alert('⚠️ رمز عبور و تکرار آن مطابقت ندارند.')
        return
      }

      if (!this.username || !this.email || !this.password) {
        alert('⚠️ لطفاً تمام فیلدها را پر کنید.')
        return
      }

      try {

        const response = await register({
          username: this.username,
          email: this.email,
          phone: this.phone,
          password: this.password,
        })

        if (response.status === 201 || response.status === 200) {
          alert('🎉 ثبت‌نام موفق!')
          console.log('ثبت‌نام شد:', response.data)
        }
      } catch (error) {
        console.error(error)
        alert('❌ خطا در ثبت‌نام. لطفاً بعداً دوباره تلاش کنید.')
      }
    },
  },

  mounted() {
    const wrapper = this.$refs.wrapper
    const signUpLink = wrapper.querySelector('.signUp-link')
    const signInLink = wrapper.querySelector('.signIn-link')

    signUpLink.addEventListener('click', (e) => {
      e.preventDefault()
      wrapper.classList.add('animate-signIn')
      wrapper.classList.remove('animate-signUp')
    })

    signInLink.addEventListener('click', (e) => {
      e.preventDefault()
      wrapper.classList.add('animate-signUp')
      wrapper.classList.remove('animate-signIn')
    })

    const scaleForm = () => {
      const baseWidth = 400
      const currentWidth = window.innerWidth
      const scale = Math.min(currentWidth / (baseWidth + 40), 1)
      wrapper.style.transform = `scale(${scale})`
      wrapper.style.transformOrigin = 'center'
    }

    scaleForm()
    window.addEventListener('resize', scaleForm)
  },
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: 'Vazirmatn', sans-serif;
  direction: rtl;

}

.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #1e88e5, #42a5f5);
  overflow: hidden;
  /*padding: 0px;*/
}

.content {

  display: flex;
  flex-direction: row-reverse;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  width: 100%;
  gap: 200px;
  padding: 0 40px;
}

.logo-box {
  flex: 1;
  text-align: center;
  animation: fadeInUp 0.8s ease both;
}
.logo {
  width: 300px;
  height: auto;
}

.logo-text {
  margin-top: -10px;
  font-size: 26px;
  color: #ffffff;
  font-weight: 1000;
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.3);
}


@media (max-height: 700px) {
  html, body {
    overflow: auto;
  }
}
@media (max-width: 900px) {
  .content {
    flex-direction: column;      /* لوگو بالا، فرم پایین */
    justify-content: center;
    align-items: center;
    /*gap: 0px;*/                   /* فاصله بین لوگو و فرم */
  }

  .logo-box {
    flex: none;
    margin-bottom: 10px;
  }

  .logo {
    width: 160px;                /* لوگو کوچکتر */
  }

  .logo-text {
    font-size: 18px;             /* متن کوچکتر */
  }

  .wrapper {
    flex: none;
    max-width: 90%;              /* فرم جمع‌تر بشه */
    height: 100px;
  }
}
.wrapper {
  position: relative;
  flex: 1;
  max-width: 350px;
  height: 550px;

  transition: transform 0.3s ease;
}

.form-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  min-height: 100%;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.3);
  transition: all 0.5s ease;
  overflow: hidden;
}

form {
  width: 100%;
  padding: 0 40px;
}

h2 {
  font-size: 28px;
  color: #444;
  text-align: center;
  margin-bottom: 30px;
}

.input-group {
  position: relative;
  width: 100%;
  margin: 25px 0;
}

.input-icon {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 20px;
  z-index: 2;
  color: #777;
}

.input-group input {
  width: 100%;
  height: 50px;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0 45px 0 45px;
  font-size: 16px;
  outline: none;
  background: #f9f9f9;
  transition: all 0.3s ease;
}

.input-group input:focus {
  border-color: #2196f3;
  background: #fff;
  box-shadow: 0 0 5px rgba(33, 150, 243, 0.3);
}

.input-group label {
  position: absolute;
  right: 45px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  font-size: 16px;
  pointer-events: none;
  transition: 0.3s;
  background: transparent;
  padding: 0 5px;
}

.input-group input:focus + label,
.input-group input:not(:placeholder-shown) + label {
  top: 0;
  font-size: 12px;
  background: #fff;
  color: #2196f3;
  z-index: 2;
}

.toggle-password {
  position: absolute;
  left: 15px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  font-size: 20px;
  z-index: 2;
  user-select: none;
  color: #777;
}

.auth-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 10px 0 20px;
  width: 100%;
}

.forgot-pass a {
  color: #e91e63;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.3s;
}

.forgot-pass a:hover {
  color: #c2185b;
  text-decoration: underline;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #555;
}

.remember-me input {
  accent-color: #2196f3;
  cursor: pointer;
  width: 16px;
  height: 16px;
}

.btn {
  width: 100%;
  height: 50px;
  background: linear-gradient(135deg, #1e88e5, #42a5f5);
  border: none;
  border-radius: 8px;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 10px;
  transition: all 0.3s ease;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.sign-link {
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
  color: #666;
}

.sign-link a {
  color: #e91e63;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.sign-link a:hover {
  color: #c2185b;
  text-decoration: underline;
}

/* انیمیشن فرم‌ها */
.wrapper.animate-signUp .form-wrapper.sign-in {
  transform: rotate(0deg);
  animation: animateRotate 0.7s ease-in-out forwards;
  animation-delay: 0.3s;
}

.wrapper.animate-signIn .form-wrapper.sign-in {
  animation: animateSignIn 1.5s ease-in-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes animateSignIn {
  0% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(-200px);
  }
  100% {
    transform: translateX(0) rotate(360deg);
  }
}

.wrapper .form-wrapper.sign-up {
  transform: rotate(0deg);
}

.wrapper.animate-signIn .form-wrapper.sign-up {
  animation: animateRotate 0.7s ease-in-out forwards;
  animation-delay: 0.3s;
}

@keyframes animateRotate {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0);
    z-index: 1;
  }
}

.wrapper.animate-signUp .form-wrapper.sign-up {
  animation: animateSignUp 1.5s ease-in-out forwards;
}

@keyframes animateSignUp {
  0% {
    transform: translateX(0);
    z-index: 1;
  }
  50% {
    transform: translateX(200px);
  }
  100% {
    transform: translateX(0) rotate(360deg);
  }
}
</style>
