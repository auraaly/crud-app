import axios from "axios";

// ===============================
// 🔹 Ganti URL sesuai folder server kamu
// ===============================
const API_URL = "http://localhost/crud-app/server/api.php";

// 🔹 Buat instance axios
const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// ===============================
// 🔹 Interceptor: kirim token otomatis
// ===============================
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* =============================
   🔹 LOGIN
============================= */
export const login = async (username, password) => {
  try {
    const res = await api.post("?action=login", { username, password });
    if (res.data.token) {
      localStorage.setItem("token", res.data.token);
      console.log("✅ Login berhasil, token disimpan");
    }
    return res.data;
  } catch (err) {
    console.error("❌ Login error:", err.response?.data || err.message);
    throw err;
  }
};

/* =============================
   🔹 REGISTER
============================= */
export const register = async (username, password) => {
  try {
    const res = await api.post("?action=register", { username, password });
    return res.data;
  } catch (err) {
    console.error("❌ Register error:", err.response?.data || err.message);
    throw err;
  }
};

/* =============================
   🔹 LOGOUT
============================= */
export const logout = () => {
  localStorage.removeItem("token");
  console.log("🚪 Logout berhasil, token dihapus");
};

/* =============================
   🔹 CRUD DATA
============================= */
export const getUsers = async () => {
  try {
    const res = await api.get("?action=read");
    console.log("📦 Data diterima:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ Gagal get data:", err.response?.data || err.message);
    throw err;
  }
};

export const addUser = async (data) => {
  try {
    const res = await api.post("?action=add", data);
    console.log("🟢 Tambah data sukses:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ Gagal tambah data:", err.response?.data || err.message);
    throw err;
  }
};

export const updateUser = async (id, data) => {
  try {
    const res = await api.put(`?action=update&id_api=${id}`, data);
    console.log("🟡 Update data sukses:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ Gagal update data:", err.response?.data || err.message);
    throw err;
  }
};

export const deleteUser = async (id) => {
  try {
    const res = await api.delete(`?action=delete&id_api=${id}`);
    console.log("🔴 Hapus data sukses:", res.data);
    return res.data;
  } catch (err) {
    console.error("❌ Gagal hapus data:", err.response?.data || err.message);
    throw err;
  }
};
