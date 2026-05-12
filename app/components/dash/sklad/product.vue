<script setup lang="ts">
import { onMounted } from "vue";
import type { SkladCategory, SkladProductForm } from "~/types/sklad.type";
import type { SelectItem } from "@nuxt/ui";
import { useSkladCategoryStore } from "~/stores/sklad/sklad.category.store";
import { useSkladProductStore } from "~/stores/sklad/sklad.product.store";
const skladProductStore = useSkladProductStore();
const skladCategoryStore = useSkladCategoryStore();


const skladCategory = ref<SelectItem[]>([]);
const skladProductUnit = ref<SelectItem[]>([
  { label: "dona", value: "dona" },
  { label: "kg", value: "kg" },
  { label: "litr", value: "litr" },
  { label: "metr", value: "metr" },
]);
const skladProductType = ref<SelectItem[]>([
  { label: "Material", value: 0 },
  { label: "Inventar", value: 1 },
]);
const coverCategories = (data: SkladCategory[]) => {
  data.forEach((item) => {
    if (item.name && item._id) {
      skladCategory.value.push({ label: item.name, value: item._id });
    }
  });
};

const toggle = reactive({
  isOpen: false,
});
const state = reactive<SkladProductForm>({
  name: "",
  skladCategoryID: "",
  unit: "",
  type: 0,
});

const handleClose = () => {
  toggle.isOpen = false;
  state.name = "";
  state.skladCategoryID = "";
  state.unit = "";
  state.type = 0;
};

const toast = useToast();
const addSkladProduct = () => {
  if (state.name && state.skladCategoryID) {
    skladProductStore.createSkladProduct(state)
    handleClose();
  } else {
    toast.add({
      title: "Barcha maydonlar to'ldirilishi kerak!",
      description: "Uy nomi va qavatini kiritish zarur",
      color: "error",
    });
  }
};

onMounted(async () => {
  await skladCategoryStore.allSkladCategories();
  coverCategories(skladCategoryStore.skladCategories);
});
</script>

<template>
  <div class="mb-10 flex justify-between items-center">
    <div class="text-lg font-bold">Mahsulotlar</div>
    <div>
      <UModal
        title="Mahsulot nomini qo'shish"
        @update:open="handleClose"
        :open="toggle.isOpen"
      >
        <UButton label="qo'shish" @click="toggle.isOpen = true" />

        <template #body>
          <form @submit.prevent="">
            <div class="flex justify-between">
              <div>
                <UFormField label="Mahsulot nomi" class="mb-4">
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
                <UFormField label="Qaysi kategoriyaga tegishli">
                  <USelect
                    v-model="state.skladCategoryID"
                    :items="skladCategory"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
            </div>
            <div class="flex justify-between">
              <div>
                <UFormField label="O'lchov birligi">
                  <USelect
                    v-model="state.unit"
                    :items="skladProductUnit"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
              <div>
                <UFormField label="Turi">
                  <USelect
                    v-model="state.type"
                    :items="skladProductType"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
            </div>

            <!-- Submit button -->
            <UButton @click="addSkladProduct()" class="w-full inline-block">
              saqlash
            </UButton>
          </form>
        </template>
      </UModal>
    </div>
  </div>
  <TablesSkladProduct />
</template>
