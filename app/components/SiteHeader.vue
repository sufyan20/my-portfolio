<script setup lang="ts">
import { profile } from '~/data/profile'

// Desktop: links in the top bar.
const links = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

// Phones and tablets: an app-style tab bar at the bottom. Each tab covers one or more sections.
const tabs = [
  { href: '#top', label: 'Home', icon: 'home', sections: ['', '#top'] },
  { href: '#services', label: 'Services', icon: 'grid', sections: ['#services'] },
  { href: '#work', label: 'Work', icon: 'briefcase', sections: ['#work'] },
  { href: '#experience', label: 'Resume', icon: 'resume', sections: ['#experience', '#skills', '#education'] },
  { href: '#contact', label: 'Contact', icon: 'chat', sections: ['#contact'] },
]

const scrolled = ref(false)
const progress = ref(0)
const active = ref('')
const isDark = ref(true)
const tabIndex = computed(() => Math.max(0, tabs.findIndex(t => t.sections.includes(active.value))))

// While the page scrolls to a tapped tab, keep that tab active instead of every section passed on the way.
let lockUntil = 0

function setThemeColor() {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', isDark.value ? '#07090f' : '#f8fafc')
}

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  setThemeColor()
  try {
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  } catch {}
}

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrolled.value = window.scrollY > 10
  progress.value = max > 0 ? window.scrollY / max : 0
  if (Date.now() < lockUntil) return

  // The active section is the last one whose top has passed a third of the screen.
  let current = ''
  for (const l of links) {
    const el = document.querySelector(l.href)
    if (el && el.getBoundingClientRect().top < window.innerHeight / 3) current = l.href
  }
  // At the very bottom, the last section is active even if it is short.
  if (max > 0 && window.scrollY >= max - 4) current = links[links.length - 1]!.href
  active.value = current
}

function onTab(href: string) {
  active.value = href === '#top' ? '' : href
  lockUntil = Date.now() + 900
  // A tiny tap feedback on Android phones.
  navigator.vibrate?.(8)
}

onMounted(() => {
  isDark.value = document.documentElement.classList.contains('dark')
  setThemeColor()
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300"
    :class="scrolled
      ? 'border-b border-slate-200/80 bg-slate-50/80 backdrop-blur-xl backdrop-saturate-150 dark:border-white/8 dark:bg-ink-950/75'
      : 'border-b border-transparent'"
  >
    <!-- reading progress -->
    <div
      class="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-gradient-to-r from-accent-400 to-sky-400 transition-opacity lg:top-0 lg:bottom-auto"
      :class="scrolled ? 'opacity-100' : 'opacity-0'"
      :style="{ transform: `scaleX(${progress})` }"
    />

    <nav class="container-x flex h-14 items-center justify-between sm:h-16" aria-label="Main">
      <a href="#top" class="group flex items-center gap-2.5 font-display text-base font-semibold text-slate-900 sm:text-lg dark:text-white">
        <span class="grid size-8 place-items-center rounded-[10px] bg-gradient-to-br from-accent-400 to-sky-500 text-sm font-bold text-ink-950 shadow-md shadow-accent-500/20 transition group-hover:rotate-6 group-hover:scale-110">SS</span>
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
          :aria-current="active === l.href ? 'true' : undefined"
        >{{ l.label }}</a>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="grid size-10 place-items-center rounded-full text-slate-600 transition hover:bg-slate-200/70 hover:text-slate-900 active:scale-90 dark:text-slate-400 dark:hover:bg-white/8 dark:hover:text-white"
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
      </div>
    </nav>
  </header>

  <!-- app-style tab bar (phones and tablets) -->
  <nav
    class="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
    aria-label="Sections"
  >
    <div class="mx-auto max-w-md rounded-[1.6rem] border border-slate-200/80 bg-white/75 p-1.5 shadow-[0_8px_32px_rgb(15_23_42/0.14)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/10 dark:bg-ink-800/70 dark:shadow-[0_8px_32px_rgb(0_0_0/0.5)]">
      <div class="relative grid grid-cols-5">
        <!-- sliding highlight behind the active tab -->
        <span
          class="pointer-events-none absolute inset-y-0 left-0 w-1/5 px-0.5 transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
          :style="{ transform: `translateX(${tabIndex * 100}%)` }"
          aria-hidden="true"
        >
          <span class="block h-full rounded-[1.2rem] bg-accent-500/12 ring-1 ring-accent-500/20 dark:bg-accent-400/12" />
        </span>
        <a
          v-for="(t, i) in tabs"
          :key="t.href"
          :href="t.href"
          class="relative flex flex-col items-center gap-0.5 rounded-[1.2rem] py-2 text-[10.5px] font-semibold tracking-wide transition active:scale-90"
          :class="tabIndex === i ? 'text-accent-600 dark:text-accent-300' : 'text-slate-500 dark:text-slate-400'"
          :aria-current="tabIndex === i ? 'true' : undefined"
          @click="onTab(t.href)"
        >
          <AppIcon :name="t.icon" class="size-[22px] transition-transform duration-300" :class="tabIndex === i ? '-translate-y-px scale-110' : ''" />
          {{ t.label }}
        </a>
      </div>
    </div>
  </nav>
</template>
