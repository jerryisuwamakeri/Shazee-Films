<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
    :class="scrolled ? 'bg-dark/95 backdrop-blur-sm border-b border-dark-border' : 'bg-transparent'"
  >
    <div class="max-w-none px-8 sm:px-12 lg:px-16 xl:px-20 flex items-center justify-between h-20">
      <!-- Wordmark -->
      <a
        href="#hero"
        @click.prevent="scrollTo('hero')"
        class="font-black text-sm uppercase tracking-[-0.01em] text-white hover:text-gold transition-colors"
      >
        Shazeefilms
      </a>

      <!-- Desktop Nav -->
      <div class="hidden md:flex items-center gap-10">
        <a
          v-for="link in navLinks"
          :key="link.id"
          :href="`#${link.id}`"
          @click.prevent="scrollTo(link.id)"
          class="text-[11px] font-medium text-gray-500 hover:text-white transition-colors tracking-[0.2em] uppercase"
        >
          {{ link.label }}
        </a>
        <button
          @click="scrollTo('booking')"
          class="flex items-center gap-3 group"
        >
          <span class="text-[11px] font-semibold tracking-[0.2em] uppercase text-white group-hover:text-gold transition-colors">Book</span>
          <span class="h-px w-5 bg-white/30 group-hover:bg-gold group-hover:w-8 transition-all duration-300 block" />
        </button>
      </div>

      <!-- Mobile Hamburger -->
      <button @click="mobileOpen = !mobileOpen" class="md:hidden text-white p-1" aria-label="Menu">
        <div class="w-5 flex flex-col gap-[5px]">
          <span class="block h-px bg-white transition-all duration-200" :class="mobileOpen ? 'rotate-45 translate-y-[6px]' : ''" />
          <span class="block h-px bg-white transition-all" :class="mobileOpen ? 'opacity-0' : ''" />
          <span class="block h-px bg-white transition-all duration-200" :class="mobileOpen ? '-rotate-45 -translate-y-[6px]' : ''" />
        </div>
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition name="slide-down">
      <div v-if="mobileOpen" class="md:hidden bg-dark border-t border-dark-border">
        <div class="flex flex-col px-8 py-6 gap-5">
          <a
            v-for="link in navLinks"
            :key="link.id"
            :href="`#${link.id}`"
            @click.prevent="() => { scrollTo(link.id); mobileOpen = false }"
            class="text-[11px] font-medium text-gray-500 hover:text-white transition-colors tracking-[0.2em] uppercase"
          >
            {{ link.label }}
          </a>
          <button
            @click="() => { scrollTo('booking'); mobileOpen = false }"
            class="text-[11px] font-semibold tracking-[0.2em] uppercase text-gold text-left pt-3 border-t border-dark-border"
          >
            Book a Shoot →
          </button>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup lang="ts">
const scrolled = ref(false)
const mobileOpen = ref(false)

const navLinks = [
  { id: 'services', label: 'Services' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'gallery', label: 'Work' },
]

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 60
  })
})
</script>

<style scoped>
.slide-down-enter-active, .slide-down-leave-active { transition: all 0.2s ease; }
.slide-down-enter-from, .slide-down-leave-to { opacity: 0; transform: translateY(-6px); }
</style>
