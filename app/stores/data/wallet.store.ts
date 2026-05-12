import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type { Wallet } from "~/types/type";

export const useWalletStore = defineStore("wallet", {
  state: () => ({
		wallets: [] as Wallet[]
	}),

  actions: {
		// Hamyon yaratish funksiyasi
    async createWallet(data: { walletName: string, color: string }) {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        // Backend API'ga POST so'rov yuborish
        const res = await axios.post(`${url}/wallet/create`, data, {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        });

        if (res.status === 200) {
          this.wallets.push(res.data); // Yangi hamyonni wallets massiviga qo'shish
          toast.add({
            title: "Muvaffaqiyatli",
            description: "hamyon yaratildi",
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

		// Hamyonlarni get qilib olish
    async allWallets() {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        const res = await axios.get(`${url}/wallet/all`, {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        });
        this.wallets = res.data;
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
