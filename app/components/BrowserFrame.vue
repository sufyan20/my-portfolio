<script setup lang="ts">
// A screenshot shown inside a small browser window, linking to the live site.
defineProps<{ src: string; alt: string; url: string; width: number; height: number }>()
</script>

<template>
  <a
    :href="url"
    target="_blank"
    rel="noopener"
    class="group block overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent-500/10 dark:border-white/10 dark:bg-ink-800"
  >
    <div class="flex items-center gap-1.5 border-b border-slate-200 px-3 py-2 dark:border-white/10">
      <span class="size-2.5 rounded-full bg-red-400/80" />
      <span class="size-2.5 rounded-full bg-amber-400/80" />
      <span class="size-2.5 rounded-full bg-emerald-400/80" />
      <span class="ml-2 flex min-w-0 flex-1 items-center gap-1.5 truncate rounded-md bg-white px-2 py-0.5 text-[11px] text-slate-500 dark:bg-white/5 dark:text-slate-400">
        <AppIcon name="external" class="size-3 shrink-0" />
        {{ url.replace(/^https?:\/\//, '').replace(/\/$/, '') }}
      </span>
    </div>
    <div class="overflow-hidden">
      <img
        :src="src"
        :alt="alt"
        :width="width"
        :height="height"
        loading="lazy"
        decoding="async"
        class="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
      >
    </div>
  </a>
</template>
