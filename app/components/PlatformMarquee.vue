<script setup lang="ts">
import { platforms } from '~/data/profile'
</script>

<template>
  <section aria-label="Platforms I have integrated" class="border-y border-slate-200 py-6 dark:border-white/5">
    <p class="container-x mb-4 text-center text-xs font-medium tracking-[0.2em] text-slate-400 uppercase">
      Platforms & APIs I have integrated
    </p>
    <div class="marquee-wrap relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div class="marquee flex w-max gap-3">
        <!-- the list twice, so the loop is seamless -->
        <span
          v-for="(p, i) in [...platforms, ...platforms]"
          :key="i"
          :aria-hidden="i >= platforms.length"
          class="chip !px-4 !py-2 !text-sm whitespace-nowrap"
        >
          <BrandIcon :name="p" class="mr-2 size-5 shrink-0" />{{ p }}
        </span>
      </div>
    </div>
  </section>
</template>
