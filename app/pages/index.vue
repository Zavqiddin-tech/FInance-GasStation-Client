<script setup lang="ts">
useHead({
  title: "Dashboard",
});
definePageMeta({
  middleware: "check-user",
});

</script>

<template>
  <div class="flex flex-wrap gap-10">
    <DashHome class="w-4/12" />
    <DashSklad class="w-4/12" />
    <!-- <DashHomeCustomer class="w-3/12"/>
    <DashHomeContract class="w-4/12"/> -->
  </div>
</template>
