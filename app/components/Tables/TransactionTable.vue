<script setup lang="ts">
import { convertDate } from "../../../utils/date";
import { useTransactionStore } from "~/stores/data/transaction.store";
const transactionStore = useTransactionStore();

onMounted(async () => {
  await transactionStore.allTransactions();
});
</script>

<template>
  <div
    v-if="
      Array.isArray(transactionStore.transactions) &&
      transactionStore.transactions.length > 0
    "
  >
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>Sana</th>
          <th>Hamyon</th>
          <th>Turi</th>
          <th>Summa</th>
          <th>Kategoriya</th>
          <th>Agent</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="item in transactionStore.transactions"
          class="h-12 light:hover:bg-neutral-200 dark:hover:bg-neutral-800"
        >
          <td>{{ convertDate(item.date, 1) }}</td>
          <td>
            <UBadge
                :color="(item.walletID.color as any ) "
                >{{ item.walletID.walletName }}</UBadge
              >
            
          </td>
          <td>
            <div v-if="item.inOrOut === 0">
              <UIcon
                name="lets-icons:in"
                class="text-2xl rotate-90 text-green-500"
              />
            </div>
            <div v-if="item.inOrOut === 1">
              <UIcon
                name="lets-icons:in"
                class="text-2xl -rotate-90 text-red-500"
              />
            </div>
          </td>
          <td>
            <div v-if="item.inOrOut === 0" class="font-medium">
              + {{ item.amount.toLocaleString() }}
            </div>
            <div v-if="item.inOrOut === 1" class="font-medium">
              - {{ item.amount.toLocaleString() }}
            </div>
          </td>
          <td>{{ item.categoryID.categoryName }}</td>
          <td>
            {{ item.subCategoryID?.name }} {{ item.subCategoryID?.nameTwo }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
