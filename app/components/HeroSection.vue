<script setup lang="ts">
import { profile, stats } from '~/data/profile'

// Rotate the highlighted word in the headline.
const wordIndex = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    wordIndex.value = (wordIndex.value + 1) % profile.rotatingWords.length
  }, 2600)
})
onBeforeUnmount(() => clearInterval(timer))

// Tilt the photo card slightly towards the mouse.
const tilt = ref('')
function onMove(e: MouseEvent) {
  const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  tilt.value = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
}
</script>

<template>
  <section id="top" class="relative overflow-hidden pt-[calc(env(safe-area-inset-top)+5.5rem)] pb-14 sm:pt-40 sm:pb-24">
    <!-- drifting glows and a faint grid -->
    <div class="pointer-events-none absolute inset-0 -z-10">
      <div class="blob absolute -top-40 left-[10%] h-[30rem] w-[40rem] rounded-full bg-accent-400/20 blur-3xl dark:bg-accent-500/15" />
      <div class="blob blob-delay absolute top-20 right-[-10%] h-[26rem] w-[32rem] rounded-full bg-sky-400/15 blur-3xl dark:bg-sky-500/10" />
      <div
        class="absolute inset-0 opacity-40 dark:opacity-30 [background-image:linear-gradient(to_right,rgb(148_163_184/0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgb(148_163_184/0.15)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)]"
      />
    </div>

    <div class="container-x grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
      <div>
        <!-- phones: a compact profile header, like in an app -->
        <div class="rise mb-6 flex items-center gap-4 sm:hidden" style="--i: 0">
          <div class="relative shrink-0">
            <div class="absolute -inset-1 rounded-[1.4rem] bg-gradient-to-br from-accent-400 to-sky-500 opacity-70 blur-md" />
            <img
              :src="profile.photo"
              :alt="`Portrait of ${profile.name}`"
              width="160"
              height="160"
              class="relative size-[4.5rem] rounded-[1.2rem] object-cover object-top ring-2 ring-white dark:ring-ink-900"
            >
            <span class="absolute -right-1 -bottom-1 size-4 rounded-full bg-emerald-400 ring-[3px] ring-slate-50 dark:ring-ink-950" aria-hidden="true" />
          </div>
          <div class="min-w-0">
            <p class="font-display text-lg leading-tight font-semibold text-slate-900 dark:text-white">{{ profile.name }}</p>
            <p class="mt-0.5 text-[13px] text-slate-500 dark:text-slate-400">{{ profile.role }}</p>
          </div>
        </div>

        <p class="rise chip gap-2 !py-1.5" style="--i: 0">
          <span class="relative flex size-2">
            <span class="absolute inline-flex size-full animate-ping rounded-full bg-accent-400 opacity-60" />
            <span class="relative inline-flex size-2 rounded-full bg-accent-500" />
          </span>
          {{ profile.availability }}
        </p>

        <h1 class="rise mt-6 font-display text-[2rem] leading-[1.12] font-semibold tracking-tight text-slate-900 min-[400px]:text-4xl sm:text-5xl xl:text-6xl dark:text-white" style="--i: 1">
          I build
          <span class="relative inline-grid overflow-hidden align-bottom sm:whitespace-nowrap">
            <Transition name="word" mode="out-in">
              <!-- the shimmer sits on the inner span, so Vue only times the short word transition -->
              <span :key="wordIndex" class="pb-1">
                <span class="text-shine bg-gradient-to-r from-accent-500 via-sky-500 to-accent-500 bg-clip-text text-transparent dark:from-accent-300 dark:via-sky-400 dark:to-accent-300">{{ profile.rotatingWords[wordIndex] }}</span>
              </span>
            </Transition>
          </span>
          <br>
          that businesses rely on.
        </h1>

        <p class="rise mt-5 max-w-xl text-[15px] leading-relaxed text-pretty text-slate-600 sm:mt-6 sm:text-lg dark:text-slate-400" style="--i: 2">
          {{ profile.intro }}
        </p>

        <div class="rise mt-7 grid gap-3 min-[380px]:grid-cols-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center" style="--i: 3">
          <a href="#contact" class="btn-primary group !py-3.5 sm:!py-3">
            Let’s work together
            <AppIcon name="arrow" class="size-4 transition group-hover:translate-x-1" />
          </a>
          <a :href="profile.whatsapp.url" target="_blank" rel="noopener" class="btn-ghost group !py-3.5 sm:!py-3">
            <AppIcon name="whatsapp" class="size-4 text-[#25D366] transition group-hover:scale-110" />
            WhatsApp me
          </a>
        </div>

        <div class="rise mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400" style="--i: 4">
          <span class="inline-flex items-center gap-2"><AppIcon name="pin" class="size-4 text-accent-500" />{{ profile.location }}</span>
          <span class="inline-flex items-center gap-2"><AppIcon name="clock" class="size-4 text-accent-500" />{{ profile.timezone }}</span>
        </div>
      </div>

      <div class="rise relative order-first mx-auto hidden w-48 sm:block lg:order-none lg:w-52 xl:w-56" style="--i: 2">
        <!-- rotating gradient ring behind the photo -->
        <div class="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[conic-gradient(from_0deg,rgb(45_212_191/0.45),rgb(56_189_248/0.3),transparent,rgb(45_212_191/0.45))] opacity-70 blur-2xl motion-safe:animate-[spin_14s_linear_infinite]" />

        <div
          class="card overflow-hidden !rounded-[1.75rem] p-2 transition-transform duration-200 ease-out will-change-transform"
          :style="{ transform: tilt }"
          @mousemove="onMove"
          @mouseleave="tilt = ''"
        >
          <img
            :src="profile.photo"
            :alt="`Portrait of ${profile.name}`"
            width="600"
            height="700"
            class="aspect-[4/5] w-full rounded-[1.35rem] object-cover object-top"
          >
          <div class="flex items-center justify-between gap-2 px-3 py-3">
            <div>
              <p class="font-display text-sm font-semibold whitespace-nowrap text-slate-900 sm:text-base dark:text-white">{{ profile.name }}</p>
              <p class="hidden text-xs text-slate-500 sm:block dark:text-slate-400">{{ profile.role }}</p>
            </div>
          </div>
        </div>

        <!-- floating badges -->
        <div class="float card absolute top-8 -left-16 hidden sm:flex lg:-left-20 items-center gap-2.5 !rounded-xl px-3.5 py-2.5 shadow-lg sm:-left-14">
          <span class="grid size-8 place-items-center rounded-lg bg-accent-500/15 text-accent-600 dark:text-accent-300"><AppIcon name="sparkles" class="size-4" /></span>
          <span class="text-xs leading-tight"><b class="block text-slate-900 dark:text-white">OpenAI + Gemini</b><span class="text-slate-500">AI features</span></span>
        </div>
        <div class="float float-delay card absolute -right-16 bottom-20 hidden sm:flex lg:-right-14 items-center gap-2.5 !rounded-xl px-3.5 py-2.5 shadow-lg sm:-right-12">
          <span class="flex -space-x-1.5 text-slate-900 dark:text-white"><span v-for="b in ['Google', 'Apple', 'Meta']" :key="b" class="grid size-7 place-items-center rounded-full bg-white ring-2 ring-white dark:bg-ink-800 dark:ring-ink-900"><BrandIcon :name="b" class="size-3.5" /></span></span>
          <span class="text-xs leading-tight"><b class="block text-slate-900 dark:text-white">12+ platform APIs</b><span class="text-slate-500">Google, Apple, Meta…</span></span>
        </div>
      </div>
    </div>

    <div class="container-x mt-10 sm:mt-20">
      <dl class="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div
          v-for="(s, i) in stats"
          :key="s.label"
          class="reveal spotlight card flex flex-col-reverse justify-end px-4 py-4 transition sm:px-6 sm:py-5 hover:-translate-y-1 hover:border-accent-500/40"
          :style="{ '--i': i }"
        >
          <dt class="mt-1 text-xs leading-snug text-slate-500 sm:text-sm dark:text-slate-400">{{ s.label }}</dt>
          <dd class="bg-gradient-to-br from-slate-900 to-slate-600 bg-clip-text font-display text-[1.75rem] leading-none font-semibold text-transparent sm:text-4xl dark:from-white dark:to-slate-400">
            <CountUp :to="s.value" :suffix="s.suffix" />
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
