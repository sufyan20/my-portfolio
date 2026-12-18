<script setup lang="ts">
import { skills } from '~/data/profile'
</script>

<template>
  <section id="skills" class="border-y border-slate-200 bg-white py-16 sm:py-28 dark:border-white/5 dark:bg-ink-900/50">
    <div class="container-x">
      <div class="reveal max-w-2xl">
        <p class="eyebrow">Skills</p>
        <h2 class="section-title">The tools I use every day</h2>
      </div>

      <SwipeRow class="mt-8 sm:mt-12" :count="skills.length" grid="gap-5 sm:grid-cols-2 lg:grid-cols-3" label="Skills">
        <div
          v-for="(g, i) in skills"
          :key="g.group"
          class="reveal spotlight card p-6 sm:p-7"
          :class="i === 2 ? 'border-accent-500/40 bg-gradient-to-br from-accent-500/[0.07] to-transparent' : ''"
        >
          <h3 class="font-display text-lg font-semibold text-slate-900 dark:text-white">{{ g.group }}</h3>
          <div class="mt-4 flex flex-wrap gap-2">
            <span v-for="s in g.items" :key="s" class="chip"><BrandIcon :name="s" class="mr-1.5 size-3.5 shrink-0" />{{ s }}</span>
          </div>
        </div>
      </SwipeRow>
    </div>
  </section>
</template>
