import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type { Transaction, TransactionForm, DateByCalendar } from "~/types/type";

export const useTransactionStore = defineStore("transaction", {
	state: () => ({
		transactions: [] as Transaction[]
	}),

	actions: {
		async createTransaction(data: TransactionForm, date: DateByCalendar) {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.post(`${url}/transaction/create`, data, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
					params: {
						day: date.day,
						month: date.month,
						year: date.year
					}
				});

				if (res.status === 200) {
					this.transactions = [res.data, ...this.transactions]; 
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

		async allTransactions() {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.get(`${url}/transaction/all`, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});
				this.transactions = res.data;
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
