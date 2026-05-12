<script lang="ts" setup>
const colorMode = useColorMode();
const isDark = computed({
  get() {
    return colorMode.value === "dark";
  },
  set(_isDark) {
    colorMode.preference = _isDark ? "dark" : "light";
  },
});
</script>

<template>
  <div class="p-4 mb-5 rounded-xl flex justify-between items-center bg-slate-200 dark:bg-slate-700">
    <div class="text-xl">Boshqaruv paneli</div>
    <div class="flex items-center gap-5">
      <UIcon class="text-2xl"
        @click="isDark = !isDark"
        :name="isDark ? 'i-lucide-moon' : 'i-lucide-sun'"
      />

      <UIcon class="text-2xl" name="uil:setting" />
      <UAvatar
        src="https://i.pinimg.com/736x/e1/4a/83/e14a8371f954ca9c153ba39cb4af9b87.jpg"
        size="3xl"
        loading="lazy"
        alt="Jahongir Muhammedov"
        :chip="{
          inset: true,
        }"
      />
    </div>
  </div>
</template>
