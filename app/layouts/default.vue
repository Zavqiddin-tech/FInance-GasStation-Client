<script setup lang="ts">
import { onMounted } from 'vue';

const { connect, on, emit, off } = useSocket();

onMounted(() => {
  connect();

  on("getOnlineUsers", (onlineUsers) => {
    console.log(onlineUsers);
  });
});
</script>

<template>
  <div class="min-h-screen dark:text-slate-200 light:text-slate-600">
    <div class="m-auto flex">
      <div class="w-72 h-screen sticky top-0 overflow-hidden hidden sm:block">
        <menu-bar />
      </div>
      <div class="route w-full mb-15 p-3">
        <div class="sticky top-0 z-10">
          <HeroBar />
        </div>
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<style>
@media (width >= 40rem) {
  .route {
    width: calc(100% - 288px);
  }
}
</style>
