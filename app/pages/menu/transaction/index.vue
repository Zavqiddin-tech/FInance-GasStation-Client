<script setup lang="ts">
useHead({
  title: "kategoriya",
});
definePageMeta({
  middleware: "check-user",
});
const toast = useToast();

import { CalendarDate } from "@internationalized/date";
import type { TransactionForm, Category, Wallet } from "~/types/type";
import type { SelectItem } from "@nuxt/ui";

// Stores
import { useTransactionStore } from "~/stores/data/transaction.store";
import { useWalletStore } from "~/stores/data/wallet.store";
import { useCategoryStore } from "~/stores/data/category.store";
import { useHomeStore } from "~/stores/data/home.store";
const transactionStore = useTransactionStore();
const walletStore = useWalletStore();
const categoryStore = useCategoryStore();
const homeStore = useHomeStore();

const state = reactive<TransactionForm>({
  amount: 0,
  comment: "",
  dds: 0,
  categoryID: "",
  subCategoryID: "",
  walletID: "",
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

/* SELECT */
const selectDDS = ref<SelectItem[]>([
  {
    label: "Operatsion",
    value: 0,
  },
  {
    label: "Investitsion",
    value: 1,
  },
  {
    label: "Moliyaviy",
    value: 2,
  },
]);
const selectINOUT = ref<SelectItem[]>([
  {
    label: "kirim",
    value: 0,
  },
  {
    label: "chiqim",
    value: 1,
  },
]);
const selectCategory = ref<SelectItem[]>([]);
const selectSubCategory = ref<SelectItem[]>([]);
const selectHome = ref<SelectItem[]>([]);
const selectWallet = ref<SelectItem[]>([]);
/* SELECT */
/* CalendarDATE */
const day = ref(new Date().getDate());
const month = ref(new Date().getMonth());
const year = ref(new Date().getFullYear());
const calendarValue = shallowRef(
  new CalendarDate(year.value, month.value + 1, day.value),
);
const coverCategories = (data: Category[]) => {
  data.forEach((item) => {
    selectCategory.value.push({ label: item.categoryName, value: item._id });
  });
};

const coverWallet = (data: Wallet[]) => {
  data.forEach((item) => {
    selectWallet.value.push({ label: item.walletName, value: item._id });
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
  state.dds = 0;
  state.categoryID = "";
  state.subCategoryID = "";
  state.walletID = "";
  day.value = new Date().getDate();
  month.value = new Date().getMonth() + 1;
  year.value = new Date().getFullYear();
};

const addTransaction = () => {
  console.log(state);
  const dateByCalendar = {
    day: calendarValue.value.day,
    month: calendarValue.value.month,
    year: calendarValue.value.year,
  };
  if (state.walletID && state.amount) {
    transactionStore.createTransaction(state, dateByCalendar);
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
  await walletStore.allWallets();
  coverCategories(categoryStore.categories);
  coverWallet(walletStore.wallets);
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
        <UButton
          label="kiritish"
          @click="toggle.isOpen = true"
        />

        <template #body>
          <form @submit.prevent="">
            <!-- Username input -->

            <div class="flex justify-between">
              <div>
                <UFormField label="Hamyon">
                  <USelect
                    v-model="state.walletID"
                    :items="selectWallet"
                    class="w-48 mb-4"
                  />
                </UFormField>
              </div>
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
            </div>
            <!-- DDS kirim chiqim -->

            <UFormField label="DDS">
              <USelect
                v-model="state.dds"
                :items="selectDDS"
                class="w-full mb-4"
              />
            </UFormField>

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
  <TablesTransactionTable />
</template>
