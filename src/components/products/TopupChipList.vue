<template>
  <div class="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
    <button
      v-for="v in values"
      :key="v"
      type="button"
      :aria-pressed="modelValue === v"
      @click="handleSelect(v)"
      @keydown.enter.prevent="handleSelect(v)"
      @keydown.space.prevent="handleSelect(v)"
      :class="[
        'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition',
        modelValue === v
          ? 'bg-blue-600 text-white shadow-md'
          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
      ]"
    >
      <!-- optional icon area -->
      <span>{{ formatCurrency(v, 'id-ID', currency) }}</span>
    </button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from "vue"

const props = defineProps({
  values: {
    type: Array,
    required: true
  },
  modelValue: {
    type: Number,
    default: null
  },
  currency: {
    type: String,
    default: "IDR"
  }
})

const emit = defineEmits(["update:modelValue"])

const formatCurrency = (v, locale = "id-ID", currency = "IDR") =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(v)

function handleSelect(v) {
  emit("update:modelValue", v)
}
</script>
