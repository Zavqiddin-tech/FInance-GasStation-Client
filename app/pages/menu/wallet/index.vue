<script setup lang="ts">
useHead({
  title: "Hamyon",
});
definePageMeta({
  middleware: "check-user",
});

import type { SelectItem } from "@nuxt/ui";

const toast = useToast();
import { useWalletStore } from "~/stores/data/wallet.store";
const walletStore = useWalletStore();

const toggle = reactive({
  isOpen: false,
});
const state = reactive({
  walletName: "",
  color: "",
});

const select = ref<SelectItem[]>([
  {
    label: "primary",
    value: "primary",
    chip: {
      color: "primary",
    },
  },
  {
    label: "secondary",
    value: "secondary",
    chip: {
      color: "secondary",
    },
  },
  {
    label: "success",
    value: "success",
    chip: {
      color: "success",
    },
  },
  {
    label: "info",
    value: "info",
    chip: {
      color: "info",
    },
  },
  {
    label: "warning",
    value: "warning",
    chip: {
      color: "warning",
    },
  },
  {
    label: "error",
    value: "error",
    chip: {
      color: "error",
    },
  },
  {
    label: "neutral",
    value: "neutral",
    chip: {
      color: "neutral",
    },
  },
]);

const addWallet = () => {
  if (state.walletName) {
    // Hamyon qo'shish logikasi
    walletStore.createWallet({
      walletName: state.walletName,
      color: state.color,
    });
    toggle.isOpen = false;
    state.walletName = "";
  } else {
    toast.add({
      title: "Barcha maydonlar to'ldirilishi kerak!",
      description: "Iltimos, hamyon nomini kiriting.",
      color: "error",
    });
  }
};
</script>

<template>
  <div class="mb-10 flex justify-between items-center">
    <div class="text-lg font-bold">Hamyonlar</div>
    <div>
      <UModal
        title="Yangi hamyon qo'shish"
        @update:open="toggle.isOpen = $event"
        :open="toggle.isOpen"
      >
        <UButton label="qo'shish" @click="toggle.isOpen = true" />

        <template #body>
          <form @submit.prevent="">
            <!-- Username input -->
            <UInput
              v-model="state.walletName"
              placeholder="Hamyon nomi"
              type="text"
              class="w-full mb-4"
              required
            />
            <UFormField label="Rang tanlang">
              <USelect
                v-model="state.color"
                :items="select"
                class="w-48 mb-4"
              />
            </UFormField>

            <!-- Submit button -->
            <UButton
              @click="addWallet()"
              class="w-full inline-block"
            >
              saqlash
            </UButton>
          </form>
        </template>
      </UModal>
    </div>
  </div>
  <TablesWalletTable />
</template>
