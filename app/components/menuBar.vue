<script setup lang="ts">
// Marshrutlar ro'yxati
const routes = [
  {
    name: "Dashboard",
    path: "/",
    icon: "si:dashboard-fill",
  },
  {
    name: "Hamyon",
    path: "/menu/wallet",
    icon: "solar:wallet-bold",
  },
  {
    name: "Nachisleniya",
    path: "/menu/nachisleniya",
    icon: "fluent:notepad-edit-16-filled",
  },
  {
    name: "Kirim | Chiqim",
    path: "/menu/transaction",
    icon: "grommet-icons:transaction",
  },
  {
    name: "Xabarlar",
    path: "/menu/messages",
    icon: "lets-icons:message-alt",
  },
  {
    name: "Kategoriyalar",
    path: "/menu/category",
    icon: "material-symbols:category-rounded",
  },
];

// Hozirgi marshrutni olish
const router = useRoute();

// Faol marshrutni tekshirish
const isActiveRoute = (path: string) => {
  return router.path === path;
};
</script>

<template>
  <div class="h-full p-5 flex flex-col justify-between">
    <div>
      <div class="pt-5 pb-2 pl-3 flex items-center gap-3 text-2xl font-bold">
        <UIcon name="mynaui:chart-line" class="text-4xl text-indigo-400" />
        <span> moliya </span>
      </div>
      <ul class="mt-5 flex flex-col gap-2">
        <li v-for="(item, index) in routes" :key="index">
          <NuxtLink :to="item.path">
            <div
              :class="{
                'rounded-2xl dark:bg-gray-700 light:bg-indigo-400':
                  isActiveRoute(item.path),
              }"
            >
              <div
                :class="{
                  'text-white': isActiveRoute(item.path),
                }"
              >
                <div class="p-3 pl-7 flex items-center gap-3">
                  <UIcon :name="item.icon" class="text-2xl" />
                  <span class="font-medium">{{ item.name }}</span>
                </div>
              </div>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </div>
    <div>
      <div class="mt-3 p-2 text-white bg-slate-700 rounded-2xl">
        <div class="text-center font-bold text-xl">
          <UIcon name="lets-icons:check-ring-round" class="text-2xl" /> Beta
        </div>
        <div class="text-center">
          dastur sinov rejimida ishga tushgan hozirda testviy
        </div>
        <div class="pt-5 text-center">
          <UButton
            icon="fluent-color:premium-20"
            class="bg-white text-black hover:bg-white"
            >Premium</UButton
          >
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
