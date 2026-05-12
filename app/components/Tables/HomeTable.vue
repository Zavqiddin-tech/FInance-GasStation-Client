<script setup lang="ts">
import { onMounted } from "vue";
import { convertDate } from "../../../utils/date";
import { useHomeStore } from "~/stores/data/home.store";
const homeStore = useHomeStore();

onMounted(() => {
  homeStore.allHomes();
});
</script>

<template>
  <div v-if="Array.isArray(homeStore.homes) && homeStore.homes.length > 0">
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>Uy nomi</th>
          <th>Qavat</th>
          <th>Holati</th>
          <th>Maydoni</th>
        </tr>
      </thead>
      <tbody>
        <tr
          class="h-12 light:hover:bg-neutral-200 dark:hover:bg-neutral-800"
          v-for="home in homeStore.homes"
        >
          <td>{{ home.homeName }}-uy</td>
          <td>{{ home.floor }}-qavat</td>
          <td>
            <UIcon v-if="home.status == 0" name="si:unlock-muted-duotone" class="text-3xl text-green-400" />
            <UIcon v-if="home.status == 1" name="octicon:lock-24" class="text-3xl text-red-400" />
          </td>
          <td>{{ home.area }} m2</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
