<script setup lang="ts">
import { useSkladHouseStore } from "~/stores/sklad/sklad.house.store";
const skladHouseStore = useSkladHouseStore();
</script>

<template>
	<div class="pt-10 text-2xl">Mahsulotlar</div>
  <div
    v-if="
      Array.isArray(skladHouseStore.oneHouseStocks) &&
      skladHouseStore.oneHouseStocks.length > 0
    "
    class=" flex flex-wrap"
  >
    <div
      v-for="stock in skladHouseStore.oneHouseStocks"
      class="w-4/12 p-3 "
    >
      <div
        class="p-5 bg-indigo-500 text-white rounded-3xl shadow-lg shadow-slate-400 dark:bg-slate-600 dark:shadow-slate-700"
      >
        <div class="pb-4 flex justify-between items-center">
					<UIcon name="solar:box-bold" class="text-4xl "/>
					<span class="text-2xl font-medium">{{ stock.productID.name }}</span>
				</div>
        <div>
          <span class="text-xl">{{ stock.amount }} </span>
          {{ stock.productID.unit }}
        </div>
        <div class="py-2">
          <span class="text-xl">{{ stock.totalSum.toLocaleString() }} </span>
          sum
        </div>
        <div>
          1 {{ stock.productID.unit }}:
          <span class="text-xl">{{ stock.onePrice.toLocaleString() }}</span> sum
        </div>
      </div>
    </div>
  </div>
	<div v-else class="text-center text-4xl">Mavjud emas !</div>
</template>
