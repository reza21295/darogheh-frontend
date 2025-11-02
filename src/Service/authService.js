// import axios from 'axios'

// const API_URL = 'http://localhost:8000/api' // 👈 آدرس سرور بک‌اند (بعداً تغییرش می‌دیم)

// export const register = async (data) => {
//   return axios.post(`${API_URL}/register`, data)
// }

// export const login = async (data) => {
//   return axios.post(`${API_URL}/login`, data)
// }



export const login = async (data) => {
  // یه تاخیر مصنوعی (شبیه سرور واقعی)
  await new Promise(r => setTimeout(r, 500))

  // داده‌های تستی
  if (data.email === 'admin@test.com' && data.password === '1234') {
    return { data: { token: 'fake-token-123' } }
  } else {
    throw new Error('Invalid credentials')
  }
}

export const register = async (data) => {
  await new Promise(r => setTimeout(r, 500))
  return { status: 201, data: { message: 'ثبت‌نام موفق!' } }
}

