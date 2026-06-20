<script setup lang="ts">
import { club } from '~/data/club'

const currentYear = new Date().getFullYear()

const footerLinks = [
  {
    heading: 'Instalaciones',
    links: club.facilities.map(f => ({ label: f.name, href: `#facilities` })),
  },
  {
    heading: 'Club',
    links: [
      { label: 'Historia', href: '#about' },
      { label: 'Membresías', href: '#memberships' },
      { label: 'Eventos', href: '#events' },
      { label: 'Galería', href: '#gallery' },
    ],
  },
  {
    heading: 'Contacto',
    links: [
      { label: club.contact.email, href: `mailto:${club.contact.email}` },
      { label: club.contact.phone, href: `tel:${club.contact.phone.replace(/\s/g, '')}` },
      { label: 'Agendar visita', href: '#contact' },
    ],
  },
]
</script>

<template>
  <footer class="bg-gray-950 text-white">
    <!-- Contenido principal -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        <!-- Columna de marca -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
              <span class="font-heading text-sm font-medium">{{ club.shortName }}</span>
            </div>
            <div>
              <p class="font-heading text-base font-light leading-none">{{ club.name }}</p>
            </div>
          </div>

          <p class="text-white/40 text-sm leading-relaxed font-light max-w-xs mb-8">
            {{ club.description }}
          </p>

          <!-- Redes sociales -->
          <div class="flex gap-3">
            <a
              v-for="social in club.social"
              :key="social.platform"
              :href="social.url"
              :aria-label="social.platform"
              class="w-9 h-9 border border-white/15 flex items-center justify-center text-white/40 hover:border-white/40 hover:text-white transition-all duration-300"
            >
              <Icon :name="social.icon" class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <!-- Columnas de links -->
        <div
          v-for="section in footerLinks"
          :key="section.heading"
          class="lg:col-span-1"
        >
          <h4 class="text-xs tracking-[0.3em] uppercase text-white/30 mb-6 font-medium">
            {{ section.heading }}
          </h4>
          <ul class="space-y-3">
            <li v-for="link in section.links" :key="link.label">
              <a
                :href="link.href"
                class="text-white/50 text-sm hover:text-white transition-colors duration-200 font-light"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Barra de copyright -->
    <div class="border-t border-white/8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="text-white/25 text-xs font-light">
          © {{ currentYear }} {{ club.name }}. Todos los derechos reservados.
        </p>
        <a
          href="https://www.linkedin.com/in/martingonzalezmiranda"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-1.5 text-white/25 text-xs font-light hover:text-white/50 transition-colors duration-300 group"
        >
          Elaborado por
          <span class="text-white/40 group-hover:text-white/60 transition-colors duration-300 underline underline-offset-2">
            Martín González Miranda
          </span>
          <Icon name="lucide:linkedin" class="w-3 h-3" />
        </a>
      </div>
    </div>
  </footer>
</template>
