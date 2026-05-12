<script setup lang="ts">


import type { SkladHouseForm } from "~/types/sklad.type";
const toast = useToast();

import { useSkladHouseStore } from "~/stores/sklad/sklad.house.store";
const skladHouseStore = useSkladHouseStore();

const toggle = reactive({
  isOpen: false,
});
const state = reactive<SkladHouseForm>({
  name: "",
  comment: "",
});

const handleClose = () => {
  toggle.isOpen = false;
  state.name = "";
  state.comment = "";
};
const addSkladCategory = () => {
  if (state.name) {
    skladHouseStore.createSkladHouse(state);

    handleClose();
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
  <div class="mb-10 flex items-center gap-2">
    <TablesSkladHouse />
    <div>
      <UModal
        title="Yangi kategoriya qo'shish"
        @update:open="handleClose"
        :open="toggle.isOpen"
      >
        
      <UIcon name="solar:add-square-bold-duotone" class="text-4xl text-blue-300 cursor-pointer" @click="toggle.isOpen = true"/>

        <template #body>
          <form @submit.prevent="">
            <div>
              <UFormField label="Sklad Bo'limi nomi" class="mb-4">
                <UInput
                  v-model="state.name"
                  placeholder="nom kiriting"
                  type="text"
                  class="w-full mb-4"
                  required
                />
              </UFormField>
            </div>
            <div>
              <UFormField label="Qo'shimcha ma'lumot" class="mb-4">
                <UInput
                  v-model="state.comment"
                  placeholder="majburiy emas"
                  type="text"
                  class="w-full mb-4"
                />
              </UFormField>
            </div>
            <!-- Submit button -->
            <UButton @click="addSkladCategory()" class="w-full inline-block">
              saqlash
            </UButton>
          </form>
        </template>
      </UModal>
    </div>
  </div>
  
</template>
