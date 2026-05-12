<script setup lang="ts">
import { convertDate } from "../../../../utils/date";
import { useUrlStore } from "~/stores/url";
import { useSkladTransactionStore } from "~/stores/sklad/sklad.transaction.store";

const token = useCookie("financeToken");

const urlStore = useUrlStore();
const skladTransactionStore = useSkladTransactionStore();

onMounted(async () => {
  await skladTransactionStore.allSkladTransactions();
});
</script>

<template>
  <div
    v-if="
      Array.isArray(skladTransactionStore.skladTransactions) &&
      skladTransactionStore.skladTransactions.length > 0
    "
  >
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>#</th>
          <th>Mahsulot</th>
          <th>Status</th>
          <th>Miqdor & narx</th>
          <th>Kategoriya</th>
          <th>Agent</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="item in skladTransactionStore.skladTransactions"
          class="h-12 light:hover:bg-neutral-200 dark:hover:bg-neutral-800"
        >
          <td>
            <div v-if="Array.isArray(item.images) && item.images.length > 0">
              <img
                class="w-15 h-15 my-2 object-cover rounded-2xl"
                :src="`${urlStore.url}${item.images[0]}/${token}`"
                alt="picture"
              />
            </div>
            <div v-else>
							<div class="w-15 h-15 my-2 flex justify-center items-center">
								<UIcon name="hugeicons:image-not-found-01" class="text-3xl"/>
							</div>
            </div>
          </td>
          <td>
            <UPopover>
              <UBadge variant="outline" class="text-sm">{{
                item.skladProductID.name
              }}</UBadge>

              <template #content>
                <div class="w-70 p-5">
                  <div>sana: {{ convertDate(item.date, 1) }}</div>
                  <div v-if="item.comment">{{ item.comment }}</div>
                </div>
              </template>
            </UPopover>
          </td>
          <td>
            <div class="flex items-center gap-2">
              <div v-if="item.type === 0">
                <UIcon
                  name="lets-icons:in"
                  class="text-2xl rotate-90 text-green-500"
                />
              </div>
              <div v-if="item.type === 1">
                <UIcon
                  name="lets-icons:in"
                  class="text-2xl -rotate-90 text-red-500"
                />
              </div>
              <div v-if="item.type === 2"></div>
              <div v-if="item.skladHouseID">
								<UBadge color="warning" variant="subtle">{{ item.skladHouseID.name }}</UBadge>
                
              </div>
            </div>
          </td>
          <td>
            <span> {{ item.amount.toLocaleString() }}</span> {{ item.skladProductID.unit }} |
            <span>{{ item.totalSum.toLocaleString() }}</span>
          </td>
          <td>
            <div v-if="item.categoryID">{{ item.categoryID.categoryName }}</div>
          </td>
          <td>
            <div v-if="item.subCategoryID">{{ item.subCategoryID.name }}</div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
