<script setup lang="ts">
import { education, experience, testimonial } from '~/data/profile'
</script>

<template>
  <section id="experience" class="py-16 sm:py-28">
    <div class="container-x grid gap-14 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <div class="reveal">
          <p class="eyebrow">Experience</p>
          <h2 class="section-title">7+ years as a full-stack developer</h2>
        </div>

        <ol class="mt-8 space-y-10 sm:mt-12 border-l border-slate-200 dark:border-white/10">
          <li v-for="job in experience" :key="job.company" class="reveal relative pl-6 sm:pl-8">
            <span class="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-accent-500 bg-slate-50 dark:bg-ink-950" />
            <p v-if="job.period" class="text-sm font-medium text-accent-600 dark:text-accent-300">{{ job.period }}</p>
            <h3 class="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">{{ job.role }}</h3>
            <p class="text-slate-500 dark:text-slate-400">{{ job.company }} · {{ job.place }}</p>
            <ul class="mt-4 space-y-2.5">
              <li v-for="p in job.points" :key="p" class="flex gap-3 leading-relaxed text-slate-600 dark:text-slate-400">
                <AppIcon name="check" class="mt-1 size-4 shrink-0 text-accent-500" />
                <span>{{ p }}</span>
              </li>
            </ul>
            <BrowserFrame
              v-if="job.screenshot && job.url"
              class="pressable mt-5 max-w-md"
              :src="job.screenshot.src"
              :width="job.screenshot.width"
              :height="job.screenshot.height"
              :url="job.url"
              :alt="`${job.company}: web portal and mobile app`"
            />
          </li>
        </ol>
      </div>

      <div class="space-y-6 lg:pt-24">
        <figure class="reveal spotlight card relative overflow-hidden p-8">
          <div class="absolute -top-6 -right-2 font-display text-[9rem] leading-none text-accent-500/10 select-none">“</div>
          <blockquote class="relative font-display text-xl leading-snug font-medium text-slate-900 dark:text-white">
            “{{ testimonial.quote }}”
          </blockquote>
          <figcaption class="mt-5 text-sm text-slate-500 dark:text-slate-400">
            <span class="font-semibold text-slate-700 dark:text-slate-200">{{ testimonial.author }}</span><br>
            {{ testimonial.title }}
          </figcaption>
        </figure>

        <div class="reveal spotlight card flex gap-4 p-6">
          <div class="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-400/10 text-amber-500 ring-1 ring-amber-400/25">
            <AppIcon name="award" class="size-5" />
          </div>
          <div>
            <h3 class="font-display font-semibold text-slate-900 dark:text-white">Employee of the Month</h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">Schuja GmbH, December 2020 — for outstanding work in Vue.js development.</p>
          </div>
        </div>

        <a href="#education" class="reveal spotlight card pressable group flex gap-4 p-6 hover:border-sky-400/40">
          <div class="grid size-11 shrink-0 place-items-center rounded-xl bg-sky-400/10 text-sky-500 ring-1 ring-sky-400/25">
            <AppIcon name="cap" class="size-5" />
          </div>
          <div>
            <h3 class="font-display font-semibold text-slate-900 dark:text-white">{{ education.degree }}</h3>
            <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">{{ education.school }}</p>
            <p class="mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent-600 dark:text-accent-300">
              See education <AppIcon name="arrow" class="size-3.5 transition group-hover:translate-x-1" />
            </p>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>
