<script setup>
import { useSnackbar } from "../composables/useSnackbar";

const { show, message, type } = useSnackbar()

const colors = {
  success: "bg-green-600",
  error: "bg-red-600",
  info: "bg-blue-600"
}
</script>

<template>
  <transition name="fade">
    <div
      v-if="show"
      class="fixed top-4 right-4 px-4 py-2 rounded-lg shadow-lg text-white"
      :class="colors[type]"
    >
      {{ message }}
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
