<script setup lang="ts">
useHead({
  title: "Hamyon",
});
definePageMeta({
  middleware: "check-user",
});

import { vMaska } from "maska/vue";

import type { CustomerForm } from "~/types/type";
const toast = useToast();

import { useHomeStore } from "~/stores/data/home.store";
const homeStore = useHomeStore();

const toggle = reactive({
  isOpen: false,
});
const state = reactive<CustomerForm>({
  fName: "",
  lName: "",
  phone1: "",
  phone2: "",
});

const handleClose = () => {
  toggle.isOpen = false;
  state.fName = "";
  state.lName = "";
  state.phone1 = "";
  state.phone2 = "";
};
const addHome = () => {
  if (state.fName && state.lName && state.phone1) {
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
    <div class="text-lg font-bold">Mijozlar</div>
    <div>
      <UModal
        title="Yangi mijoz qo'shish"
        @update:open="toggle.isOpen = $event"
        :open="toggle.isOpen"
      >
        <UButton label="qo'shish" @click="toggle.isOpen = true" />

        <template #body>
          <form @submit.prevent="">
            <div class="flex justify-between">
              <div>
                <UFormField label="Ism">
                  <UInput
                    v-model="state.fName"
                    placeholder="Alisher"
                    type="text"
                    class="w-full mb-4"
                    required
                  />
                </UFormField>
              </div>
              <div>
                <UFormField label="Familya">
                  <UInput
                    v-model="state.lName"
                    placeholder="Navoiy"
                    type="text"
                    class="w-full mb-4"
                    required
                  />
                </UFormField>
              </div>
            </div>
            <div class="flex justify-between">
              <div class="w-5/12">
                <UFormField label="telefon raqam">
                  <UInput
                    v-model="state.phone1"
                    v-maska="'## ### ## ##'"
                    type="text"
                    class="w-full mb-4"
                    :style="{ '--dial-code-length': `${5.5}ch` }"
                    :ui="{
                      base: 'ps-(--dial-code-length)',
                      leading:
                        'pointer-events-none text-base md:text-sm text-muted',
                    }"
                    required
                  >
                    <template #leading> +998 </template>
                  </UInput>
                </UFormField>
              </div>
              <div class="w-5/12">
                <UFormField label="telefon (qo'shimcha)">
                  <UInput
                    v-model="state.phone2"
                    v-maska="'## ### ## ##'"
                    type="text"
                    class="w-full mb-4"
                    :style="{ '--dial-code-length': `${5.5}ch` }"
                    :ui="{
                      base: 'ps-(--dial-code-length)',
                      leading:
                        'pointer-events-none text-base md:text-sm text-muted',
                    }"
                    required
                  >
                    <template #leading> +998 </template>
                  </UInput>
                </UFormField>
              </div>
             
            </div>

            <!-- Submit button -->
            <UButton @click="addHome()" class="w-full inline-block">
              saqlash
            </UButton>
          </form>
        </template>
      </UModal>
    </div>
  </div>
</template>
