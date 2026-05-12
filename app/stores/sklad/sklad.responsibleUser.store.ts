import { defineStore } from "pinia";
import axios from "axios";

import { useUrlStore } from "../url";
import type {
  SkladResponsibleUser,
  SkladCategoryForm,
  SkladResponsibleUserForm,
  SkladHouse,
} from "~/types/sklad.type";
import { useSkladHouseStore } from "./sklad.house.store";

export const useResponsibleUserStore = defineStore("skladResponsibleUser", {
  state: () => ({
    skladResponsibleUsers: [] as SkladResponsibleUser[],
  }),

  actions: {
    async createResponsibleUser(data: SkladResponsibleUserForm) {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        const res = await axios.post(
          `${url}/sklad/create/responsible-user`,
          data,
          {
            headers: {
              Authorization: `Bearer ${token.value}`,
            },
          },
        );

        if (res.status === 200) {
          useSkladHouseStore().skladHouses =
            useSkladHouseStore().skladHouses.map((item) => {
              if (item._id === res.data._id) {
                return res.data;
              } else {
                return item;
              }
            });
          toast.add({
            title: "Javobgar shaxs yangilandi",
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

    async allSkladResponsibleUsers() {
      const url = useUrlStore().url;
      const token = useCookie("financeToken");
      const toast = useToast();
      try {
        const res = await axios.get(`${url}/sklad/all/responsible-users`, {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        });
        this.skladResponsibleUsers = res.data;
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
