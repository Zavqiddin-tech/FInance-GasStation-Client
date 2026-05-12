import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type { Home, HomeForm } from "~/types/type";

export const useHomeStore = defineStore("home", {
	state: () => ({
		homes: [] as Home[]
	}),

	actions: {
		async createHome(data: HomeForm) {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.post(`${url}/home/create`, data, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});

				if (res.status === 200) {
					this.homes.push(res.data); 
					toast.add({
						title: "Uy qo'shildi",
					});
				}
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

		async allHomes() {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.get(`${url}/home/all`, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});
				this.homes = res.data;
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
	},
});
