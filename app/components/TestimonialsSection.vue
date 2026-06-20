<script setup lang="ts">
import { club } from '~/data/club'

onMounted(async () => {
  const g = await useGsap()
  if (!g) return
  const { gsap, ScrollTrigger } = g

  gsap.from('.testimonial-card', {
    scrollTrigger: {
      trigger: '#testimonials',
      start: 'top 78%',
    },
    y: 40,
    opacity: 0,
    stagger: 0.15,
    duration: 0.9,
    ease: 'power2.out',
  })
})
</script>

<template>
  <section id="testimonials" class="py-24 lg:py-32 bg-club-green relative overflow-hidden">
    <!-- Textura decorativa de fondo -->
    <div class="absolute inset-0 opacity-[0.03]">
      <div
        class="absolute inset-0"
        style="background-image: repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%); background-size: 20px 20px;"
      />
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Encabezado -->
      <div class="text-center mb-16">
        <p class="text-xs tracking-[0.4em] uppercase text-club-gold mb-5 font-medium">
          Testimonios
        </p>
        <h2
          class="font-heading font-light text-white"
          style="font-size: clamp(2.2rem, 4vw, 3.5rem);"
        >
          Lo que dicen nuestros socios
        </h2>
        <p class="text-white/50 text-base font-light mt-4 max-w-xl mx-auto">
          Más de 2,500 familias ya forman parte de nuestra comunidad.
        </p>
      </div>

      <!-- Cards de testimonios -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        <article
          v-for="testimonial in club.testimonials"
          :key="testimonial.id"
          class="testimonial-card bg-white/8 border border-white/10 p-8 backdrop-blur-sm hover:bg-white/12 transition-colors duration-300"
        >
          <!-- Comilla decorativa -->
          <div class="font-heading text-6xl text-club-gold/30 leading-none mb-4 select-none">
            "
          </div>

          <!-- Estrellas -->
          <div class="flex gap-1 mb-5">
            <Icon
              v-for="i in testimonial.rating"
              :key="i"
              name="lucide:star"
              class="w-3.5 h-3.5 text-club-gold fill-club-gold"
            />
          </div>

          <!-- Texto -->
          <p class="text-white/75 text-sm leading-relaxed font-light mb-8 italic">
            "{{ testimonial.content }}"
          </p>

          <!-- Autor -->
          <div class="flex items-center gap-4 pt-5 border-t border-white/10">
            <div
              class="w-10 h-10 rounded-full bg-club-gold/20 border border-club-gold/30 flex items-center justify-center flex-shrink-0"
            >
              <span class="font-heading text-sm text-club-gold font-medium">
                {{ testimonial.initials }}
              </span>
            </div>
            <div>
              <p class="text-white text-sm font-medium">{{ testimonial.name }}</p>
              <p class="text-white/40 text-xs mt-0.5">{{ testimonial.role }}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
