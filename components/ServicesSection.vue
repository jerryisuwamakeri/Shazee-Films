<template>
  <section id="services" class="py-24 bg-dark">
    <div class="px-8 sm:px-12 lg:px-16 xl:px-20 max-w-none">

      <!-- Two-col header -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 pb-16 border-b border-dark-border">
        <div>
          <p class="text-[11px] font-medium text-gold tracking-[0.3em] uppercase mb-4">What We Do</p>
          <h2 class="font-extrabold text-4xl lg:text-5xl text-white tracking-tight">Our Services</h2>
        </div>
        <div class="lg:self-end">
          <p class="text-gray-600 text-sm font-light leading-relaxed lg:max-w-sm">
            From intimate portraits to large-scale productions — every project handled with precision.
          </p>
        </div>
      </div>

      <!-- Service rows -->
      <div>
        <div
          v-for="(service, i) in services"
          :key="service.title"
          class="border-b border-dark-border last:border-b-0 group"
        >
          <div class="py-10 grid grid-cols-12 items-start gap-6 lg:gap-8 -mx-2 px-2 hover:bg-dark-card transition-colors duration-150 rounded-sm">

            <!-- Index -->
            <div class="hidden lg:block col-span-1 pt-0.5">
              <span class="font-mono text-xs text-gray-800 tracking-widest">{{ String(i + 1).padStart(2, '0') }}</span>
            </div>

            <!-- Icon + Title -->
            <div class="col-span-12 lg:col-span-3">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 border border-dark-border group-hover:border-gold/30 flex items-center justify-center text-gray-700 group-hover:text-gold transition-all flex-shrink-0">
                  <svg v-if="service.iconKey === 'video'" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-7.5A2.25 2.25 0 0013.5 6.75h-9A2.25 2.25 0 002.25 9v7.5A2.25 2.25 0 004.5 18.75z"/>
                  </svg>
                  <svg v-else-if="service.iconKey === 'camera'" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"/>
                    <circle cx="12" cy="13.5" r="3"/>
                  </svg>
                  <svg v-else class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="10" y="10" width="4" height="4" rx="0.5"/>
                    <line x1="10" y1="10" x2="6.5" y2="6.5"/><line x1="14" y1="10" x2="17.5" y2="6.5"/>
                    <line x1="10" y1="14" x2="6.5" y2="17.5"/><line x1="14" y1="14" x2="17.5" y2="17.5"/>
                    <circle cx="5.5" cy="5.5" r="2"/><circle cx="18.5" cy="5.5" r="2"/>
                    <circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="18.5" r="2"/>
                  </svg>
                </div>
                <h3 class="font-bold text-lg lg:text-xl text-white group-hover:text-gold transition-colors tracking-tight">
                  {{ service.title }}
                </h3>
              </div>
            </div>

            <!-- Description -->
            <div class="col-span-12 lg:col-span-5">
              <p class="text-gray-600 text-sm font-light leading-relaxed">{{ service.description }}</p>
            </div>

            <!-- Tags -->
            <div class="col-span-12 lg:col-span-3 flex flex-wrap gap-x-3 gap-y-2 lg:justify-end">
              <span
                v-for="t in service.features"
                :key="t"
                class="text-[11px] text-gray-800 group-hover:text-gray-600 transition-colors tracking-wide font-medium"
              >{{ t }}</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  {
    iconKey: 'video',
    title: 'Videography',
    description: 'Cinematic video production for events, weddings, commercials, brand films, and music videos — crafted with a storyteller\'s eye.',
    features: ['Events', 'Weddings', 'Brand Films', 'Music Videos', 'Docs'],
  },
  {
    iconKey: 'camera',
    title: 'Photography',
    description: 'Striking still photography that captures the emotion, detail, and essence of every moment — from portraits to commercial product shots.',
    features: ['Portraits', 'Events', 'Products', 'Corporate', 'Lifestyle'],
  },
  {
    iconKey: 'drone',
    title: 'Drone Coverage',
    description: 'Breathtaking aerial perspectives that transform ordinary scenes into extraordinary visuals — in 4K for events, real estate, and film.',
    features: ['Aerial Events', 'Real Estate', 'Cinematic 4K', 'Stills', 'Reels'],
  },
]
</script>
