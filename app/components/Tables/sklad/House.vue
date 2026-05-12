<script setup lang="ts">
import { reactive, watch, onMounted } from "vue";
import type { SelectItem } from "@nuxt/ui";
import type { User } from "~/types/type";
import type { SkladResponsibleUserForm } from "~/types/sklad.type";
import { useSkladHouseStore } from "~/stores/sklad/sklad.house.store";
import { useResponsibleUserStore } from "~/stores/sklad/sklad.responsibleUser.store";
import { useAuthStore } from "~/stores/auth";
const skladHouseStore = useSkladHouseStore();
const responsibleUserStore = useResponsibleUserStore();
const authStore = useAuthStore();

const selectUsers = ref<SelectItem[]>([]);
const coverUsers = (data: User[]) => {
  data.forEach((item) => {
    selectUsers.value.push({
      label: `${item.fName} ${item.lName}`,
      value: item._id,
    });
  });
};

const toggle = reactive({
  isOpen: false,
});
const state = reactive<SkladResponsibleUserForm>({
  responsibleUserID: "",
  comment: "",
  skladHouseID: "",
});

const handleClose = () => {
  ((toggle.isOpen = false),
    (state.responsibleUserID = ""),
    (state.comment = ""));
};
const openModal = (_id: string) => {
  ((toggle.isOpen = true), (state.skladHouseID = _id));
};

watch(
  () => toggle.isOpen,
  (newToggle) => {
    if (!newToggle) {
      state.skladHouseID = "";
    }
  },
);

const changeResponsible = () => {
  responsibleUserStore.createResponsibleUser(state);
  handleClose()
};

onMounted(async () => {
  await skladHouseStore.allSkladHouses();
  await authStore.allUsers();
  coverUsers(authStore.users);
});
</script>

<template>
  <div
    v-if="
      Array.isArray(skladHouseStore.skladHouses) &&
      skladHouseStore.skladHouses.length > 0
    "
  >
    <div class="flex gap-10 flex-wrap">
      <div v-for="(house, index) in skladHouseStore.skladHouses">
        <div
          class="w-80 p-5 bg-indigo-500 text-white rounded-3xl shadow-lg shadow-slate-400 dark:bg-slate-600 dark:shadow-slate-700"
        >
          <div class="flex items-center justify-between">
            <div class="w-12 h-12 flex justify-center items-center rounded-xl">
              <UIcon name="glyphs:map-signs-duo" class="text-white text-5xl" />
            </div>
            <span class="px-3 bg-sky-500 rounded-lg">{{
              house.totalSum.toLocaleString()
            }}</span>
          </div>
          <div class="pt-5">
            <div class="text-sm cursor-pointer hover:underline" @click="openModal(house._id)">Javobgar</div>
            <div v-if="house.responsibleUserID?.fName" class="pt-1 flex items-center gap-1">
              <UIcon name="iconamoon:certificate-badge-light" class="text-3xl text-sky-400"/>
              <span
                >{{ house.responsibleUserID.fName }}
                {{ house.responsibleUserID.lName }}</span
              >
            </div>
            <div v-else class="pt-1 flex items-center gap-1">
              <UIcon name="solar:shield-warning-bold" class="text-3xl text-yellow-400"/>
            </div>
          </div>
          <div class="pt-3 flex justify-between items-center">
            <div class="text-2xl font-bold">{{ house.name }}</div>
            <div>
              <nuxt-link :to="`/sklad/${house._id}`">
                <UButton
                  class="bg-white text-slate-600 hover:bg-white/80"
                  icon="famicons:link"
                >
                  kirish</UButton
                >
              </nuxt-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div>
    <UModal
      title="Javobgar shaxs biriktirish"
      @update:open="handleClose"
      :open="toggle.isOpen"
    >
      <template #body>
        <form @submit.prevent="">
          <div>
            <UFormField label="Javobgar shaxsni belgilang">
              <USelect
                v-model="state.responsibleUserID"
                :items="selectUsers"
                class="w-48 mb-4"
              />
            </UFormField>
          </div>
          <div>
            <UFormField label="izoh ">
              <UTextarea
                v-model="state.comment"
                placeholder="ixtiyoriy"
                class="w-full mb-4"
                required
              />
            </UFormField>
          </div>

          <!-- Submit button -->
          <UButton @click="changeResponsible()" class="w-full inline-block">
            saqlash
          </UButton>
        </form>
      </template>
    </UModal>
  </div>
</template>
