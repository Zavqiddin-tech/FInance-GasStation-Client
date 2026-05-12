<script setup lang="ts">
useHead({
  title: "Authorization",
});
definePageMeta({
  layout: "auth",
});
import { useAuthStore } from "~/stores/auth";
import { useUrlStore } from "#imports";
const authStore = useAuthStore();
const urlStore = useUrlStore()

// Formning holati
const state = reactive({
  userName: "",
  password: "",
});
const toast = useToast();
const login = () => {
  if (state.userName && state.password) {
    authStore.login(state);
  } else {
    toast.add({
      title: "Barcha maydonlar to'ldirilishi kerak!",
      description: "Iltimos, login va parolni kiriting.",
      color: "error"
    });
  }
};
</script>

<template>
  <div class="flex justify-center items-center h-screen">
    <UCard class="w-full max-w-md p-6 shadow-md">
      <h1 class="mb-6 flex justify-center gap-3 text-2xl font-bold">
        Login <UIcon name="hugeicons:login-method" class="size-10" />
      </h1>
      <form @submit.prevent="login()">
        <!-- Username input -->
        <UInput
          v-model="state.userName"
          placeholder="username"
          type="text"
          class="w-full mb-4"
          required
        />

        <!-- Password input -->
        <UInput
          v-model="state.password"
          placeholder="Password"
          type="password"
          class="w-full mt-2 mb-6"
          required
        />

        <!-- Submit button -->
        <UButton type="submit" class="w-full inline-block text-black">
          Login
        </UButton>
      </form>
    </UCard>
  </div>
</template>

<style>
/* Maxsus uslublar (ixtiyoriy) */
</style>
