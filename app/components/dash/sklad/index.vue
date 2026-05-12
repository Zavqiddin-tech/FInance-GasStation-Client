<script setup lang="ts"></script>

<template>
  <div
    class="p-5 bg-indigo-500 text-white rounded-3xl shadow-lg shadow-slate-400 dark:bg-slate-600 dark:shadow-slate-700"
  >
    <div class="flex items-center justify-between">
      <div
        class="w-12 h-12 flex justify-center items-center bg-white rounded-xl"
      >
        <UIcon
          name="heroicons:home-modern-solid"
          class="text-slate-500 text-3xl"
        />
      </div>
      <span class="px-3 text-slate-600 bg-green-400 rounded-lg">new</span>
    </div>
    <div class="pt-5">xom-ashyolar</div>
    <div class="pt-3 flex justify-between items-center">
      <div class="text-2xl font-bold">Sklad</div>
      <div>
        <nuxt-link to="/sklad">
          <UButton
            class="bg-white text-slate-600 hover:bg-white/80"
            icon="famicons:link"
          >
            kirish</UButton
          >
        </nuxt-link>
      </div>
    </div>
  </div>
</template>
