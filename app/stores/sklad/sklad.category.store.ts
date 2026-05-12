import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type { SkladCategory, SkladCategoryForm } from "~/types/sklad.type";

export const useSkladCategoryStore = defineStore("skladCategory", {
	state: () => ({
		skladCategories: [] as SkladCategory[]
	}),

	actions: {
		async createSkladCategory(data: SkladCategoryForm) {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.post(`${url}/sklad/create/category`, data, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});

				if (res.status === 200) {
					this.skladCategories = [res.data, ...this.skladCategories]; 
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

		async allSkladCategories() {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.get(`${url}/sklad/all/categories`, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});
				this.skladCategories = res.data;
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
