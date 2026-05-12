<script setup lang="ts">


import type { SkladCategoryForm } from "~/types/sklad.type";
const toast = useToast();

import { useSkladCategoryStore } from "~/stores/sklad/sklad.category.store";
const skladCategoryStore = useSkladCategoryStore();

const toggle = reactive({
  isOpen: false,
});
const state = reactive<SkladCategoryForm>({
  name: "",
  description: "",
});

const handleClose = () => {
  toggle.isOpen = false;
  state.name = "";
  state.description = "";
};
const addSkladCategory = () => {
  if (state.name) {
    skladCategoryStore.createSkladCategory(state);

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
  <div class="mb-10 flex justify-between items-center">
    <div class="text-lg font-bold">Kategoriyalar</div>
    <div>
      <UModal
        title="Yangi kategoriya qo'shish"
        @update:open="handleClose"
        :open="toggle.isOpen"
      >
        <UButton label="qo'shish" @click="toggle.isOpen = true" />

        <template #body>
          <form @submit.prevent="">
            <div>
              <UFormField label="Sklad kategoriyasi nomi" class="mb-4">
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
                  v-model="state.description"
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
  <TablesSkladCategory />
</template>
