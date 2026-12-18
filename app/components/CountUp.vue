<script setup lang="ts">
// Counts from 0 up to `to` the first time it scrolls into view.
const props = defineProps<{ to: number; suffix?: string }>()

const el = ref<HTMLElement | null>(null)
const shown = ref(props.to)

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !el.value) return
  shown.value = 0
  const io = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    io.disconnect()
    const start = performance.now()
    const duration = 1600
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      shown.value = Math.round(props.to * (1 - Math.pow(1 - t, 3)))
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.4 })
  io.observe(el.value)
})
</script>

<template>
  <span ref="el" class="tabular-nums">{{ shown.toLocaleString('en-US') }}{{ suffix }}</span>
</template>
