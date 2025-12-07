import { create } from "zustand";

const useAuthStore = create((set) => ({
  token: localStorage.getItem("token") || null,
  role: localStorage.getItem("role") || null,
  email: localStorage.getItem("email") || null,
  id: localStorage.getItem("id") || null,

  login: (token, user) => {
    // user = { id, email, role }
    localStorage.setItem("token", token);
    localStorage.setItem("role", user.role);
    localStorage.setItem("email", user.email);
    localStorage.setItem("id", user.id);

    set({
      token,
      role: user.role,
      email: user.email,
      id: user.id
    });
  },

  logout: () => {
    localStorage.clear();
    set({ token: null, role: null, email: null, id: null });
  }
}));

export default useAuthStore;
