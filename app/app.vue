<script setup lang="ts">
import { profile } from '~/data/profile'

const description = 'Full-stack software engineer (Laravel, Nuxt/Vue, AI) with 7+ years building web applications, SaaS products and APIs, and deep expertise in marketing platforms like myls.ch.'

// Link previews (WhatsApp, LinkedIn, Slack…) need full URLs, so build them from the address the page is served on.
const origin = useRequestURL().origin

useSeoMeta({
  title: `${profile.name} — ${profile.role}`,
  description,
  ogTitle: `${profile.name} — ${profile.role}`,
  ogDescription: description,
  ogImage: `${origin}/og.png`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: `${profile.name}, ${profile.role}`,
  ogUrl: origin,
  ogType: 'website',
  twitterCard: 'summary_large_image',
})
useHead({ link: [{ rel: 'canonical', href: origin }] })

// Move the card glow (.spotlight) with the mouse.
function onPointerMove(e: PointerEvent) {
  const card = (e.target as HTMLElement).closest<HTMLElement>('.spotlight')
  if (!card) return
  const r = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${e.clientX - r.left}px`)
  card.style.setProperty('--my', `${e.clientY - r.top}px`)
}

onMounted(() => {
  // Fade sections in as they scroll into view; cards in the same row come in one after another.
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        el.classList.add('is-visible')
        io.unobserve(el)
        // Once the entrance is done, drop the classes so hover effects run without delay.
        setTimeout(() => el.classList.remove('reveal', 'is-visible'), 1200)
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
  )
  document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
    if (!el.style.getPropertyValue('--i')) {
      const siblings = [...(el.parentElement?.children ?? [])].filter(c => c.classList.contains('reveal'))
      el.style.setProperty('--i', String(Math.max(0, siblings.indexOf(el))))
    }
    io.observe(el)
  })

  document.addEventListener('pointermove', onPointerMove, { passive: true })
})
onBeforeUnmount(() => document.removeEventListener('pointermove', onPointerMove))
</script>

<template>
  <div>
    <a href="#main" class="sr-only z-[60] rounded-full bg-accent-500 px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <HeroSection />
      <PlatformMarquee />
      <ServicesSection />
      <WorkSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </main>
    <!-- extra space at the bottom on phones, so the tab bar never covers the footer -->
    <footer class="border-t border-slate-200 pt-8 pb-[calc(max(0.75rem,env(safe-area-inset-bottom))+6rem)] lg:pb-8 dark:border-white/5">
      <div class="container-x flex flex-col items-center gap-4 text-sm text-slate-500 sm:flex-row sm:justify-between">
        <p>© {{ new Date().getFullYear() }} {{ profile.name }} · {{ profile.role }}</p>
        <div class="flex items-center gap-1">
          <a :href="profile.links.github" target="_blank" rel="noopener" class="grid size-10 place-items-center rounded-full transition hover:bg-slate-200/70 hover:text-slate-900 active:scale-90 dark:hover:bg-white/8 dark:hover:text-white" aria-label="GitHub"><AppIcon name="github" class="size-[18px]" /></a>
          <a :href="profile.whatsapp.url" target="_blank" rel="noopener" class="grid size-10 place-items-center rounded-full transition hover:bg-slate-200/70 hover:text-slate-900 active:scale-90 dark:hover:bg-white/8 dark:hover:text-white" aria-label="WhatsApp"><AppIcon name="whatsapp" class="size-[18px]" /></a>
          <a :href="`mailto:${profile.email}`" class="grid size-10 place-items-center rounded-full transition hover:bg-slate-200/70 hover:text-slate-900 active:scale-90 dark:hover:bg-white/8 dark:hover:text-white" aria-label="Email"><AppIcon name="mail" class="size-[18px]" /></a>
          <a href="#top" class="ml-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 font-medium transition hover:border-slate-300 hover:text-slate-900 active:scale-95 dark:border-white/10 dark:hover:border-white/25 dark:hover:text-white">
            <AppIcon name="up" class="size-4" /> Top
          </a>
        </div>
      </div>
    </footer>
    <WhatsAppButton />
  </div>
</template>
