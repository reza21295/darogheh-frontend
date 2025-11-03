// import axios from 'axios'

// const API_URL = 'http://localhost:8000/api' // 👈 آدرس سرور بک‌اند (بعداً تغییرش می‌دیم)

// export const register = async (data) => {
//   return axios.post(`${API_URL}/register`, data)
// }

// export const login = async (data) => {
//   return axios.post(`${API_URL}/login`, data)
// }



// services/auth.js
const API_BASE =  'https://api.example.com';

export const login = async (data) => {
  // data باید چیزی مثل { email: '...', password: '...' } باشد
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) {
    // می‌تونی خطاها را بسته به status تحلیل کنی
    const errText = await res.text().catch(() => '');
    throw new Error(errText || `HTTP error ${res.status}`);
  }

  const json = await res.json();
  return json; // فرض: { token: '...' , user: { ... } }
}

export const register = async (data) => {
  await new Promise(r => setTimeout(r, 500))
  return { status: 201, data: { message: 'ثبت‌نام موفق!' } }
}

