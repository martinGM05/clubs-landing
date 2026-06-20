<script setup lang="ts">
import { club } from '~/data/club'

// Imagen seleccionada para el lightbox
const selected = ref<string | null>(null)

function openLightbox(src: string) {
  selected.value = src
}
function closeLightbox() {
  selected.value = null
}

// Cerrar con teclado Escape
onMounted(async () => {
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox()
  })

  const g = await useGsap()
  if (!g) return
  const { gsap, ScrollTrigger } = g

  gsap.from('.gallery-item', {
    scrollTrigger: {
      trigger: '#gallery',
      start: 'top 78%',
    },
    scale: 0.95,
    opacity: 0,
    stagger: 0.07,
    duration: 0.7,
    ease: 'power2.out',
  })
})
</script>

<template>
  <section id="gallery" class="py-24 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Encabezado -->
      <div class="text-center mb-16">
        <p class="text-xs tracking-[0.4em] uppercase text-club-gold mb-5 font-medium">
          Galería
        </p>
        <h2
          class="font-heading font-light text-club-green"
          style="font-size: clamp(2.2rem, 4vw, 3.5rem);"
        >
          Una mirada al club
        </h2>
      </div>

      <!-- Grid masonry con CSS columns -->
      <div class="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
        <button
          v-for="image in club.gallery"
          :key="image.id"
          class="gallery-item group relative w-full overflow-hidden block cursor-zoom-in"
          @click="openLightbox(image.src)"
        >
          <NuxtImg
            :src="image.src"
            :alt="image.alt"
            class="w-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <!-- Overlay hover -->
          <div
            class="absolute inset-0 bg-club-green/0 group-hover:bg-club-green/40 transition-colors duration-300 flex items-center justify-center"
          >
            <Icon
              name="lucide:zoom-in"
              class="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="selected"
          class="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          @click.self="closeLightbox"
        >
          <button
            class="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-2"
            @click="closeLightbox"
            aria-label="Cerrar"
          >
            <Icon name="lucide:x" class="w-6 h-6" />
          </button>
          <NuxtImg
            :src="selected"
            alt="Imagen ampliada"
            class="max-w-full max-h-[85vh] object-contain"
          />
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
