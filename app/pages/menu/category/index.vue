<script setup lang="ts">
useHead({
  title: "kategoriya",
});
definePageMeta({
  middleware: "check-user",
});

import { watch, onMounted } from "vue";
import type { Category, CategoryForm } from "~/types/type";
import type { SelectItem } from "@nuxt/ui";
const toast = useToast();

import { useCategoryStore } from "~/stores/data/category.store";
const categoryStore = useCategoryStore();

const toggle = reactive({
  isOpen: false,
});
const state = reactive<CategoryForm>({
  categoryName: "",
  status: 0,
  type: 2,
  inOrOut: 0,
  categoryID: "",
});
const status = ref<SelectItem[]>([
  {
    label: "oddiy",
    value: 0,
  },
  {
    label: "shartnomali",
    value: 1,
  },
]);
const type = ref<SelectItem[]>([
  {
    label: "----",
    value: 2,
  },
  {
    label: "ADM",
    value: 0,
  },
  {
    label: "NACH",
    value: 1,
  },
]);
const inOrOut = ref<SelectItem[]>([
  {
    label: "KIRIM",
    value: 0,
  },
  {
    label: "CHIQIM",
    value: 1,
  },
]);
const selectCategory = ref<SelectItem[]>([]);

const coverCategories = (data: Category[]) => {
  data.forEach((item) => {
    if (item.subCategories.length > 0) {
      selectCategory.value.push({ label: item.categoryName, value: item._id });
    }
  });
};

watch(() => state.status, (newValue)=> {
  if(newValue === 0) {
    state.categoryID = "";
  }
})

const handleClose = () => {
  toggle.isOpen = false;
  state.categoryName = "";
  state.status = 0;
  state.type = 2;
  state.inOrOut = 0;
  state.categoryID = "";
};
const addCategory = () => {
  if (state.categoryName) {
    categoryStore.createCategory(state);
    handleClose();
  } else {
    toast.add({
      title: "Barcha maydonlar to'ldirilishi kerak!",
      description: "Iltimos, kategoriya nomini kiriting.",
      color: "error",
    });
  }
};
onMounted(async () => {
  await categoryStore.getAllCategories();
  coverCategories(categoryStore.categories);
});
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
        <UButton
          label="qo'shish"
          @click="toggle.isOpen = true"
        />

        <template #body>
          <form @submit.prevent="">
            <!-- Username input -->
            <div class="flex justify-between">
              <UFormField label="Nomi">
                <UInput
                  v-model="state.categoryName"
                  placeholder="test"
                  type="text"
                  class="w-full mb-4"
                  required
                />
              </UFormField>
              <UFormField label="Status">
                <USelect
                  v-model="state.status"
                  :items="status"
                  class="w-48 mb-4"
                />
              </UFormField>
            </div>
            <div class="flex justify-between">
              <UFormField label="Type">
                <USelect v-model="state.type" :items="type" class="w-48 mb-4" />
              </UFormField>
              <UFormField label="KIRIM | CHIQIM">
                <USelect
                  v-model="state.inOrOut"
                  :items="inOrOut"
                  class="w-48 mb-4"
                />
              </UFormField>
            </div>
            <div v-if="state.status === 1">
              <UFormField label="kategoriya bilan bog'lash">
                <USelect
                  v-model="state.categoryID"
                  :items="selectCategory"
                  icon="ep:connection"
                  class="w-48 mb-4"
                />
              </UFormField>
            </div>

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
  <TablesCategoryTable />
</template>
