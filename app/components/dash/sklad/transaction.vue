<script setup lang="ts">
useHead({
  title: "kategoriya",
});
definePageMeta({
  middleware: "check-user",
});
const toast = useToast();

import { CalendarDate } from "@internationalized/date";
import type { Category, Home } from "~/types/type";
import type {
  SkladTransactionForm,
  SkladProduct,
  SkladHouse,
} from "~/types/sklad.type";
import type { SelectItem } from "@nuxt/ui";
import type { RadioGroupItem } from "@nuxt/ui";

// Stores
import { useSkladTransactionStore } from "~/stores/sklad/sklad.transaction.store";
import { useCategoryStore } from "~/stores/data/category.store";
import { useHomeStore } from "~/stores/data/home.store";
import { useSkladProductStore } from "~/stores/sklad/sklad.product.store";
import { useSkladHouseStore } from "~/stores/sklad/sklad.house.store";
const skladTransactionStore = useSkladTransactionStore();
const categoryStore = useCategoryStore();
const homeStore = useHomeStore();
const skladProductStore = useSkladProductStore();
const skladHouseStore = useSkladHouseStore();

/* SELECT */
const selectCategory = ref<SelectItem[]>([]);
const selectSubCategory = ref<SelectItem[]>([]);
const selectProduct = ref<SelectItem[]>([]);
const selectHome = ref<SelectItem[]>([]);
const selectSkladHouse = ref<SelectItem[]>([]);
/* CalendarDATE */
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
const day = ref(new Date().getDate());
const month = ref(new Date().getMonth());
const year = ref(new Date().getFullYear());
const calendarValue = shallowRef(
  new CalendarDate(year.value, month.value + 1, day.value),
);

const toggle = reactive({
  isOpen: false,
  isWhere: 0,
});
const state = reactive<SkladTransactionForm>({
  type: 0,
  skladProductID: "",
  amount: 0,
  price: 0,
  totalSum: 0,
  comment: "",
  homeID: "",
  skladHouseID: "",
  categoryID: "",
  subCategoryID: "",
});
const coverCategories = (data: Category[]) => {
  data.forEach((item) => {
    selectCategory.value.push({ label: item.categoryName, value: item._id });
  });
};
const coverProduct = (data: SkladProduct[]) => {
  data.forEach((item) => {
    selectProduct.value.push({ label: item.name, value: item._id });
  });
};
const coverSkladHouse = (data: SkladHouse[]) => {
  data.forEach((item) => {
    selectSkladHouse.value.push({ label: item.name, value: item._id });
  });
};
const coverHome = (data: Home[]) => {
  data.forEach((item) => {
    selectHome.value.push({ label: `${item.homeName} - uy`, value: item._id });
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
watch(
  () => state.amount,
  (newAmount) => {
    if (typeof newAmount === "number") {
      state.totalSum = newAmount * state.price;
    } else {
      state.totalSum = 0;
    }
  },
);
watch(
  () => state.price,
  (newPrice) => {
    if (typeof newPrice === "number") {
      state.totalSum = newPrice * state.amount;
    } else {
      state.totalSum = 0;
    }
  },
);
const types = ref<RadioGroupItem[]>([
  {
    label: "Kirim",
    description: "sotib olib kelindi",
    value: 0,
  },
  {
    label: "Chiqim",
    description: "nimadir uchun sarflandi",
    value: 1,
  },
  {
    label: "Tamirlashda",
    description: "Vaqtinchalik tamirlashda",
    value: 2,
  },
]);
const where = ref<RadioGroupItem[]>([
  {
    label: "Umumiy chiqim",
    description: "hamma uyga tegishli chiqim",
    value: 0,
  },
  {
    label: "Uy, alohida",
    description: "birorta uyga tegishli chiqim",
    value: 1,
  },
]);

const selectedFiles = ref<File[]>([]);
const previewUrls = ref<string[]>([]);
const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target && target.files) {
    selectedFiles.value = Array.from(target.files);
    previewUrls.value.forEach((url) => URL.revokeObjectURL(url));
    previewUrls.value = selectedFiles.value.map((file) =>
      URL.createObjectURL(file),
    );
  }
};
const handleClose = () => {
  toggle.isOpen = false;
  state.type = 0;
  state.skladProductID = "";
  state.homeID = "";
  state.skladHouseID = "";
  state.price = 0;
  state.totalSum = 0;
  state.amount = 0;
  state.comment = "";
  state.categoryID = "";
  state.subCategoryID = "";
  previewUrls.value = [];
  selectedFiles.value = [];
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
  if (state.amount > 0 && state.skladHouseID && state.skladProductID) {
    // 2. FORM DATA YARATAMIZ (Pochta qutisi)
    const formData = new FormData();

    // 3. Matn va raqamlarni qutiga solamiz (FormData faqat string qabul qilgani uchun ularni String ga o'giramiz)
    formData.append("type", String(state.type));
    formData.append("skladProductID", state.skladProductID);
    formData.append("amount", String(state.amount));
    formData.append("price", String(state.price));
    formData.append("totalSum", String(state.totalSum));
    formData.append("comment", state.comment);
    formData.append("skladHouseID", state.skladHouseID);

    if (state.homeID) formData.append("homeID", state.homeID);
    if (state.categoryID) formData.append("categoryID", state.categoryID);
    if (state.subCategoryID)
      formData.append("subCategoryID", state.subCategoryID);

    // 4. RASMLARNI QO'SHAMIZ ("images" kaliti bilan)
    selectedFiles.value.forEach((file) => {
      formData.append("images", file);
    });

    skladTransactionStore.createSkladTransaction(formData, dateByCalendar);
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
  await homeStore.allHomes();
  await skladProductStore.allSkladProducts();
  await skladHouseStore.allSkladHouses();
  coverCategories(categoryStore.categories);
  coverProduct(skladProductStore.skladProducts);
  coverHome(homeStore.homes);
  coverSkladHouse(skladHouseStore.skladHouses);
});
</script>

<template>
  <div class="mb-10 flex justify-between items-center">
    <div class="text-lg font-bold">Tranzaksiyalar</div>

    <div>
      <UModal
        title="Yangi tranzaksiya qo'shish"
        @update:open="handleClose"
        :open="toggle.isOpen"
      >
        <UButton label="kiritish" @click="toggle.isOpen = true" />

        <template #body>
          <form @submit.prevent="">
            <div class="pb-5">
              <URadioGroup
                v-model="state.type"
                :items="types"
                orientation="horizontal"
                variant="card"
              />
            </div>

            <!-- KIRIM -->
            <div v-if="state.type === 0">
              <!-- Mahsulot (miqdor, narx, jami summa) -->
              <div>
                <UFormField label="Sklad uyi">
                  <USelect
                    v-model="state.skladHouseID"
                    :items="selectSkladHouse"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
              <div class="flex justify-between">
                <div>
                  <UFormField label="Mahsulot">
                    <USelect
                      v-model="state.skladProductID"
                      :items="selectProduct"
                      class="w-48 mb-4"
                    />
                  </UFormField>
                </div>
                <div>
                  <UFormField label="Miqdori">
                    <UInputNumber
                      v-model="state.amount"
                      :increment="false"
                      :decrement="false"
                      class="w-48 mb-4"
                    />
                  </UFormField>
                </div>
              </div>
              <div class="flex justify-between items-center">
                <div>
                  <UFormField label="Narxi (1 birlik uchun)">
                    <UInputNumber
                      v-model="state.price"
                      :increment="false"
                      :decrement="false"
                      class="w-48 mb-4"
                    />
                  </UFormField>
                </div>
                <div class="text-lg">
                  <span class="text-sm">Jami:</span>
                  <span>{{ state.totalSum.toLocaleString() }}</span>
                  <span class="text-sm">so'm</span>
                </div>
              </div>
              <!-- Category -->
              <div class="flex justify-between">
                <div>
                  <UFormField label="Qayerdan">
                    <USelect
                      v-model="state.categoryID"
                      :items="selectCategory"
                      class="w-48 mb-4"
                    />
                  </UFormField>
                </div>
                <div>
                  <UFormField label="Kim">
                    <USelect
                      v-model="state.subCategoryID"
                      :items="selectSubCategory"
                      class="w-48 mb-4"
                    />
                  </UFormField>
                </div>
              </div>

              <!-- Upload image -->
              <div>
                <UFormField label="Rasmlar (ixtiyoriy)">
                  <UInput
                    type="file"
                    multiple
                    accept="image/*"
                    @change="handleFileChange"
                  />
                </UFormField>
              </div>
              <!-- Rasmlarni oldindan ko'rish (Preview) -->
              <div
                v-if="previewUrls.length > 0"
                class="flex gap-3 mt-4 flex-wrap"
              >
                <div
                  v-for="(url, index) in previewUrls"
                  :key="index"
                  class="relative w-20 h-20 rounded-md overflow-hidden border border-gray-300 dark:border-gray-700 shadow-sm"
                >
                  <img
                    :src="url"
                    alt="Preview"
                    class="object-cover w-full h-full"
                  />
                </div>
              </div>
              <!-- Comment -->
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
              <!-- Calendar -->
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
                  {{ calendarValue.day }}-{{ months[calendarValue.month - 1] }}
                  /
                  {{ calendarValue.year }}
                </div>
              </div>
            </div>
            <div v-if="state.type === 1">
              <div>
                <UFormField label="Sklad uyi">
                  <USelect
                    v-model="state.skladHouseID"
                    :items="selectSkladHouse"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
              <!-- Mahsulot (miqdor, narx, jami summa) -->
              <div class="flex justify-between">
                <div>
                  <UFormField label="Mahsulot">
                    <USelect
                      v-model="state.skladProductID"
                      :items="selectProduct"
                      class="w-48 mb-4"
                    />
                  </UFormField>
                </div>
                <div>
                  <UFormField label="Miqdori">
                    <UInputNumber
                      v-model="state.amount"
                      :increment="false"
                      :decrement="false"
                      class="w-48 mb-4"
                    />
                  </UFormField>
                </div>
              </div>

              <div class="flex justify-center">
                <URadioGroup
                  v-model="toggle.isWhere"
                  :items="where"
                  orientation="horizontal"
                  variant="card"
                />
              </div>
              <div v-if="toggle.isWhere === 1" class="mt-4">
                <UFormField label="Uyni tanlang">
                  <USelect
                    v-model="state.homeID"
                    :items="selectHome"
                    class="w-48"
                  />
                </UFormField>
              </div>
              <!-- Upload image -->
              <div class="my-4">
                <UFormField label="Rasmlar (ixtiyoriy)">
                  <UInput
                    type="file"
                    multiple
                    accept="image/*"
                    @change="handleFileChange"
                  />
                </UFormField>
              </div>
              <!-- Rasmlarni oldindan ko'rish (Preview) -->
              <div
                v-if="previewUrls.length > 0"
                class="flex gap-3 mt-4 flex-wrap"
              >
                <div
                  v-for="(url, index) in previewUrls"
                  :key="index"
                  class="relative w-20 h-20 rounded-md overflow-hidden border border-gray-300 dark:border-gray-700 shadow-sm"
                >
                  <img
                    :src="url"
                    alt="Preview"
                    class="object-cover w-full h-full"
                  />
                </div>
              </div>

              <!-- Comment -->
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
              <!-- Calendar -->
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
                  {{ calendarValue.day }}-{{ months[calendarValue.month - 1] }}
                  /
                  {{ calendarValue.year }}
                </div>
              </div>
            </div>
            <div v-if="state.type === 2">Mavjud Emas !!!</div>

            <!-- Submit button -->
            <UButton @click="addTransaction()" class="w-full mt-5 inline-block">
              saqlash
            </UButton>
          </form>
        </template>
      </UModal>
    </div>
  </div>

  <div
    class="h-150 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full dark:[&::-webkit-scrollbar-thumb]:bg-slate-600"
  >
    <TablesSkladTransaction />
  </div>
</template>
