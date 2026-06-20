<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'
import { club } from '~/data/club'

const { y } = useWindowScroll()
const isScrolled = computed(() => y.value > 80)
const mobileOpen = ref(false)

// Cierra el menú al hacer clic en un link
function handleNavClick() {
  mobileOpen.value = false
}
</script>

<template>
  <header
    :class="[
      'fixed top-0 inset-x-0 z-50 transition-all duration-500',
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
      <!-- Logo -->
      <a href="#" class="flex items-center gap-3 group">
        <div
          :class="[
            'w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300',
            isScrolled ? 'bg-club-green' : 'bg-white/20 border border-white/40',
          ]"
        >
          <span
            :class="[
              'font-heading text-xs font-semibold transition-colors duration-300',
              isScrolled ? 'text-white' : 'text-white',
            ]"
          >
            {{ club.shortName }}
          </span>
        </div>
        <div class="hidden sm:block">
          <p
            :class="[
              'font-heading text-sm font-medium leading-none transition-colors duration-300',
              isScrolled ? 'text-club-green' : 'text-white',
            ]"
          >
            Club Campestre
          </p>
          <p
            :class="[
              'text-[10px] tracking-[0.2em] uppercase leading-none mt-0.5 transition-colors duration-300',
              isScrolled ? 'text-club-green/60' : 'text-white/60',
            ]"
          >
            Teziutlán
          </p>
        </div>
      </a>

      <!-- Navegación desktop -->
      <nav class="hidden lg:flex items-center gap-8">
        <a
          v-for="item in club.nav"
          :key="item.href"
          :href="item.href"
          :class="[
            'text-sm tracking-wide transition-all duration-300 hover:opacity-60 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:transition-all after:duration-300 hover:after:w-full',
            isScrolled
              ? 'text-gray-600 after:bg-club-green'
              : 'text-white/90 after:bg-white',
          ]"
        >
          {{ item.label }}
        </a>
      </nav>

      <!-- CTA desktop -->
      <div class="hidden lg:block">
        <a
          href="#contact"
          :class="[
            'px-6 py-2.5 text-sm tracking-wide transition-all duration-300 rounded-full',
            isScrolled
              ? 'bg-club-green text-white hover:bg-club-green-dark'
              : 'border border-white/70 text-white hover:bg-white hover:text-club-green',
          ]"
        >
          Reservar visita
        </a>
      </div>

      <!-- Hamburger mobile -->
      <button
        class="lg:hidden p-2"
        :aria-label="mobileOpen ? 'Cerrar menú' : 'Abrir menú'"
        @click="mobileOpen = !mobileOpen"
      >
        <Icon
          :name="mobileOpen ? 'lucide:x' : 'lucide:menu'"
          :class="['w-5 h-5 transition-colors duration-300', isScrolled ? 'text-club-green' : 'text-white']"
        />
      </button>
    </div>

    <!-- Menú mobile -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="lg:hidden bg-white border-t border-gray-100 shadow-lg"
      >
        <div class="max-w-7xl mx-auto px-4 py-6 flex flex-col gap-1">
          <a
            v-for="item in club.nav"
            :key="item.href"
            :href="item.href"
            class="text-gray-700 text-sm py-3 px-2 border-b border-gray-50 hover:text-club-green transition-colors"
            @click="handleNavClick"
          >
            {{ item.label }}
          </a>
          <a
            href="#contact"
            class="mt-4 bg-club-green text-white text-sm py-3 px-6 rounded-full text-center hover:bg-club-green-dark transition-colors"
            @click="handleNavClick"
          >
            Reservar visita
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
