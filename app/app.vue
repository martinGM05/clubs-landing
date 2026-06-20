<script setup lang="ts">
import { club } from '~/data/club'

// SEO global de la landing
useHead({
  title: `${club.name} — ${club.tagline}`,
  meta: [
    { name: 'description', content: club.description },
    { property: 'og:title', content: club.name },
    { property: 'og:description', content: club.description },
    { property: 'og:image', content: club.hero.image },
  ],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
  ],
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />

    <!-- Header fijo con nav -->
    <AppHeader />

    <main>
      <!-- 1. Hero a pantalla completa -->
      <HeroSection />

      <!-- 2. Instalaciones del club -->
      <FacilitiesSection />

      <!-- 3. Disciplinas deportivas -->
      <SportsSection />

      <!-- 4. Eventos próximos -->
      <EventsSection />

      <!-- 5. Galería fotográfica -->
      <GallerySection />

      <!-- 6. Testimonios de socios -->
      <TestimonialsSection />

      <!-- 7. Planes de membresía -->
      <MembershipSection />

      <!-- 8. Formulario de contacto -->
      <ContactSection />
    </main>

    <!-- Footer institucional -->
    <AppFooter />

    <!-- Botón flotante de WhatsApp -->
    <WhatsAppButton />
  </div>
</template>
