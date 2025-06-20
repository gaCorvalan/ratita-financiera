<template>
  <button class="app-button">
    <slot></slot>
  </button>
</template>

<script setup>
// Props and logic for AppButton will be added later
// e.g., defineProps({ variant: String, size: String })
</script>

<style scoped>
/* Base styles for AppButton, to be customized with Tailwind utilities */
.app-button {
  /* Example: using Tailwind classes directly in template is often preferred */
  /* or define base styles here and extend with Tailwind in the component's class attribute */
  padding: 0.5rem 1rem;
  border-radius: 0.375rem; 
  /* bg-primary text-white (example, colors will come from Tailwind config) */
}
</style>
