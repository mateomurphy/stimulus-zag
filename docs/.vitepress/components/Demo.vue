<script setup lang="ts">
import { computed } from "vue"

const props = defineProps<{ src: string }>()

// Eagerly load every demo fragment as a raw HTML string at build time.
const fragments = import.meta.glob("../../demos/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>

const html = computed(() => {
  const match = Object.entries(fragments).find(([path]) => path.endsWith(`/${props.src}.html`))
  return match ? match[1] : `<!-- demo not found: ${props.src}.html -->`
})
</script>

<template>
  <div class="demo">
    <!-- Raw component markup; Stimulus connects it once mounted on the client. -->
    <div class="demo-preview" v-html="html" />
  </div>
</template>
