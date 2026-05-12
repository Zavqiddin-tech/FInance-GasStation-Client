import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "./url";
import type { User } from "~/types/type";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    users: [] as User[],
    user: {} as User
  }),

  actions: {
    async login(data: { userName: string; password: string }) {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        // Backend API'ga POST so'rov yuborish
        const res = await axios.post(`${url}/auth/user/login`, data);

        token.value = res.data.accessToken;
        navigateTo("/");
        toast.add({ title: "Tizimga kirdingiz",  icon: "ix:success-filled" });
      } catch (error: any) {
        const errorMessage = error.response.data?.message || "Xatolik yuz berdi"
				toast.add({
					title: "Tekshiring",
					description: errorMessage,
					color: "error",
          icon: "clarity:error-solid"
				});
      }
    },
    async checkUser() {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        // Backend API'ga POST so'rov yuborish
        const res = await axios.get(`${url}/auth/user/check-user`, {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        });
        this.user = {...res.data}
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || "Xatolik yuz berdi"
				toast.add({
					title: "Qayta kiring",
					description: errorMessage,
					color: "error",
          icon: "clarity:error-solid"
				});
        throw error
      }
    },
    async allUsers() {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        // Backend API'ga POST so'rov yuborish
        const res = await axios.get(`${url}/auth/user/all-users`, {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        });
        this.users = [...res.data]
      } catch (error: any) {
        const errorMessage = error.response?.data?.message || "Xatolik yuz berdi"
				toast.add({
					title: "Qayta kiring",
					description: errorMessage,
					color: "error",
          icon: "clarity:error-solid"
				});
        throw error
      }
    },
  },
});
