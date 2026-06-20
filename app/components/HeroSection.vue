<script setup lang="ts">
import { club } from '~/data/club'

onMounted(async () => {
  const g = await useGsap()
  if (!g) return
  const { gsap } = g

  // Animación de entrada en cascada para los elementos del hero
  gsap.from('.hero-el', {
    y: 40,
    opacity: 0,
    stagger: 0.18,
    duration: 1.2,
    ease: 'power3.out',
    delay: 0.3,
  })

  // Animación sutil del indicador de scroll
  gsap.to('.scroll-indicator', {
    y: 8,
    repeat: -1,
    yoyo: true,
    duration: 1.4,
    ease: 'sine.inOut',
  })
})
</script>

<template>
  <section
    class="relative h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden"
    aria-label="Hero del Club Campestre Teziutlán"
  >
    <!-- Imagen de fondo -->
    <div class="absolute inset-0">
      <NuxtImg
        :src="club.hero.image"
        :alt="club.name"
        class="w-full h-full object-cover"
        loading="eager"
        fetchpriority="high"
      />
      <!-- Overlay degradado para legibilidad -->
      <div
        class="absolute inset-0 bg-gradient-to-b from-black/65 via-black/40 to-black/75"
      />
    </div>

    <!-- Contenido central -->
    <div class="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
      <!-- Año de fundación -->
      <p class="hero-el text-xs tracking-[0.5em] uppercase text-white/60 mb-8 font-light">
        Fundado en {{ club.founding }}
      </p>

      <!-- Nombre del club -->
      <h1 class="hero-el font-heading font-light leading-[0.95] mb-8 whitespace-pre-line"
        style="font-size: clamp(3rem, 8vw, 7rem);">
        {{ club.hero.headline }}
      </h1>

      <!-- Separador decorativo -->
      <div class="hero-el flex items-center justify-center gap-4 mb-8">
        <div class="h-px w-16 bg-club-gold/60" />
        <div class="w-1.5 h-1.5 rounded-full bg-club-gold/60" />
        <div class="h-px w-16 bg-club-gold/60" />
      </div>

      <!-- Tagline -->
      <p class="hero-el text-lg md:text-xl text-white/75 font-light tracking-wide mb-12 max-w-xl mx-auto">
        {{ club.hero.subheadline }}
      </p>

      <!-- CTAs -->
      <div class="hero-el flex flex-col sm:flex-row gap-4 justify-center">
        <a
          :href="club.hero.cta.primaryHref"
          class="bg-white text-club-green px-10 py-4 text-sm tracking-widest uppercase font-medium hover:bg-club-cream transition-colors duration-300"
        >
          {{ club.hero.cta.primary }}
        </a>
        <a
          :href="club.hero.cta.secondaryHref"
          class="border border-white/60 text-white px-10 py-4 text-sm tracking-widest uppercase font-light hover:bg-white/10 transition-colors duration-300"
        >
          {{ club.hero.cta.secondary }}
        </a>
      </div>
    </div>

    <!-- Stats bar en la parte inferior -->
    <div class="absolute bottom-0 inset-x-0 bg-club-green/90 backdrop-blur-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4">
        <div
          v-for="(stat, i) in club.stats"
          :key="i"
          :class="[
            'py-5 text-center',
            i < club.stats.length - 1 ? 'border-r border-white/15' : '',
          ]"
        >
          <p class="font-heading text-2xl md:text-3xl text-white font-light">{{ stat.value }}</p>
          <p class="text-xs text-white/50 tracking-wide mt-0.5">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <!-- Indicador de scroll -->
    <div class="scroll-indicator absolute bottom-28 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2">
      <p class="text-[10px] tracking-[0.3em] uppercase text-white/40">Scroll</p>
      <div class="w-px h-10 bg-gradient-to-b from-white/30 to-transparent" />
    </div>
  </section>
</template>
