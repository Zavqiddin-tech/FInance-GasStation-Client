<script setup lang="ts">
import { onMounted } from "vue";
import { convertDate } from "../../../utils/date";
import { useNachisleniyaStore } from "~/stores/data/nachisleniya.store";
const nachisleniyaStore = useNachisleniyaStore();

onMounted(() => {
  nachisleniyaStore.allNachisleniyas();
});
</script>

<template>
  <div
    v-if="
      Array.isArray(nachisleniyaStore.nachisleniya) &&
      nachisleniyaStore.nachisleniya.length > 0
    "
  >
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>Sana</th>
          <th>Holati</th>
          <th>Summa</th>
          <th>Agent</th>
          <th>Kategoriya</th>
        </tr>
      </thead>
      <tbody>
        <tr
          class="h-12 light:hover:bg-neutral-200 dark:hover:bg-neutral-800"
          v-for="item in nachisleniyaStore.nachisleniya"
        >
          <td>{{ convertDate(item.date, 1) }}</td>
          <td>
            <div class="pl-3">
              <UIcon
                name="lets-icons:check-ring"
                class="text-xl text-green-400"
              />
            </div>
          </td>
          <td>
            <span class="font-medium">{{ item.amount.toLocaleString() }}</span>
          </td>
          <td>
            {{ item.subCategoryID.name }}
            {{ item.subCategoryID.nameTwo }}
          </td>
          <td>
            {{ item.categoryID.categoryName }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
