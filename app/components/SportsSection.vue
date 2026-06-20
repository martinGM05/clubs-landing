<script setup lang="ts">
import { club } from '~/data/club'

onMounted(async () => {
  const g = await useGsap()
  if (!g) return
  const { gsap, ScrollTrigger } = g

  // Cada fila de deporte se anima al entrar en viewport
  gsap.utils.toArray<HTMLElement>('.sport-row').forEach((row, i) => {
    gsap.from(row, {
      scrollTrigger: {
        trigger: row,
        start: 'top 78%',
      },
      x: i % 2 === 0 ? -60 : 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })
  })
})
</script>

<template>
  <section id="sports" class="py-24 lg:py-32 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Encabezado -->
      <div class="text-center mb-20">
        <p class="text-xs tracking-[0.4em] uppercase text-club-gold mb-5 font-medium">
          Deportes
        </p>
        <h2
          class="font-heading font-light text-club-green"
          style="font-size: clamp(2.2rem, 4vw, 3.5rem);"
        >
          Disciplinas de alto nivel
        </h2>
      </div>

      <!-- Filas alternadas imagen + texto -->
      <div class="space-y-24">
        <div
          v-for="(sport, index) in club.sports"
          :key="sport.id"
          :class="[
            'sport-row grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center',
            index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : '',
          ]"
        >
          <!-- Imagen -->
          <div class="relative aspect-[4/3] overflow-hidden">
            <NuxtImg
              :src="sport.image"
              :alt="sport.name"
              class="w-full h-full object-cover"
              loading="lazy"
            />
            <!-- Borde decorativo offset -->
            <div
              :class="[
                'absolute w-full h-full border border-club-gold/30 -z-10',
                index % 2 === 0 ? 'top-4 left-4' : 'top-4 -left-4',
              ]"
            />
          </div>

          <!-- Texto -->
          <div :class="index % 2 === 1 ? 'lg:pl-8' : 'lg:pr-8'">
            <p class="text-xs tracking-[0.4em] uppercase text-club-gold mb-4 font-medium">
              0{{ index + 1 }}
            </p>
            <h3 class="font-heading font-light text-club-green mb-6"
              style="font-size: clamp(1.8rem, 3vw, 2.8rem);">
              {{ sport.name }}
            </h3>
            <div class="h-px w-12 bg-club-gold mb-6" />
            <p class="text-gray-500 text-base leading-relaxed font-light mb-8">
              {{ sport.description }}
            </p>
            <a
              :href="sport.href"
              class="inline-flex items-center gap-2 text-club-green text-sm tracking-widest uppercase font-medium hover:gap-4 transition-all duration-300"
            >
              Conocer más
              <Icon name="lucide:arrow-right" class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
