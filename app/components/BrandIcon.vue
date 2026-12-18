<script setup lang="ts">
// Brand logo for a platform name, in the brand's color.
// Logos come from Simple Icons. LinkedIn, Bing and OpenAI are not in Simple Icons,
// so they get a small tile in their brand color with letters instead.
import {
  siApple, siFacebook, siGoogle, siGooglegemini, siGooglemaps, siInstagram,
  siMeta, siThreads, siTiktok, siTripadvisor, siWordpress, siX,
} from 'simple-icons'

const props = defineProps<{ name: string }>()

type Brand = { path: string; hex: string } | { text: string; hex: string; textColor?: string }

// Brands whose color is black use the text color instead, so they stay visible in dark mode.
const mono = (icon: { path: string }) => ({ path: icon.path, hex: 'currentColor' })
const color = (icon: { path: string; hex: string }) => ({ path: icon.path, hex: `#${icon.hex}` })

const brands: Record<string, Brand> = {
  'google': color(siGoogle),
  'google business profile': color(siGoogle),
  'google maps': color(siGooglemaps),
  'apple': mono(siApple),
  'apple business connect': mono(siApple),
  'facebook': color(siFacebook),
  'instagram': color(siInstagram),
  'meta': color(siMeta),
  'meta (facebook & instagram)': color(siMeta),
  'tiktok': mono(siTiktok),
  'x': mono(siX),
  'x (twitter)': mono(siX),
  'x & threads': mono(siX),
  'threads': mono(siThreads),
  'tripadvisor': color(siTripadvisor),
  'wordpress': color(siWordpress),
  'google gemini': color(siGooglegemini),
  'linkedin': { text: 'in', hex: '#0A66C2' },
  'bing places': { text: 'b', hex: '#008373' },
  'openai': { text: 'AI', hex: 'currentColor' },
  'openai api': { text: 'AI', hex: 'currentColor' },
}

const brand = computed(() => brands[props.name.toLowerCase()])
</script>

<template>
  <svg v-if="brand && 'path' in brand" viewBox="0 0 24 24" :fill="brand.hex" role="img" :aria-label="name">
    <path :d="brand.path" />
  </svg>
  <span
    v-else-if="brand"
    class="inline-grid place-items-center rounded-[22%] font-sans leading-none font-bold"
    :class="brand.hex === 'currentColor' ? 'bg-slate-900 text-white dark:bg-white dark:text-ink-950' : 'text-white'"
    :style="brand.hex === 'currentColor' ? undefined : { backgroundColor: brand.hex }"
    role="img"
    :aria-label="name"
  >
    <span class="text-[0.6rem]">{{ brand.text }}</span>
  </span>
</template>
