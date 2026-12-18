<script setup lang="ts">
import { profile } from '~/data/profile'

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {}
}
</script>

<template>
  <section id="contact" class="py-20 sm:py-28">
    <div class="container-x">
      <div class="reveal relative overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-16 sm:px-16 dark:border dark:border-white/8">
        <div class="blob pointer-events-none absolute -top-32 left-1/4 h-80 w-[36rem] rounded-full bg-accent-500/25 blur-3xl" />
        <div class="blob blob-delay pointer-events-none absolute -bottom-40 right-0 h-80 w-[30rem] rounded-full bg-sky-500/20 blur-3xl" />

        <div class="relative text-center">
          <p class="eyebrow !text-accent-300">Contact</p>
          <h2 class="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Need software built? Let’s talk.
          </h2>
          <p class="mx-auto mt-5 max-w-xl text-lg text-slate-400">
            A new web app, an AI feature, or a marketing platform: tell me what you are building, and I’ll reply within a day.
          </p>
        </div>

        <div class="relative mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          <a
            :href="profile.whatsapp.url"
            target="_blank"
            rel="noopener"
            class="spotlight group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-[#25D366]/50"
          >
            <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 transition group-hover:scale-110">
              <AppIcon name="whatsapp" class="size-6" />
            </span>
            <span class="min-w-0 text-left">
              <span class="block text-sm text-slate-400">WhatsApp</span>
              <span class="block font-display text-lg font-semibold text-white">{{ profile.whatsapp.display }}</span>
            </span>
            <AppIcon name="arrow" class="ml-auto size-5 shrink-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-white" />
          </a>

          <div class="spotlight group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-accent-400/50">
            <a :href="`mailto:${profile.email}`" class="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-500 text-ink-950 shadow-lg shadow-accent-500/25 transition group-hover:scale-110" aria-label="Send an email">
              <AppIcon name="mail" class="size-6" />
            </a>
            <a :href="`mailto:${profile.email}`" class="min-w-0 text-left">
              <span class="block text-sm text-slate-400">Email</span>
              <span class="block font-display text-base font-semibold break-all text-white">{{ profile.email }}</span>
            </a>
            <button
              type="button"
              class="ml-auto shrink-0 rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-white/30 hover:text-white"
              @click="copyEmail"
            >{{ copied ? 'Copied!' : 'Copy' }}</button>
          </div>
        </div>

        <div class="relative mt-8 flex flex-wrap justify-center gap-3">
          <a :href="profile.links.github" target="_blank" rel="noopener" class="btn-ghost !border-white/15 !text-white hover:!bg-white/5">
            <AppIcon name="github" class="size-4" />
            GitHub
          </a>
          <a v-if="profile.links.linkedin" :href="profile.links.linkedin" target="_blank" rel="noopener" class="btn-ghost !border-white/15 !text-white hover:!bg-white/5">
            <AppIcon name="linkedin" class="size-4" />
            LinkedIn
          </a>
          <a v-if="profile.cv" :href="profile.cv" download class="btn-ghost !border-white/15 !text-white hover:!bg-white/5">
            <AppIcon name="download" class="size-4" />
            Download CV
          </a>
        </div>

        <p class="relative mt-8 flex items-center justify-center gap-2 text-sm text-slate-400">
          <AppIcon name="pin" class="size-4 text-accent-400" />
          {{ profile.location }} · {{ profile.timezone }}
        </p>
      </div>
    </div>
  </section>
</template>
