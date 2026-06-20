<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'
import type { ClubEvent } from '~/data/club'
import { club } from '~/data/club'

const categoryConfig: Record<ClubEvent['category'], { label: string; color: string }> = {
  deportivo: { label: 'Deportivo', color: 'bg-emerald-50 text-emerald-700' },
  social: { label: 'Social', color: 'bg-amber-50 text-amber-700' },
  familiar: { label: 'Familiar', color: 'bg-sky-50 text-sky-700' },
  cultural: { label: 'Cultural', color: 'bg-violet-50 text-violet-700' },
}

function formatDate(dateStr: string): { day: string; month: string } {
  const date = new Date(dateStr + 'T00:00:00')
  return {
    day: date.toLocaleDateString('es-MX', { day: '2-digit' }),
    month: date.toLocaleDateString('es-MX', { month: 'short' }).replace('.', ''),
  }
}

const gridRef = ref<HTMLElement | null>(null)
const visible = ref(false)

useIntersectionObserver(
  gridRef,
  ([{ isIntersecting }]) => {
    if (isIntersecting) visible.value = true
  },
  { threshold: 0.1 },
)
</script>

<template>
  <section id="events" class="py-24 lg:py-32 bg-club-cream">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Encabezado -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <p class="text-xs tracking-[0.4em] uppercase text-club-gold mb-5 font-medium">
            Agenda
          </p>
          <h2
            class="font-heading font-light text-club-green"
            style="font-size: clamp(2.2rem, 4vw, 3.5rem);"
          >
            Próximos eventos
          </h2>
        </div>
        <a
          href="#contact"
          class="text-sm text-club-green tracking-wide underline underline-offset-4 hover:text-club-green-dark transition-colors self-start md:self-auto"
        >
          Ver calendario completo →
        </a>
      </div>

      <!-- Cards de eventos -->
      <div
        ref="gridRef"
        class="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <article
          v-for="(event, i) in club.events"
          :key="event.id"
          :class="[
            'group bg-white overflow-hidden hover:shadow-xl flex',
            'transition-all duration-700',
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8',
          ]"
          :style="{ transitionDelay: visible ? `${i * 100}ms` : '0ms' }"
        >
          <!-- Fecha lateral -->
          <div class="bg-club-green text-white flex flex-col items-center justify-center px-5 min-w-[72px]">
            <span class="font-heading text-3xl font-light leading-none">
              {{ formatDate(event.date).day }}
            </span>
            <span class="text-[10px] tracking-widest uppercase text-white/60 mt-1">
              {{ formatDate(event.date).month }}
            </span>
          </div>

          <!-- Contenido -->
          <div class="flex-1 p-6">
            <div class="flex items-start justify-between gap-3 mb-3">
              <span
                :class="[
                  'text-xs px-2.5 py-1 rounded-full font-medium',
                  categoryConfig[event.category].color,
                ]"
              >
                {{ categoryConfig[event.category].label }}
              </span>
              <span class="text-xs text-gray-400 flex items-center gap-1">
                <Icon name="lucide:clock" class="w-3 h-3" />
                {{ event.time }} hrs
              </span>
            </div>

            <h3 class="font-heading text-xl text-club-green font-medium mb-2 group-hover:text-club-green-dark transition-colors">
              {{ event.title }}
            </h3>
            <p class="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
              {{ event.description }}
            </p>
            <div class="flex items-center gap-1.5 text-xs text-gray-400">
              <Icon name="lucide:map-pin" class="w-3 h-3 text-club-gold" />
              {{ event.location }}
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
