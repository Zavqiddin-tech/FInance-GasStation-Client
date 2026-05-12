import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type {
  SkladHouse,
  SkladHouseForm,
  SkladStock,
} from "~/types/sklad.type";

export const useSkladHouseStore = defineStore("skladHouse", {
  state: () => ({
    skladHouses: [] as SkladHouse[],
    oneHouse: {} as SkladHouse,
    oneHouseStocks: [] as SkladStock[]
  }),

  actions: {
    async createSkladHouse(data: SkladHouseForm) {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        const res = await axios.post(`${url}/sklad/create/house`, data, {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        });

        if (res.status === 200) {
          this.skladHouses = [...this.skladHouses, res.data];
          toast.add({
            title: "Yangi kategoriya qo'shildi",
          });
        }
      } catch (error: any) {
        const errorMessage =
          error.response.data?.message || "Xatolik yuz berdi";
        toast.add({
          title: "Tekshiring",
          description: errorMessage,
          color: "error",
          icon: "clarity:error-solid",
        });
      }
    },

    async allSkladHouses() {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        const res = await axios.get(`${url}/sklad/all/houses`, {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        });
        this.skladHouses = res.data;
      } catch (error: any) {
        const errorMessage =
          error.response.data?.message || "Xatolik yuz berdi";
        toast.add({
          title: "Tekshiring",
          description: errorMessage,
          color: "error",
          icon: "clarity:error-solid",
        });
      }
    },

    async oneSkladHouse(house_id: string) {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        const res = await axios.get(`${url}/sklad/one/house/${house_id}`, {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        });
        this.oneHouse = res.data.house;
        this.oneHouseStocks = res.data.stocks
      } catch (error: any) {
        const errorMessage =
          error.response.data?.message || "Xatolik yuz berdi";
        toast.add({
          title: "Tekshiring",
          description: errorMessage,
          color: "error",
          icon: "clarity:error-solid",
        });
      }
    },
  },
});
