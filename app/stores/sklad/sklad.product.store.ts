import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type { SkladProduct, SkladProductForm } from "~/types/sklad.type";

export const useSkladProductStore = defineStore("skladProduct", {
	state: () => ({
		skladProducts: [] as SkladProduct[]
	}),

	actions: {
		async createSkladProduct(data: SkladProductForm) {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.post(`${url}/sklad/create/product`, data, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});

				if (res.status === 200) {
					this.skladProducts = [res.data, ...this.skladProducts]; 
					toast.add({
						title: "Yangi kategoriya qo'shildi",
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

		async allSkladProducts() {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.get(`${url}/sklad/all/products`, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});
				this.skladProducts = res.data;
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
