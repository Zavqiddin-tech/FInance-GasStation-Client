import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type { Nachisleniya, NachisleniyaForm, DateByCalendar } from "~/types/type";


export const useNachisleniyaStore = defineStore("nachisleniya", {
	state: () => ({
		nachisleniya: [] as Nachisleniya[]
	}),

	actions: {
		async createNachisleniya(data: NachisleniyaForm, date: DateByCalendar) {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.post(`${url}/nachisleniya/create`, data, {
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
					this.nachisleniya = [res.data, ...this.nachisleniya]; 
					toast.add({
						title: "Nachisleniya",
						description: "Yozildi, hammasi ok"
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

		async allNachisleniyas() {
			const url = useUrlStore().url;
			const token = useCookie("financeToken");
			const toast = useToast();
			try {
				const res = await axios.get(`${url}/nachisleniya/all`, {
					headers: {
						Authorization: `Bearer ${token.value}`,
					},
				});
				this.nachisleniya = res.data;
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
