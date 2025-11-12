<template>
  <!-- Overlay -->
  <div v-if="modelValue" class="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
    <!-- Modal box -->
    <div class="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
      <!-- Tombol close -->
      <button
        @click="$emit('update:modelValue', false)"
        class="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
      >
        ✕
      </button>

      <!-- Slot title -->
      <h2 v-if="$slots.title" class="text-xl font-semibold mb-4">
        <slot name="title"></slot>
      </h2>

      <!-- Slot content -->
      <div class="mb-4">
        <slot></slot>
      </div>

      <!-- Slot footer -->
      <div v-if="$slots.footer" class="flex justify-end space-x-2">
        <slot name="footer"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false
  }
})

defineEmits(["update:modelValue"])
</script>
