<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'
import { club } from '~/data/club'

const gridRef = ref<HTMLElement | null>(null)
const visible = ref(false)

// Dispara la animación CSS cuando el grid entra en el viewport
useIntersectionObserver(
  gridRef,
  ([{ isIntersecting }]) => {
    if (isIntersecting) visible.value = true
  },
  { threshold: 0.1 },
)
</script>

<template>
  <section id="facilities" class="py-24 lg:py-32 bg-club-cream">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Encabezado de sección -->
      <div class="text-center mb-16 lg:mb-20">
        <p class="text-xs tracking-[0.4em] uppercase text-club-gold mb-5 font-medium">
          Instalaciones
        </p>
        <h2
          class="font-heading font-light text-club-green mb-5"
          style="font-size: clamp(2.2rem, 4vw, 3.5rem);"
        >
          Espacios de excelencia
        </h2>
        <p class="text-gray-500 text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed">
          Infraestructura de clase mundial diseñada para elevar tu experiencia deportiva y social.
        </p>
      </div>

      <!-- Grid de instalaciones -->
      <div
        ref="gridRef"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        <article
          v-for="(facility, i) in club.facilities"
          :key="facility.id"
          :class="[
            'group bg-white overflow-hidden hover:shadow-2xl cursor-pointer',
            'transition-all duration-700',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
          ]"
          :style="{ transitionDelay: visible ? `${i * 90}ms` : '0ms' }"
        >
          <!-- Imagen -->
          <div class="relative h-52 overflow-hidden">
            <NuxtImg
              :src="facility.image"
              :alt="facility.name"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              loading="lazy"
            />
            <!-- Icono flotante -->
            <div class="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2.5">
              <Icon :name="facility.icon" class="w-4 h-4 text-club-green" />
            </div>
          </div>

          <!-- Contenido -->
          <div class="p-6">
            <h3 class="font-heading text-2xl text-club-green font-light mb-2">
              {{ facility.name }}
            </h3>
            <p class="text-gray-500 text-sm leading-relaxed mb-5">
              {{ facility.description }}
            </p>

            <!-- Features -->
            <ul class="space-y-2">
              <li
                v-for="feature in facility.features"
                :key="feature"
                class="flex items-center gap-2.5 text-xs text-gray-400"
              >
                <div class="w-1 h-1 rounded-full bg-club-gold flex-shrink-0" />
                {{ feature }}
              </li>
            </ul>
          </div>

          <!-- Borde inferior animado en hover -->
          <div
            class="h-0.5 bg-club-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
          />
        </article>
      </div>
    </div>
  </section>
</template>
