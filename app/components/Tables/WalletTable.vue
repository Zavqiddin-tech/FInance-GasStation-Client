<script setup lang="ts">
import { onMounted } from "vue";
import { convertDate } from "../../../utils/date";
import { useWalletStore } from "~/stores/data/wallet.store";
const walletStore = useWalletStore();

onMounted(() => {
  walletStore.allWallets();
});
</script>

<template>
  <div
    v-if="Array.isArray(walletStore.wallets) && walletStore.wallets.length > 0"
  >
    <table class="table-auto w-full">
      <thead>
        <tr class="text-left">
          <th>Hamyon nomi</th>
          <th>Balans</th>
          <th>Sana</th>
        </tr>
      </thead>
      <tbody>
        <tr class="h-12" v-for="wallet in walletStore.wallets">
          <td>
           
              <UBadge :color="(wallet.color as any)" class="text-sm uppercase">{{ wallet.walletName }}</UBadge>
           
          </td>
          <td>{{ wallet.balance.toLocaleString() }}</td>
          <td>{{ convertDate(wallet.createdAt, 1) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-else class="text-center">Data mavjud emas !</div>
</template>
