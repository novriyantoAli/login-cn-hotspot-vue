<script setup>
import { ref } from "vue";
import Modal from "../Modal.vue";
import { useAuthStore } from "../../stores/auth";
import { useSnackbar } from "../../composables/useSnackbar";

import TopupChipList from "./TopupChipList.vue";
import { BuildingStorefrontIcon, CreditCardIcon, QrCodeIcon } from "@heroicons/vue/20/solid";

const auth = useAuthStore();

const { triggerSnackbar } = useSnackbar();

const payments = [
    { name: "Indomaret", code: "INDOMARET", icon: BuildingStorefrontIcon },
    { name: "Alfamart", code: "ALFAMART", icon: BuildingStorefrontIcon },
    { name: "BCA", code: "BCA", icon: CreditCardIcon },
    { name: "QRIS", code: "QRISC", icon: QrCodeIcon },
];

const selectedPayment = ref(null);

const selected = ref(null);

const isOpen = ref(false);

const handleTopup = async () => {
    if (selectedPayment.value === null) {
        return;
    }

    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/topup/trxs`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${auth.$state.token}` },
            body: JSON.stringify({ 
                amount: selected.value, 
                payment_channel: selectedPayment.value, 
                customer_id: parseInt(auth.$state.cid)
            }),
        });

        if (response.ok) {
            triggerSnackbar('Top-up berhasil', 'success');
        } else {
            throw new Error('Top-up gagal');
        }
    } catch (err) {
        triggerSnackbar(err.message, 'error');
    }

    isOpen.value = false;
}

const handleModal = () => {
    if (selected.value === null) {
        return;
    }

    isOpen.value = true;
}
</script>
<template>
<div class="mx-auto w-full max-w-md bg-white p-6 rounded-xl border border-gray-200">
    <h1 class="text-lg font-semibold mb-4">Pilih Nominal Top-up</h1>
    <TopupChipList
     v-model="selected"
     :values="[50000, 60000, 70000, 80000, 90000, 100000]"
     currency="IDR"
    />
    <div class="mt-6">
        <div class="text-sm text-gray-500">Nominal dipilih: </div>
        <div class="mt-2 text-xl font-bold">{{ selected  }}</div>
    </div>
    <button
      class="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      @click="handleModal">
      Lanjutkan
    </button>
</div>
<Modal v-model="isOpen">
    <template #title>Pilih Metode Pembayaran</template>
        <div class="mb-4 rounded-lg bg-gray-100 p-3 text-sm text-gray-700">
            Kamu akan melakukan top-up sebesar <span class="font-semibold">{{ selected ? selected : "-" }} </span>
        </div>

        <div class="flex flex-wrap gap-2">
            <button
            v-for="p in payments"
            :key="p.code"
            @click="selectedPayment = p.code"
            :class="['px-4 py-2 rounded-full border text-sm font-medium flex items-center gap-2 transition ', selectedPayment === p.code ? 'bg-blue-600 text-white shadow-md' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50']">
            <component :is="p.icon" class="w-4 h-4" />{{ p.name }}</button>
        </div>
    <template #footer>
        <button
          class="px-4 py-2 bg-gray-300 rounded"
          @click="isOpen = false"
        >
          Batal
        </button>
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded"
          @click="handleTopup"
        >
          Top-up
        </button>
    </template>
</Modal>
</template>



