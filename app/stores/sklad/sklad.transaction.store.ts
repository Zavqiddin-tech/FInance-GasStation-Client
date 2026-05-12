import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type { DateByCalendar } from "~/types/type";
import type { SkladTransaction } from "~/types/sklad.type";

export const useSkladTransactionStore = defineStore("skladSkladTransaction", {
	state: () => ({
		skladTransactions: [] as SkladTransaction[]
	}),

	actions: {
		async createSkladTransaction(data: FormData, date: DateByCalendar) {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.post(`${url}/sklad/create/transaction`, data, {
					headers: {
						Authorization: `Bearer ${token.value}`,
						"Content-Type": "multipart/form-data", 
					},
					params: {
						day: date.day,
						month: date.month,
						year: date.year
					}
				});

				if (res.status === 200) {
					this.skladTransactions = [res.data, ...this.skladTransactions]; 
					toast.add({
						title: "Tranzaksiya",
						description: "bajarildi, hammasi ok"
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

		async allSkladTransactions() {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.get(`${url}/sklad/all/transactions`, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});
				console.log(res.data);
				this.skladTransactions = res.data;
				this.skladTransactions = this.skladTransactions.reverse()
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
