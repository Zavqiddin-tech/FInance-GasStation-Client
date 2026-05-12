<script setup lang="ts">
useHead({
  title: "Sklad",
});
definePageMeta({
  middleware: "check-user",
});
</script>

<template>
  <div class="pb-10 text-3xl font-bold">Sklad</div>
  <div>
    <DashSkladHouse />
  </div>
  <div>
    <DashSkladTransaction />
  </div>

  <div class="mt-20 flex justify-between">
    <div class="w-5/12">
      <DashSkladCategory />
    </div>
    <div class="w-6/12">
      <DashSkladProduct />
    </div>
  </div>
</template>
