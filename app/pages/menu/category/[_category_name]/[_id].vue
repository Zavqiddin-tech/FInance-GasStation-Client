<script setup lang="ts">
useHead({
  title: "Ichki kategoriya",
});


import type { SubCategoryForm } from "~/types/type";
import type { SelectItem } from "@nuxt/ui";
const route = useRoute();
const toast = useToast();

import { useCategoryStore } from "~/stores/data/category.store";
const categoryStore = useCategoryStore();

const toggle = reactive({
  isOpen: false,
});
const state = reactive<SubCategoryForm>({
  name: "",
  nameTwo: "",
  comment: "",
});
const items = ref<SelectItem[]>([
  {
    label: "korxonalar",
    value: 0,
  },
  {
    label: "ishchilar",
    value: 1,
  },
  {
    label: "mijozlar",
    value: 2,
  },
]);

const category_id = route.params._id as string;

const handleClose = () => {
  toggle.isOpen = false;
  ((state.name = ""), (state.nameTwo = ""), (state.comment = ""));
};

const addCategory = () => {
  if (state.name) {
    categoryStore.createSubCategory(state, category_id);
    handleClose();
  } else {
    toast.add({
      title: "Barcha maydonlar to'ldirilishi kerak!",
      description: "Iltimos, kategoriya nomini kiriting.",
      color: "error",
    });
  }
};
</script>

<template>
  <div class="mb-10 flex justify-between items-center">
    <div class="text-lg font-bold">{{ route.params._category_name }}</div>
    <div>
      <UModal
        :title="`${route.params._category_name}ga tegishli kategoriya qo'shish`"
        @update:open="handleClose"
        :open="toggle.isOpen"
      >
        <UButton label="Open"  @click="toggle.isOpen = true" />

        <template #body>
          <form @submit.prevent="">
            <!-- Username input -->
            <UFormField label="nomi">
              <UInput
                v-model="state.name"
                placeholder="test"
                type="text"
                class="w-full mb-4"
                required
              />
            </UFormField>
            <UFormField label="qo'shimcha nomi">
              <UInput
                v-model="state.nameTwo"
                placeholder="testov"
                type="text"
                class="w-full mb-4"
                required
              />
            </UFormField>

            <UFormField label="izoh">
              <UInput
                v-model="state.comment"
                placeholder="ixtiyoriy"
                type="text"
                class="w-full mb-4"
                required
              />
            </UFormField>
            <!-- Submit button -->
            <UButton
              @click="addCategory()"
              class="w-full mt- inline-block"
            >
              saqlash
            </UButton>
          </form>
        </template>
      </UModal>
    </div>
  </div>
  <TablesSubCategoryTable />
</template>
