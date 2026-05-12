<script setup lang="ts">
import { onMounted } from "vue";
import { useSkladProductStore } from "~/stores/sklad/sklad.product.store";
const skladProductStore = useSkladProductStore();

onMounted(async () => {
  await skladProductStore.allSkladProducts();
});
</script>

<template>
  <div
    v-if="
      Array.isArray(skladProductStore.skladProducts) &&
      skladProductStore.skladProducts.length > 0
    "
  >
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>Nomi</th>
          <th>Turi</th>
          <th>Kategoriyasi</th>
          <th>Turi</th>
        </tr>
      </thead>
      <tbody>
        <tr
          class="h-12 light:hover:bg-neutral-200 dark:hover:bg-neutral-800"
          v-for="skladProduct in skladProductStore.skladProducts"
        >
          <td>{{ skladProduct.name }} </td>
          <td>
            <UBadge class="text-sm" color="error" variant="subtle"  v-if="skladProduct.type == 0"
              >Material</UBadge
            >
            <UBadge class="text-sm" color="warning" variant="subtle"  v-if="skladProduct.type == 1"
              >Inventar</UBadge
            >
          </td>
          <td>
            <UBadge class="text-sm" color="success" variant="soft">{{
              skladProduct.skladCategoryID.name
            }}</UBadge>
          </td>
          <td>
            <UBadge class="text-sm" color="neutral" variant="subtle">{{
              skladProduct.unit
            }}</UBadge>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
