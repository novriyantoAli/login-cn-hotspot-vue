<script setup>
import { ref } from 'vue';

const countdown = ref(5);
const timer = setInterval(() => {
    countdown.value--;
    if (countdown.value === 0) {
        clearInterval(timer);
        window.location.href = 'https://www.google.com';
    }
}, 1000);
</script>
<template>
    <div class="flex flex-col items-center justify-center h-screen">
        <p class="text-gray-500">Selamat datang di Coblos Network...</p>
        <p class="text-gray-500">Anda akan diarahkan ke google dalam {{ countdown }} detik...</p>
    </div>
</template>
<style scoped></style>