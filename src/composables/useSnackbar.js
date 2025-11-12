// src/composables/useSnackbar.js
import { ref } from "vue"

const show = ref(false)
const message = ref("")
const type = ref("info") // "success" | "error" | "info"

function triggerSnackbar(msg, t = "info", duration = 3000) {
  message.value = msg
  type.value = t
  show.value = true

  setTimeout(() => {
    show.value = false
  }, duration)
}

export function useSnackbar() {
  return {
    show,
    message,
    type,
    triggerSnackbar
  }
}
