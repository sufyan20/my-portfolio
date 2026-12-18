<script setup lang="ts">
import { caseStudy } from '~/data/profile'
</script>

<template>
  <section id="work" class="border-y border-slate-200 bg-white py-20 sm:py-28 dark:border-white/5 dark:bg-ink-900/50">
    <div class="container-x">
      <div class="reveal flex flex-wrap items-end justify-between gap-6">
        <div class="max-w-2xl">
          <p class="eyebrow">Featured work</p>
          <h2 class="section-title">{{ caseStudy.name }}: local marketing, end to end</h2>
        </div>
        <a :href="caseStudy.url" target="_blank" rel="noopener" class="btn-ghost">
          Visit myls.ch
          <AppIcon name="external" class="size-4" />
        </a>
      </div>

      <div class="mt-12 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div class="reveal spotlight card flex flex-col p-5 sm:p-8">
          <BrowserFrame
            class="mb-6"
            :src="caseStudy.screenshot.src"
            :width="caseStudy.screenshot.width"
            :height="caseStudy.screenshot.height"
            :url="caseStudy.url"
            alt="The myls.ch homepage"
          />
          <div class="flex flex-wrap gap-2">
            <span class="chip">{{ caseStudy.company }}</span>
            <span class="chip">{{ caseStudy.period }}</span>
          </div>
          <p class="mt-6 leading-relaxed text-slate-600 dark:text-slate-400">{{ caseStudy.summary }}</p>
          <h3 class="mt-8 font-display font-semibold text-slate-900 dark:text-white">My role</h3>
          <p class="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">{{ caseStudy.role }}</p>
          <h3 class="mt-8 font-display font-semibold text-slate-900 dark:text-white">Tech</h3>
          <div class="mt-3 flex flex-wrap gap-2">
            <span v-for="t in caseStudy.stack" :key="t" class="chip">{{ t }}</span>
          </div>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div
            v-for="(m, i) in caseStudy.modules"
            :key="m.title"
            class="reveal spotlight card relative overflow-hidden p-6"
          >
            <span class="absolute top-5 right-5 font-display text-sm font-medium text-slate-300 dark:text-slate-600">0{{ i + 1 }}</span>
            <h3 class="pr-8 font-display font-semibold text-slate-900 dark:text-white">{{ m.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{{ m.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
