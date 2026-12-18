<script setup lang="ts">
import { profile } from '~/data/profile'

const description = 'Full-stack software engineer (Laravel, Nuxt/Vue, AI) with 7+ years building web applications, SaaS products and APIs, and deep expertise in marketing platforms like myls.ch.'

useSeoMeta({
  title: `${profile.name} — ${profile.role}`,
  description,
  ogTitle: `${profile.name} — ${profile.role}`,
  ogDescription: description,
  ogImage: profile.photo,
  ogType: 'website',
  twitterCard: 'summary',
})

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
    <SiteHeader />
    <main>
      <HeroSection />
      <PlatformMarquee />
      <ServicesSection />
      <WorkSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </main>
    <footer class="border-t border-slate-200 py-8 dark:border-white/5">
      <div class="container-x flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
        <p>© {{ new Date().getFullYear() }} {{ profile.name }}</p>
        <p>Built with Nuxt &amp; Tailwind CSS</p>
      </div>
    </footer>
    <WhatsAppButton />
  </div>
</template>
