<script setup lang="ts">
import { onMounted } from "vue";
import { convertDate } from "../../../utils/date";
import { useCategoryStore } from "~/stores/data/category.store";
const categoryStore = useCategoryStore();

onMounted(() => {
  categoryStore.getAllCategories();
});
</script>

<template>
  <div
    v-if="
      Array.isArray(categoryStore.categories) &&
      categoryStore.categories.length > 0
    "
  >
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>Kategoriya nomi</th>
          <th>Tip</th>
          <th>Status</th>
          <th>Holati</th>
          <th>Sana</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="category in categoryStore.categories"
          class="h-12 light:hover:bg-neutral-200 dark:hover:bg-neutral-800"
        >
          <td>
            {{ category.categoryName }}
          </td>
          <td>
            <UBadge
              v-if="category.type == 0"
              variant="outline"
              color="info"
              class="text-sm"
              >ADM</UBadge
            >
            <UBadge
              v-if="category.type == 1"
              variant="outline"
              color="info"
              class="text-sm"
              >NACH</UBadge
            >
            <UBadge
              v-if="category.type == 2"
              variant="outline"
              color="info"
              class="text-sm"
              >----</UBadge
            >
          </td>
          <td>
            <UBadge
              v-if="category.status == 0"
              variant="soft"
              color="neutral"
              class="text-sm"
              >oddiy</UBadge
            >
            <NuxtLink
              :to="`/menu/category/${category.categoryName}/${category._id}`"
            >
              <UBadge
                v-if="category.status == 1"
                class="text-sm cursor-pointer"
                variant="soft"
                color="success"
                > <UIcon name="tabler:arrow-back" class="rotate-180 text-xl "/> shartnoma</UBadge
              >
            </NuxtLink>
          </td>
          <td>
            <div v-if="category.inOrOut === 0" class="flex items-center gap-2">
              <UIcon
                name="lets-icons:in"
                class="text-2xl rotate-90 text-green-500"
              />
              <span>kirim</span>
            </div>
            <div v-if="category.inOrOut === 1" class="flex items-center gap-2">
              <UIcon
                name="lets-icons:in"
                class="text-2xl -rotate-90 text-red-500"
              />
              <span>chiqim</span>
            </div>
          </td>
          <td>{{ convertDate(category.createdAt, 1) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
