<script setup lang="ts">
import { services } from '~/data/profile'
</script>

<template>
  <section id="services" class="py-16 sm:py-28">
    <div class="container-x">
      <div class="reveal max-w-2xl">
        <p class="eyebrow">What I can build for you</p>
        <h2 class="section-title">Software of all kinds, with deep expertise in marketing platforms.</h2>
        <p class="mt-4 text-base leading-relaxed text-pretty text-slate-600 sm:text-lg dark:text-slate-400">
          I build complete web applications, SaaS products and APIs. Most of my experience is in marketing software, so if your company helps businesses get found online, I already know your problems: flaky platform APIs, token refreshes, review sync, resellers, and turning AI into features customers pay for.
        </p>
      </div>

      <SwipeRow class="mt-8 sm:mt-12" :count="services.length" grid="gap-5 sm:grid-cols-2 lg:grid-cols-3" label="Services">
        <article
          v-for="s in services"
          :key="s.title"
          class="reveal spotlight card group relative p-6 transition sm:p-7 hover:-translate-y-1 hover:border-accent-500/40"
          :class="s.featured ? '!border-accent-500/50 bg-gradient-to-br from-accent-500/[0.08] to-transparent' : ''"
        >
          <div class="grid size-11 place-items-center rounded-xl bg-accent-500/10 text-accent-600 ring-1 ring-accent-500/20 transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-accent-500 group-hover:text-ink-950 dark:text-accent-300 dark:group-hover:text-ink-950">
            <AppIcon :name="s.icon" class="size-5" />
          </div>
          <span v-if="s.featured" class="chip absolute top-6 right-6 sm:top-7 sm:right-7!border-accent-500/40 !bg-accent-500/10 !text-accent-700 dark:!text-accent-300">My specialty</span>
          <h3 class="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-white">{{ s.title }}</h3>
          <p class="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">{{ s.text }}</p>
        </article>
      </SwipeRow>
    </div>
  </section>
</template>
