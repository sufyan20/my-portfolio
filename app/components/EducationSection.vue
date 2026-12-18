<script setup lang="ts">
import { education } from '~/data/profile'
</script>

<template>
  <section id="education" class="py-16 sm:py-28">
    <div class="container-x">
      <div class="reveal max-w-2xl">
        <p class="eyebrow">Education</p>
        <h2 class="section-title">Master’s degree in Computer Science</h2>
      </div>

      <div class="mt-8 grid gap-6 sm:mt-12 lg:grid-cols-[1fr_1.4fr]">
        <!-- degree card -->
        <div class="reveal spotlight card relative overflow-hidden p-6 sm:p-8">
          <div class="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-sky-400/10 blur-2xl" />
          <div class="grid size-12 place-items-center rounded-xl bg-sky-400/10 text-sky-500 ring-1 ring-sky-400/25">
            <AppIcon name="cap" class="size-6" />
          </div>
          <h3 class="mt-5 font-display text-2xl font-semibold text-slate-900 dark:text-white">{{ education.degree }}</h3>
          <p class="mt-1 font-medium text-accent-600 dark:text-accent-300">{{ education.focus }}</p>
          <p class="mt-4 text-slate-700 dark:text-slate-200">{{ education.school }}</p>
          <p class="text-sm text-slate-500 dark:text-slate-400">{{ education.faculty }}</p>
          <div class="mt-5 flex flex-wrap gap-2">
            <span class="chip">{{ education.period }}</span>
            <span class="chip">{{ education.awarded }}</span>
          </div>
          <p class="mt-5 leading-relaxed text-slate-600 dark:text-slate-400">{{ education.note }}</p>
        </div>

        <!-- course highlights -->
        <SwipeRow :count="education.highlights.length" grid="gap-4 sm:grid-cols-2" label="Course highlights">
          <div v-for="h in education.highlights" :key="h.title" class="reveal spotlight card p-6">
            <h3 class="font-display font-semibold text-slate-900 dark:text-white">{{ h.title }}</h3>
            <ul class="mt-3 space-y-2">
              <li v-for="c in h.items" :key="c" class="flex gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                <AppIcon name="check" class="mt-0.5 size-4 shrink-0 text-accent-500" />
                <span>{{ c }}</span>
              </li>
            </ul>
          </div>
        </SwipeRow>
      </div>
    </div>
  </section>
</template>
