<template>
    <div class="container w-full max-w-md mx-auto p-20">
        <UserPlusIcon class="w-10 h-10 mx-auto" />
        <h1 class="text-xl text-gray-500 font-bold my-4 mx-auto text-center">Selamat Datang di</h1>
        <h1 class="text-4xl font-bol mx-auto text-center mb-4">Coblos Network</h1>
        <p class="text-sm text-gray-600 mx-auto text-center">Daftar untuk mendapatkan promo yang menarik</p>
        <AppIcon class="w-50 h-50 mx-auto" />
        <button @click="handleSignup" class="flex items-center justify-center gap-2 border border-gray-300 bg-white text-gray-700 px-4 py-2 rounded-2xl w-full hover:bg-gray-100 transition">
            <GoogleIcon class="w-5 h-5" />
            <span>Lanjutkan Dengan Google</span>
        </button>
    </div>
</template>
<script setup>
import { UserPlusIcon } from '@heroicons/vue/20/solid';
import GoogleIcon from '../components/icons/GoogleIcon.vue';
import AppIcon from '../components/icons/AppIcon.vue';

const handleSignup = function () {
    // parse data ke server
     window.location.href = `${import.meta.env.VITE_API_URL}/customers/oauth`;
    
}
</script>