<template>
  <section class="relative min-h-screen flex overflow-hidden" style="background:#090909">
    <!-- Mobile only: full bleed image -->
    <div class="absolute inset-0 lg:hidden z-0">
      <img
        v-if="!imgError"
        src="/images/hero.jpg"
        alt=""
        class="w-full h-full object-cover"
        @error="imgError = true"
      />
      <div class="absolute inset-0 bg-black/75" />
    </div>

    <!-- Left: text column -->
    <div class="relative z-10 flex flex-col justify-end w-full lg:w-[58%] px-8 sm:px-12 lg:px-16 xl:px-20 pt-32 pb-14 lg:bg-dark">

      <!-- Brand name -->
      <div class="mb-10 select-none">
        <!-- SHAZEE + extending rule -->
        <div class="flex items-center gap-6 overflow-hidden">
          <span
            class="font-black uppercase leading-none text-white whitespace-nowrap"
            style="font-size: clamp(3rem, 8.5vw, 9rem); letter-spacing: -0.03em;"
          >Shazee</span>
          <div class="flex-1 h-[2px] bg-white/15 shrink hidden sm:block" style="margin-bottom: 0.14em" />
        </div>
        <!-- FILMS. -->
        <span
          class="font-black uppercase leading-none text-white"
          style="font-size: clamp(3rem, 8.5vw, 9rem); letter-spacing: -0.03em;"
        >Films.</span>
      </div>

      <!-- Thin rule -->
      <div class="h-px bg-white/10 w-full mb-8" />

      <!-- Bottom info row -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <p class="text-xs font-medium text-gray-600 tracking-[0.25em] uppercase">
          Abuja, Nigeria &nbsp;·&nbsp; Videography &nbsp;·&nbsp; Photography &nbsp;·&nbsp; Drone
        </p>
        <button
          @click="scrollTo('booking')"
          class="flex items-center gap-4 group flex-shrink-0"
        >
          <span class="text-xs font-semibold tracking-[0.22em] uppercase text-white group-hover:text-gold transition-colors duration-200">Book a Shoot</span>
          <span class="h-px w-6 bg-white/30 group-hover:bg-gold group-hover:w-10 transition-all duration-300 block" />
        </button>
      </div>
    </div>

    <!-- Right: image column (desktop only) -->
    <div class="hidden lg:block lg:w-[42%] relative flex-shrink-0">
      <img
        v-if="!imgError"
        src="/images/hero.jpg"
        alt=""
        class="absolute inset-0 w-full h-full object-cover object-center"
        @error="imgError = true"
      />
      <div class="absolute inset-y-0 left-0 w-[40%] bg-gradient-to-r from-[#090909] to-transparent pointer-events-none" />
    </div>
  </section>
</template>

<script setup lang="ts">
const imgError = ref(false)

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>
