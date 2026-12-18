<script setup lang="ts">
import { profile } from '~/data/profile'

const links = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

const open = ref(false)
const scrolled = ref(false)
const progress = ref(0)
const active = ref('')
const isDark = ref(true)

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  try {
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  } catch {}
}

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrolled.value = window.scrollY > 10
  progress.value = max > 0 ? window.scrollY / max : 0

  // The active link is the last section whose top has passed a third of the screen.
  let current = ''
  for (const l of links) {
    const el = document.querySelector(l.href)
    if (el && el.getBoundingClientRect().top < window.innerHeight / 3) current = l.href
  }
  active.value = current
}

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="scrolled || open
      ? 'border-b border-slate-200/80 bg-slate-50/80 backdrop-blur-xl dark:border-white/8 dark:bg-ink-950/75'
      : 'border-b border-transparent'"
  >
    <!-- reading progress -->
    <div
      class="absolute top-0 left-0 h-0.5 origin-left bg-gradient-to-r from-accent-400 to-sky-400"
      :style="{ width: '100%', transform: `scaleX(${progress})` }"
    />

    <nav class="container-x flex h-16 items-center justify-between">
      <a href="#top" class="group flex items-center gap-2.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
        <span class="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-accent-400 to-sky-500 text-sm font-bold text-ink-950 transition group-hover:rotate-6 group-hover:scale-110">SS</span>
        <span class="whitespace-nowrap">{{ profile.name }}</span>
      </a>

      <div class="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/60 p-1 lg:flex dark:border-white/8 dark:bg-white/[0.03]">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          class="rounded-full px-4 py-1.5 text-sm font-medium transition"
          :class="active === l.href
            ? 'bg-slate-900 text-white dark:bg-white dark:text-ink-950'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'"
        >{{ l.label }}</a>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full text-slate-600 transition hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/8 dark:hover:text-white"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <Transition
            mode="out-in"
            enter-from-class="rotate-90 scale-50 opacity-0"
            leave-to-class="-rotate-90 scale-50 opacity-0"
            enter-active-class="transition duration-200"
            leave-active-class="transition duration-150"
          >
            <AppIcon :key="String(isDark)" :name="isDark ? 'sun' : 'moon'" class="size-5" />
          </Transition>
        </button>
        <a href="#contact" class="btn-primary hidden !py-2.5 sm:inline-flex">Let’s talk</a>
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full text-slate-700 lg:hidden dark:text-slate-300"
          :aria-expanded="open"
          aria-label="Menu"
          @click="open = !open"
        >
          <AppIcon :name="open ? 'close' : 'menu'" class="size-5" />
        </button>
      </div>
    </nav>

    <Transition
      enter-from-class="-translate-y-2 opacity-0"
      leave-to-class="-translate-y-2 opacity-0"
      enter-active-class="transition duration-200"
      leave-active-class="transition duration-150"
    >
      <div v-if="open" class="container-x pb-5 lg:hidden">
        <a
          v-for="l in links"
          :key="l.href"
          :href="l.href"
          class="block rounded-xl px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-white/5"
          :class="active === l.href ? 'text-accent-600 dark:!text-accent-300' : ''"
          @click="open = false"
        >{{ l.label }}</a>
      </div>
    </Transition>
  </header>
</template>
