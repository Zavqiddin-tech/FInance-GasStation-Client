<script setup lang="ts">
import { onMounted } from "vue";
import { useSkladCategoryStore } from "~/stores/sklad/sklad.category.store";
const skladCategoryStore = useSkladCategoryStore();

onMounted(() => {
  skladCategoryStore.allSkladCategories()
});
</script>

<template>
  <div v-if="Array.isArray(skladCategoryStore.skladCategories) && skladCategoryStore.skladCategories.length > 0">
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>Kategoriya nomi</th>
          <th>qo'shimcha</th>
        </tr>
      </thead>
      <tbody>
        <tr
          class="h-12 light:hover:bg-neutral-200 dark:hover:bg-neutral-800"
          v-for="category in skladCategoryStore.skladCategories"
        >
          <td>{{ category.name }}</td>
          <td><UPopover>
              <UBadge class="cursor-pointer" color="warning" variant="soft">more</UBadge>

              <template #content>
                <div class="size-48 m-4">
                  <span v-if="category.description">{{
                    category.description
                  }}</span>
                  <span v-else>izoh yozilmagan...</span>
                </div>
              </template>
            </UPopover></td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
