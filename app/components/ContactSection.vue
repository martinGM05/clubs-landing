<script setup lang="ts">
import { useForm, useField } from 'vee-validate'
import { z } from 'zod'
import { club } from '~/data/club'

// Esquemas de validación individuales con Zod
const schemas = {
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Ingresa un email válido'),
  phone: z.string().regex(/^\+?[\d\s\-()]{10,}$/, 'Ingresa un número de teléfono válido'),
  message: z.string().min(20, 'El mensaje debe tener al menos 20 caracteres'),
}

// Adaptador: convierte un schema Zod en un validador para VeeValidate
function zodValidator(schema: z.ZodType) {
  return (value: unknown) => {
    const result = schema.safeParse(value)
    return result.success ? true : result.error.issues[0]?.message ?? 'Campo inválido'
  }
}

const { handleSubmit, isSubmitting, resetForm } = useForm()

const { value: name, errorMessage: nameError } = useField<string>('name', zodValidator(schemas.name))
const { value: email, errorMessage: emailError } = useField<string>('email', zodValidator(schemas.email))
const { value: phone, errorMessage: phoneError } = useField<string>('phone', zodValidator(schemas.phone))
const { value: message, errorMessage: messageError } = useField<string>('message', zodValidator(schemas.message))

const submitted = ref(false)

const onSubmit = handleSubmit(async () => {
  // Simula envío al servidor
  await new Promise(resolve => setTimeout(resolve, 1200))
  submitted.value = true
  resetForm()
})

const contactInfo = [
  { icon: 'lucide:mail', label: 'Email', value: club.contact.email },
  { icon: 'lucide:phone', label: 'Teléfono', value: club.contact.phone },
  { icon: 'lucide:map-pin', label: 'Dirección', value: `${club.contact.address}, ${club.contact.city}` },
  { icon: 'lucide:clock', label: 'Horario', value: club.contact.hours },
]
</script>

<template>
  <section id="contact" class="py-24 lg:py-32 bg-club-cream">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Encabezado -->
      <div class="text-center mb-16">
        <p class="text-xs tracking-[0.4em] uppercase text-club-gold mb-5 font-medium">
          Contacto
        </p>
        <h2
          class="font-heading font-light text-club-green"
          style="font-size: clamp(2.2rem, 4vw, 3.5rem);"
        >
          Visítanos
        </h2>
        <p class="text-gray-500 text-base font-light mt-4 max-w-xl mx-auto">
          Agenda una visita guiada y descubre todo lo que el club tiene para ti y tu familia.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <!-- Columna de información -->
        <div>
          <h3 class="font-heading text-2xl text-club-green font-light mb-8">
            Información de contacto
          </h3>

          <ul class="space-y-6 mb-12">
            <li
              v-for="item in contactInfo"
              :key="item.label"
              class="flex items-start gap-4"
            >
              <div class="w-10 h-10 rounded-full bg-club-green/8 flex items-center justify-center flex-shrink-0">
                <Icon :name="item.icon" class="w-4 h-4 text-club-green" />
              </div>
              <div>
                <p class="text-xs text-gray-400 tracking-wide uppercase mb-0.5">{{ item.label }}</p>
                <p class="text-gray-700 text-sm">{{ item.value }}</p>
              </div>
            </li>
          </ul>

          <!-- Redes sociales -->
          <div>
            <p class="text-xs text-gray-400 tracking-[0.3em] uppercase mb-4">Síguenos</p>
            <div class="flex gap-3">
              <a
                v-for="social in club.social"
                :key="social.platform"
                :href="social.url"
                :aria-label="social.platform"
                class="w-10 h-10 border border-gray-200 flex items-center justify-center text-gray-400 hover:border-club-green hover:text-club-green transition-all duration-300"
              >
                <Icon :name="social.icon" class="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <!-- Columna del formulario -->
        <div>
          <!-- Estado de éxito -->
          <Transition
            enter-active-class="transition-all duration-500"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
          >
            <div
              v-if="submitted"
              class="h-full flex flex-col items-center justify-center text-center py-16"
            >
              <div class="w-16 h-16 rounded-full bg-club-green/10 flex items-center justify-center mb-6">
                <Icon name="lucide:check" class="w-7 h-7 text-club-green" />
              </div>
              <h3 class="font-heading text-2xl text-club-green font-light mb-3">
                ¡Mensaje enviado!
              </h3>
              <p class="text-gray-500 text-sm font-light max-w-xs">
                Nos pondremos en contacto contigo en menos de 24 horas.
              </p>
              <button
                class="mt-8 text-sm text-club-green underline underline-offset-4 hover:text-club-green-dark"
                @click="submitted = false"
              >
                Enviar otro mensaje
              </button>
            </div>
          </Transition>

          <!-- Formulario -->
          <form v-if="!submitted" novalidate @submit.prevent="onSubmit" class="space-y-6">
            <!-- Nombre -->
            <div>
              <label for="name" class="block text-xs tracking-wide text-gray-500 uppercase mb-2">
                Nombre completo *
              </label>
              <input
                id="name"
                v-model="name"
                type="text"
                autocomplete="name"
                placeholder="Juan García"
                :class="[
                  'w-full bg-white px-4 py-3.5 text-sm text-gray-800 outline-none border transition-all duration-200',
                  nameError
                    ? 'border-red-300 focus:border-red-400'
                    : 'border-gray-200 focus:border-club-green',
                ]"
              />
              <p v-if="nameError" class="text-red-500 text-xs mt-1.5">{{ nameError }}</p>
            </div>

            <!-- Email -->
            <div>
              <label for="email" class="block text-xs tracking-wide text-gray-500 uppercase mb-2">
                Correo electrónico *
              </label>
              <input
                id="email"
                v-model="email"
                type="email"
                autocomplete="email"
                placeholder="juan@email.com"
                :class="[
                  'w-full bg-white px-4 py-3.5 text-sm text-gray-800 outline-none border transition-all duration-200',
                  emailError
                    ? 'border-red-300 focus:border-red-400'
                    : 'border-gray-200 focus:border-club-green',
                ]"
              />
              <p v-if="emailError" class="text-red-500 text-xs mt-1.5">{{ emailError }}</p>
            </div>

            <!-- Teléfono -->
            <div>
              <label for="phone" class="block text-xs tracking-wide text-gray-500 uppercase mb-2">
                Teléfono *
              </label>
              <input
                id="phone"
                v-model="phone"
                type="tel"
                autocomplete="tel"
                placeholder="+52 231 123 4567"
                :class="[
                  'w-full bg-white px-4 py-3.5 text-sm text-gray-800 outline-none border transition-all duration-200',
                  phoneError
                    ? 'border-red-300 focus:border-red-400'
                    : 'border-gray-200 focus:border-club-green',
                ]"
              />
              <p v-if="phoneError" class="text-red-500 text-xs mt-1.5">{{ phoneError }}</p>
            </div>

            <!-- Mensaje -->
            <div>
              <label for="message" class="block text-xs tracking-wide text-gray-500 uppercase mb-2">
                Mensaje *
              </label>
              <textarea
                id="message"
                v-model="message"
                rows="4"
                placeholder="Cuéntanos cómo podemos ayudarte..."
                :class="[
                  'w-full bg-white px-4 py-3.5 text-sm text-gray-800 outline-none border transition-all duration-200 resize-none',
                  messageError
                    ? 'border-red-300 focus:border-red-400'
                    : 'border-gray-200 focus:border-club-green',
                ]"
              />
              <p v-if="messageError" class="text-red-500 text-xs mt-1.5">{{ messageError }}</p>
            </div>

            <!-- Submit -->
            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full bg-club-green text-white py-4 text-sm tracking-widest uppercase font-medium hover:bg-club-green-dark transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              <Icon
                v-if="isSubmitting"
                name="lucide:loader-2"
                class="w-4 h-4 animate-spin"
              />
              {{ isSubmitting ? 'Enviando...' : 'Enviar mensaje' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
