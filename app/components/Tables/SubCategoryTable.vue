<script setup lang="ts">
import { onMounted } from "vue";
const route = useRoute();
import { convertDate } from "../../../utils/date";

import { useCategoryStore } from "~/stores/data/category.store";
const categoryStore = useCategoryStore();

const category_id = route.params._id as string;

onMounted(() => {
  categoryStore.getAllSubCategories(category_id);
});
</script>

<template>
  <div
    v-if="
      Array.isArray(categoryStore.subCategories) &&
      categoryStore.subCategories.length > 0
    "
  >
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>Kategoriya nomi</th>
          <th>Balans</th>
          <th>Izoh</th>
          <th>Sana</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="subcategory in categoryStore.subCategories"
          class="h-12 light:hover:bg-neutral-200 dark:hover:bg-neutral-800"
        >
          <td>{{ subcategory.name }} {{ subcategory.nameTwo }}</td>
          <td>{{ subcategory.balance.toLocaleString() }}</td>
          <td>
            <UPopover>
              <UBadge class="cursor-pointer" color="warning" variant="soft">more</UBadge>

              <template #content>
                <div class="size-48 m-4">
                  <span v-if="subcategory.comment">{{
                    subcategory.comment
                  }}</span>
                  <span v-else>izoh yozilmagan...</span>
                </div>
              </template>
            </UPopover>
          </td>
          <td>{{ convertDate(subcategory.createdAt, 1) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
