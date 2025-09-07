import { create } from "zustand";

const useAuthStore = create((set) => ({
  user: { role: "admin" }, // временно для теста
  login: (role) => set({ user: { role } }),
  logout: () => set({ user: null }),
}));

export default useAuthStore;
