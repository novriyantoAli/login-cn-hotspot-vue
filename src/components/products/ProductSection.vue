<script setup>
import { onMounted, ref } from 'vue';
import { CubeIcon, ShoppingCartIcon } from '@heroicons/vue/24/outline';
import { useAuthStore } from '../../stores/auth';
import { useSnackbar } from '../../composables/useSnackbar';
import Modal from "../Modal.vue";


const auth = useAuthStore();

const { triggerSnackbar } = useSnackbar();

const products = ref([]);

const selectedProduct = ref({
    id: 0,
    name: '',
    price: 0
});

const isOpen = ref(false);

const handleBuy = (p) => {
    selectedProduct.value = p;
    isOpen.value = true;
}

const handleBuyConfirm = async () => {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/customers/${auth.$state.cid}/payments`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${auth.$state.token}` },
            body: JSON.stringify({
                product_id: selectedProduct.value.id,
                qty: 1,
            })
        });

        if (!response.ok) {
            throw new Error('Gagal membeli produk');
        }

        triggerSnackbar('Produk berhasil di aktivasi', 'success');
    }
    catch (err) { triggerSnackbar(err.message, 'error'); }
    isOpen.value = false;
}

onMounted(async () => {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/products`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${auth.$state.token}` },
        });
        const jsonResponse = await response.json();
        products.value = jsonResponse.data;
    } catch (err) { triggerSnackbar(err.message, 'error'); }
});
</script>
<template>
<div class="mx-auto w-full max-w-md bg-white p-6">
    <h1 class="text-2xl font-bold mb-6">Daftar Produk</h1>
    <p class="text-gray-600" v-if="products.length === 0">Tidak ada produk tersedia</p>
    <div class="grid grid-cols-1 gap-4" v-else>
        <div v-for="p in products" :key="p.id" class="bg-white rounded-xl border border-gray-200 hover:shadow-md transition overflow-hidden p-6 flex flex-col">
            <div class="mb-4 flex items-center justify-center">
                <CubeIcon class="w-12 h-12 text-blue-600" />
            </div>

            <h2 class="text-lg font-semibold">{{ p.name }}</h2>
            <p class="text-sm text-gray-500 mb-2">{{ p.description }}</p>

            <p class="text-gray-800 font-bold mt-2">
                {{ new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(p.price) }}
            </p>

            <button @click="handleBuy(p)" class="mt-4 flex items-center justify-center gap-2 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                <ShoppingCartIcon class="w-4 h-4" />
                Beli Sekarang
            </button>
        </div>
    </div>
</div>


<Modal v-model="isOpen">
    <template #title>Konfirmasi Pembelian</template>
        <div class="mb-4 rounded-lg bg-gray-100 p-3 text-sm text-gray-700">
            <p className="text-sm text-gray-600 mb-2">
              Anda akan membeli: <span className="font-bold">{{selectedProduct.name}}</span>
            </p>

            Dengan harga pembelian sebesar <span class="font-semibold">{{ selectedProduct.price ? selectedProduct.price : "-" }} </span>
        </div>
    <template #footer>
        <button class="px-4 py-2 bg-gray-300 rounded" @click="isOpen = false">
          Batal
        </button>
        <button class="px-4 py-2 bg-blue-600 text-white rounded" @click="handleBuyConfirm">Beli</button>
    </template>
</Modal>
</template>