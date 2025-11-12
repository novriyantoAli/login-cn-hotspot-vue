<template>
    <svg  v-bind="$attrs" xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 512 512">
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="28">
    <path d="M200 140 A120 120 0 1 0 200 372" stroke="#4285F4"/>
    <path d="M200 140 A120 120 0 0 1 140 100" stroke="#EA4335"/>
    <path d="M140 100 A120 120 0 0 0 80 140" stroke="#FBBC05"/>
    <path d="M80 332 A120 120 0 0 0 140 372" stroke="#34A853"/>
  </g>
  <g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="28">
    <path d="M280 140 L280 372" stroke="#000000"/>
    <path d="M280 140 L380 372" stroke="#EDEDED"/>
    <path d="M300 140 L400 372" stroke="#EA4335"/>
    <path d="M320 140 L420 372" stroke="#34A853"/>
    <path d="M440 140 L440 372" stroke="#4285F4"/>
  </g>

  <g stroke="#000" stroke-width="6" fill="#FFFFFF">
    <circle cx="280" cy="140" r="10"/>
    <circle cx="320" cy="140" r="8"/>
    <circle cx="440" cy="372" r="10"/>
  </g>
</svg>
    </template>

<script>
export default {
    name: "AppIcon",
    inheritAttrs: false
}
</script>