<script setup lang="ts">
import { computed, ref } from "vue"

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

const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | undefined

async function copy() {
  const text = html.value.trim()
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Fallback for non-secure contexts / older browsers.
    const area = document.createElement("textarea")
    area.value = text
    area.style.position = "fixed"
    area.style.opacity = "0"
    document.body.appendChild(area)
    area.select()
    document.execCommand("copy")
    area.remove()
  }
  copied.value = true
  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => (copied.value = false), 1500)
}
</script>

<template>
  <div class="demo">
    <button
      class="demo-copy"
      type="button"
      :aria-label="copied ? 'Copied' : 'Copy markup'"
      :data-copied="copied"
      @click="copy"
    >
      {{ copied ? "Copied!" : "Copy" }}
    </button>
    <!-- Raw component markup; Stimulus connects it once mounted on the client. -->
    <div class="demo-preview" v-html="html" />
  </div>
</template>
