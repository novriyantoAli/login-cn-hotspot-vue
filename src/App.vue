<template>
  <TopNavbar />
  <Snackbar />
  <div class="mx-auto w-full px-4">
    <RouterView />
  </div>
</template>

<script setup>
import Snackbar from './components/Snackbar.vue';
import TopNavbar from './components/TopNavbar.vue';
</script>

<style>
/* Bisa tambahkan global style di sini kalau perlu */
</style>
