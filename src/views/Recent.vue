<script setup>
import { ref, onMounted } from 'vue';
import { ArrowDownCircleIcon, ArrowUpCircleIcon } from '@heroicons/vue/24/solid';
import { useAuthStore } from '../stores/auth';
import { useSnackbar } from '../composables/useSnackbar';

const { triggerSnackbar } = useSnackbar();

const auth = useAuthStore();

const transactions = ref([]);

const selectIcon = (type) => {
    if (type === 'topup') {
        return ;
    } else {
        return ArrowUpCircleIcon;
    }
}

onMounted(async () => {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/wallets/transactions?wallet_id=${auth.$state.wid}`, {
            method: 'GET',
            headers: { Authorization: `Bearer ${auth.$state.token}`, 'Content-Type': 'application/json' },
        });
        const jsonResponse = await res.json();
        transactions.value = jsonResponse.data;
    } catch (err) { triggerSnackbar(err.message, 'error'); }
});
</script>
<template>
<div class="container w-full max-w-md mx-auto p-20">
    <h1 class="text-2xl font-bold mb-6">Transaction List</h1>
    <p class="text-gray-600" v-if="transactions.length === 0">Belum ada transaksi</p>
    <div v-else class="space-y-4" >
        <div v-for="tx in transactions" :key="tx.id" class="bg-white rounded-lg border border-gray-200 p-4 flex items-center gap-4">
            <div :class="['p-2 rounded-full', tx.type === 'topup' ? 'bg-emerald-100' : 'bg-red-100']">
                <div v-if="tx.type === 'topup'">
                    <ArrowDownCircleIcon :class="['w-6 h-6','text-emerald-600']" />
                </div>
                <div v-else>
                    <ArrowDownCircleIcon :class="['w-6 h-6','text-red-600']" />
                </div>
            </div>
            <div class="flex-1">
                <p class="text-sm font-medium">{{ tx.description }}</p>
                <p class="text-xs text-gray-500">{{ new Date(tx.created_at).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) }}</p>
            </div>
            <p :class="['text-sm font-medium', tx.type === 'topup' ? 'text-emerald-600' : 'text-red-600']">{{ tx.amount }}</p>
        </div>
        
    </div>
</div>
</template>