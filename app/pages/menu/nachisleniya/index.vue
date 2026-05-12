<script setup lang="ts">
useHead({
  title: "Nachisleniya",
});
definePageMeta({
  middleware: "check-user",
});

import { CalendarDate } from "@internationalized/date";
import type { Category, NachisleniyaForm, } from "~/types/type";
import type { SelectItem } from "@nuxt/ui";
const toast = useToast();

// Stores
import { useNachisleniyaStore } from "~/stores/data/nachisleniya.store"
import { useCategoryStore } from "~/stores/data/category.store";
const nachisleniyaStore = useNachisleniyaStore();
const categoryStore = useCategoryStore();

const state = reactive<NachisleniyaForm>({
  amount: 0,
  comment: "",
  categoryID: "",
  subCategoryID: "",
});
const toggle = reactive({
  isOpen: false,
});
const months: string[] = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentyabr",
  "oktyabr",
  "noyabr",
  "dekabr",
];


const selectCategory = ref<SelectItem[]>([]);
const selectSubCategory = ref<SelectItem[]>([]);

/* CalendarDATE */
const day = ref(new Date().getDate());
const month = ref(new Date().getMonth());
const year = ref(new Date().getFullYear());
const calendarValue = shallowRef(
  new CalendarDate(year.value, month.value + 1, day.value),
);
const coverCategories = (data: Category[]) => {
  console.log(data);
  data.forEach((item) => {
    if (item.type === 1 && item.subCategories.length > 0) {
      selectCategory.value.push({ label: item.categoryName, value: item._id });
    }
  });
};

watch(
  () => calendarValue.value.day,
  (newDay) => {
    if (newDay) day.value = newDay;
  },
);
watch(
  () => calendarValue.value.month,
  (newMonth) => {
    if (newMonth) month.value = newMonth;
  },
);
watch(
  () => calendarValue.value.year,
  (newYear) => {
    if (newYear) year.value = newYear;
  },
);
watch(
  () => state.categoryID,
  (newID) => {
    ((state.subCategoryID = ""), (selectSubCategory.value = []));

    const found = categoryStore.categories.find((item) => item._id == newID);

    if (
      found &&
      Array.isArray(found.subCategories) &&
      found.subCategories.length > 0
    ) {
      selectSubCategory.value = found.subCategories.map((elem) => ({
        label: elem.name + " " + elem.nameTwo,
        value: elem._id,
      }));
    } else {
      selectSubCategory.value = [
        { label: "hech narsa topilmadi", value: null },
      ];
    }
  },
);

const handleClose = () => {
  toggle.isOpen = false;
  state.amount = 0;
  state.comment = "";
  state.categoryID = "";
  state.subCategoryID = "";
  state.comment = ""
  day.value = new Date().getDate();
  month.value = new Date().getMonth() + 1;
  year.value = new Date().getFullYear();
};

const addTransaction = () => {
  const dateByCalendar = {
    day: calendarValue.value.day,
    month: calendarValue.value.month,
    year: calendarValue.value.year,
  };
  if (state.amount && state.categoryID && state.subCategoryID) {
    nachisleniyaStore.createNachisleniya(state, dateByCalendar);
    handleClose();
  } else {
    toast.add({
      title: "Tekshiring",
      description: "Iltimos, maydoonlarni to'ldiring",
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
    <div class="text-lg font-bold">Nachisleniya</div>

    <div>
      <UModal
        title="Nachisleniya yozish"
        @update:open="handleClose"
        :open="toggle.isOpen"
      >
        <UButton
          label="kiritish"
          @click="toggle.isOpen = true"
        />

        <template #body>
          <form @submit.prevent="">
            <div>
              <UFormField label="summa">
                <UInputNumber
                  v-model="state.amount"
                  :increment="false"
                  :decrement="false"
                  class="w-48 mb-4"
                />
              </UFormField>
            </div>
            <!-- Category -->
            <div class="flex justify-between">
              <div>
                <UFormField label="Kategoriya">
                  <USelect
                    v-model="state.categoryID"
                    :items="selectCategory"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
              <div>
                <UFormField label="Subkategoriya">
                  <USelect
                    v-model="state.subCategoryID"
                    :items="selectSubCategory"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
            </div>

            <UFormField label="izoh ">
              <UTextarea
                v-model="state.comment"
                placeholder="ixtiyoriy"
                class="w-full mb-4"
                required
              />
            </UFormField>

            <div class="flex justify-center items-center gap-5">
              <UPopover>
                <UButton
                  label="Sanani tanlang"
                  icon="lets-icons:date-fill"
                  color="warning"
                  variant="outline"
                />

                <template #content>
                  <UCalendar class="w-75" v-model="calendarValue" />
                </template>
              </UPopover>
              <div>
                {{ calendarValue.day }}-{{ months[calendarValue.month - 1] }} /
                {{ calendarValue.year }}
              </div>
            </div>

            <!-- Submit button -->
            <UButton
              @click="addTransaction()"
              class="w-full mt-5 inline-block"
            >
              saqlash
            </UButton>
          </form>
        </template>
      </UModal>
    </div>
  </div>
  <TablesNachisleniyaTable />
</template>
