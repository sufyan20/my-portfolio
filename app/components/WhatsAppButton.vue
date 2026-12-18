<script setup lang="ts">
import { profile } from '~/data/profile'

// Show the button once the visitor has scrolled past the hero.
const visible = ref(false)
function onScroll() {
  visible.value = window.scrollY > 500
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <Transition
    enter-from-class="translate-y-6 opacity-0 scale-75"
    leave-to-class="translate-y-6 opacity-0 scale-75"
    enter-active-class="transition duration-300 ease-out"
    leave-active-class="transition duration-200 ease-in"
  >
    <a
      v-if="visible"
      :href="profile.whatsapp.url"
      target="_blank"
      rel="noopener"
      class="group fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-[#25D366]/30 transition hover:pr-5"
      aria-label="Chat on WhatsApp"
    >
      <span class="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.5s]" />
      <AppIcon name="whatsapp" class="size-6" />
      <span class="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40">Chat on WhatsApp</span>
    </a>
  </Transition>
</template>
