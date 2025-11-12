<script setup>
import { ChevronDoubleRightIcon, ClockIcon, PlusIcon, PowerIcon, UserCircleIcon, WalletIcon } from '@heroicons/vue/20/solid';
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useSnackbar } from '../composables/useSnackbar';

// format dengan timezone Asia/Jakarta
const options = {
  timeZone: "Asia/Makassar",
  dateStyle: 'medium',
  timeStyle: 'short'
};


const auth = useAuthStore();
const { triggerSnackbar } = useSnackbar();

const response = ref({
    id: 0,
    name: '-',
    email: '-',
    address: null,
    latitude: null,
    longitude: null,
    vinet_expired: null,
    created_at: '-',
    updated_at: '-',
    wallet: {
        id: 0,
        customer_id: 0,
        balance: 0,
        created_at: '-',
        updated_at: '-'
    }
});

const logout = function () {
    auth.logout();
    window.location.href = '/signup';
}


const convertTime = (time) => {
    return new Date(time).toLocaleString('id-ID', options);
}

onMounted(async () => {
    // fetch ke api
    if (auth.$state.token !== null) {
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/customers/${auth.$state.cid}`, {
            method: 'GET',
            headers: { Authorization: `Bearer ${auth.$state.token}`, 'Content-Type': 'application/json' },
        });
        const jsonResponse = await res.json();
        
        response.value = jsonResponse.data;

        } catch (error) { triggerSnackbar(error.message, 'error'); }
    }
})

</script>

<template>
    <div class="container w-full max-w-md mx-auto p-20">
        <div class="rounded-xl border border-gray-200 bg-white p-6 flex flex-col items-center">
            <div class="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                <UserCircleIcon class="w-8 h-8 text-gray-600" />
            </div>
            <h2 class="text-lg font-semibold mt-4">{{ response.name }}</h2>
            <p class="text-sm text-gray-600 mt-2 text-center">
                {{ response.email }}
            </p>
            
            <div class="grid grid-cols-2 gap-4 mt-4 w-full">
                <div class="rounded-lg border border-gray-200 bg-gray-50 p-4 flex flex-col items-center">
            <WalletIcon class="w-6 h-6 text-yellow-500" />
            <p class="text-xs mt-2 text-gray-700 text-center"> {{ response.wallet.balance }}</p>
          </div>
          <div class="rounded-lg border border-gray-200 bg-gray-50 p-4 flex flex-col items-center">
              <ClockIcon class="w-6 h-6 text-green-500" />
              <p class="text-xs mt-2 text-gray-700 text-center">{{ response.vinet_expired ? convertTime(response.vinet_expired) : '-' }}</p>
            </div>
        </div>
        
        <div class="mt-6 w-full divide-y divide-gray-200">
            <div class="flex items-center justify-between py-3 px-3 rounded-lg cursor-pointer hover:shadow-md transition">
                <div class="flex items-center gap-3">
                    <PlusIcon class="w-5 h-5 text-green-500" />
                    <span class="text-sm text-gray-700">Topup</span>
                </div>
                <ChevronDoubleRightIcon class="w-4 h-4 text-gray-400" />
            </div>
            <div class="flex items-center justify-between py-3 px-3 rounded-lg cursor-pointer hover:shadow-md transition" @click="logout">
            <div class="flex items-center gap-3">
              <PowerIcon class="w-5 h-5 text-red-500" />
              <span class="text-sm text-gray-700">Logout</span>
            </div>
            <ChevronDoubleRightIcon class="w-4 h-4 text-gray-400" />
        </div>
    </div>
</div>
</div>
</template>