<script setup lang="ts">
// Phones: a swipeable row of cards that snaps into place, with dots underneath.
// From `sm` up: a normal grid, laid out by the `grid` classes the parent passes.
const props = defineProps<{ count: number; grid: string; label: string }>()

const row = ref<HTMLElement>()
const index = ref(0)

function onScroll() {
  const el = row.value
  const first = el?.children[0] as HTMLElement | undefined
  if (!el || !first) return
  if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 4) {
    index.value = props.count - 1
    return
  }
  const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')
  index.value = Math.min(props.count - 1, Math.round(el.scrollLeft / step))
}

function go(i: number) {
  const el = row.value
  const card = el?.children[i] as HTMLElement | undefined
  if (!el || !card) return
  el.scrollTo({ left: card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: 'smooth' })
}
</script>

<template>
  <div class="min-w-0">
    <div ref="row" class="swipe grid" :class="grid" role="region" :aria-label="label" @scroll.passive="onScroll">
      <slot />
    </div>
    <div class="mt-4 flex justify-center gap-1.5 sm:hidden">
      <button
        v-for="i in count"
        :key="i"
        type="button"
        class="relative h-1.5 rounded-full transition-all duration-300 before:absolute before:-inset-x-1 before:-inset-y-3 before:content-['']"
        :class="index === i - 1 ? 'w-5 bg-accent-500' : 'w-1.5 bg-slate-300 dark:bg-white/20'"
        :aria-label="`Show card ${i} of ${count}`"
        @click="go(i - 1)"
      />
    </div>
  </div>
</template>
