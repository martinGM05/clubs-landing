<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'
import { club } from '~/data/club'

const gridRef = ref<HTMLElement | null>(null)
const visible = ref(false)

useIntersectionObserver(
  gridRef,
  ([{ isIntersecting }]) => {
    if (isIntersecting) visible.value = true
  },
  { threshold: 0.05 },
)
</script>

<template>
  <section id="memberships" class="py-24 lg:py-32 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Encabezado -->
      <div class="text-center mb-16 lg:mb-20">
        <p class="text-xs tracking-[0.4em] uppercase text-club-gold mb-5 font-medium">
          Membresías
        </p>
        <h2
          class="font-heading font-light text-club-green mb-4"
          style="font-size: clamp(2.2rem, 4vw, 3.5rem);"
        >
          {{ club.membership.tagline }}
        </h2>
        <p class="text-gray-500 text-base font-light max-w-2xl mx-auto leading-relaxed">
          {{ club.membership.description }}
        </p>
      </div>

      <!-- Planes -->
      <div
        ref="gridRef"
        class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start"
      >
        <article
          v-for="(plan, i) in club.membership.plans"
          :key="plan.id"
          :class="[
            'relative flex flex-col',
            'transition-all duration-700',
            plan.featured
              ? 'bg-club-green text-white shadow-2xl shadow-club-green/30 scale-105 z-10'
              : 'bg-white border border-gray-100 hover:border-club-green/30 hover:shadow-lg',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
          ]"
          :style="{ transitionDelay: visible ? `${i * 130}ms` : '0ms' }"
        >
          <!-- Badge destacado -->
          <div
            v-if="plan.featured"
            class="absolute -top-4 inset-x-0 flex justify-center"
          >
            <span class="bg-club-gold text-white text-xs px-4 py-1.5 tracking-widest uppercase font-medium">
              Más popular
            </span>
          </div>

          <div class="p-8 flex-1">
            <p
              :class="[
                'text-xs tracking-[0.3em] uppercase mb-3 font-medium',
                plan.featured ? 'text-white/60' : 'text-club-gold',
              ]"
            >
              Membresía
            </p>
            <h3
              :class="[
                'font-heading text-3xl font-light mb-2',
                plan.featured ? 'text-white' : 'text-club-green',
              ]"
            >
              {{ plan.name }}
            </h3>
            <p
              :class="[
                'text-sm font-light mb-8 leading-relaxed',
                plan.featured ? 'text-white/60' : 'text-gray-400',
              ]"
            >
              {{ plan.description }}
            </p>

            <!-- Precio -->
            <div
              class="flex items-end gap-1 mb-8 pb-8 border-b"
              :class="plan.featured ? 'border-white/15' : 'border-gray-100'"
            >
              <span :class="['text-xs mb-2.5', plan.featured ? 'text-white/50' : 'text-gray-400']">$</span>
              <span
                :class="['font-heading font-light leading-none', plan.featured ? 'text-white' : 'text-club-green']"
                style="font-size: 3rem;"
              >
                {{ plan.price.toLocaleString('es-MX') }}
              </span>
              <span :class="['text-sm mb-2', plan.featured ? 'text-white/50' : 'text-gray-400']">
                /{{ plan.period }}
              </span>
            </div>

            <!-- Features incluidos -->
            <ul class="space-y-3 mb-4">
              <li
                v-for="feature in plan.features"
                :key="feature"
                class="flex items-start gap-3 text-sm"
                :class="plan.featured ? 'text-white/80' : 'text-gray-600'"
              >
                <Icon
                  name="lucide:check"
                  :class="['w-4 h-4 flex-shrink-0 mt-0.5', plan.featured ? 'text-club-gold' : 'text-club-green']"
                />
                {{ feature }}
              </li>
            </ul>

            <!-- Features no incluidos -->
            <ul v-if="plan.notIncluded?.length" class="space-y-3">
              <li
                v-for="feature in plan.notIncluded"
                :key="feature"
                class="flex items-start gap-3 text-sm text-gray-300"
              >
                <Icon name="lucide:minus" class="w-4 h-4 flex-shrink-0 mt-0.5 text-gray-300" />
                {{ feature }}
              </li>
            </ul>
          </div>

          <!-- CTA -->
          <div class="p-8 pt-0">
            <a
              href="#contact"
              :class="[
                'block text-center py-3.5 text-sm tracking-widest uppercase font-medium transition-all duration-300',
                plan.featured
                  ? 'bg-white text-club-green hover:bg-club-cream'
                  : 'border border-club-green text-club-green hover:bg-club-green hover:text-white',
              ]"
            >
              {{ plan.cta }}
            </a>
          </div>
        </article>
      </div>

      <p class="text-center text-xs text-gray-400 mt-10 font-light">
        * Cuota de inscripción única no incluida. Precios sujetos a cambios sin previo aviso.
        <br />Contacta a nuestro equipo para información detallada sobre disponibilidad.
      </p>
    </div>
  </section>
</template>
