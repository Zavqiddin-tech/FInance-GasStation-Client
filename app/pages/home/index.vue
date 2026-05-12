<script setup lang="ts">
useHead({
  title: "Hamyon",
});
definePageMeta({
  middleware: "check-user",
});

import type { HomeForm } from "~/types/type";
import type { SelectItem } from "@nuxt/ui";
const toast = useToast();

import { useHomeStore } from "~/stores/data/home.store";
const homeStore = useHomeStore();

const selectFloor = ref<SelectItem[]>([
  {
    label: "1-qavat",
    value: 1,
  },
  {
    label: "2-qavat",
    value: 2,
  },
  {
    label: "3-qavat",
    value: 3,
  },
  {
    label: "4-qavat",
    value: 4,
  },
  {
    label: "5-qavat",
    value: 5,
  },
]);

const toggle = reactive({
  isOpen: false,
});
const state = reactive<HomeForm>({
  homeName: "",
  floor: 0,
  rooms: 0,
  area: 0,
  comment: "",
});

const handleClose = ()=> {
  toggle.isOpen = false
  state.homeName = ""
  state.floor = 0
  state.area = 0
  state.comment = ""

}
const addHome = () => {
  if (state.homeName && state.floor && state.rooms) {
    homeStore.createHome(state);

    handleClose()
  } else {
    toast.add({
      title: "Barcha maydonlar to'ldirilishi kerak!",
      description: "Uy nomi va qavatini kiritish zarur",
      color: "error",
    });
  }
};
</script>

<template>
  <div class="mb-10 flex justify-between items-center">
    <div class="text-lg font-bold">Uylar</div>
    <div>
      <UModal
        title="Yangi hamyon qo'shish"
        @update:open="toggle.isOpen = $event"
        :open="toggle.isOpen"
      >
        <UButton
          label="qo'shish"
          @click="toggle.isOpen = true"
        />

        <template #body>
          <form @submit.prevent="">
            <div class="flex justify-between">
              <div>
                <UFormField label="Uy raqami">
                  <UInput
                    v-model="state.homeName"
                    placeholder="1-uy"
                    type="text"
                    class="w-full mb-4"
                    required
                  />
                </UFormField>
              </div>
              <div>
                <UFormField label="qavatni tanlang">
                  <USelect
                    v-model="state.floor"
                    :items="selectFloor"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
            </div>
            <div class="flex justify-between">
              <div class="w-5/12">
                <UFormField label="maydoni">
                  <UInput
                    v-model="state.area"
                    placeholder="1-uy"
                    type="number"
                    class="w-full mb-4"
                    required
                  />
                </UFormField>
              </div>
              <div class="w-5/12">
                <UFormField label="xonalar soni">
                  <UInput
                    v-model="state.rooms"
                    placeholder="1-uy"
                    type="number"
                    class="w-full mb-4"
                    required
                  />
                </UFormField>
              </div>
            </div>
            <UFormField label="izoh ">
                  <UTextarea
                    v-model="state.comment"
                    placeholder="Zamonaviy, hamma narsa bilan jihozlangan"
                    class="w-full mb-4"
                    required
                  />
                </UFormField>

            <!-- Submit button -->
            <UButton @click="addHome()" class="w-full inline-block ">
              saqlash
            </UButton>
          </form>
        </template>
      </UModal>
    </div>
  </div>
  <TablesHomeTable />
</template>
