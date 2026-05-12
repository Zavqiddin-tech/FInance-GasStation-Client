<script setup lang="ts">
import { onMounted } from "vue";
import { formatPhone } from "../../../../../utils/formatPhone";
const route = useRoute();
const house_id = route.params._id as string;
import { useSkladHouseStore } from "~/stores/sklad/sklad.house.store";
const skladHouseStore = useSkladHouseStore();

onMounted(async () => {
  await skladHouseStore.oneSkladHouse(house_id);
});
</script>

<template>
  <div v-if="skladHouseStore.oneHouse._id">
    <div class="px-4 py-10  flex light:bg-slate-200 dark:bg-white/10 rounded-2xl">
      <div class="w-6/12 flex gap-4">
        <div>
          <NuxtImg class="w-40 h-40 object-cover rounded-xl" src="/user2.jpg" />
        </div>
        <div>
          <div class="pb-3 flex items-center text-3xl">
            <span>Mas'ul shaxs</span>
            <UIcon
              name="bitcoin-icons:verify-filled"
              class="text-blue-500 text-4xl"
            />
          </div>
          <div class="text-xl capitalize">
            {{ skladHouseStore.oneHouse.responsibleUserID.fName }}
            {{ skladHouseStore.oneHouse.responsibleUserID.lName }}
          </div>
          <div class="py-2 flex items-center gap-2">
            <UIcon name="solar:user-id-bold" class="text-3xl" />
            <span>{{ skladHouseStore.oneHouse.responsibleUserID.role }}</span>
          </div>
          <div class="flex items-center gap-2">
            <UIcon name="clarity:phone-handset-solid" class="text-xl" />
            <span class="pl-1"
              >+998
              {{
                formatPhone(skladHouseStore.oneHouse.responsibleUserID.phone)
              }}</span
            >
          </div>
        </div>
      </div>
      <div class="w-5/12">
        <div class="text-4xl capitalize">
          {{ skladHouseStore.oneHouse.name }}
        </div>
        <div class="pt-2">
          <span>Balans </span>
          <span class="text-4xl">{{
            skladHouseStore.oneHouse.totalSum.toLocaleString()
          }}</span>
          <span class="text-xl">sum</span>
        </div>
      </div>
    </div>
  </div>
  <UiSkladStock />
</template>
