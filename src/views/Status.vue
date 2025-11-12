<script setup>
import { onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const cid = route.query.cid;
const wid = route.query.wid;
const unm = route.query.unm;
const token = route.query.token;

onMounted(() => {
    if (!cid || !wid || !unm || !token) {
        router.push('/not-found')
    } else {
        auth.login(token, unm, wid, cid);
        router.replace({ name: 'Profile' })
    }
})
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen">
    <p class="text-gray-500">Mengecek status akun...</p>
  </div>
</template>
