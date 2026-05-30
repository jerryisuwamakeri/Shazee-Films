<template>
  <section id="pricing" class="py-24 bg-cream">
    <div class="px-8 sm:px-12 lg:px-16 xl:px-20 max-w-none">

      <!-- Two-col header -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 pb-14 border-b border-[#ddd8cf]">
        <div>
          <p class="text-[11px] font-medium text-[#b08a3c] tracking-[0.3em] uppercase mb-4">Transparent Rates</p>
          <h2 class="font-extrabold text-4xl lg:text-5xl text-[#0d0d0d] tracking-tight">Pricing Packages</h2>
        </div>
        <div class="lg:self-end">
          <p class="text-[#7a746c] text-sm font-light leading-relaxed lg:max-w-sm">
            Clear, upfront pricing for every type of shoot. Custom quotes available for larger productions.
          </p>
        </div>
      </div>

      <!-- Tabs -->
      <div class="flex mb-10">
        <div class="flex border border-[#ddd8cf]">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="activeCategory = cat"
            class="px-5 py-2.5 text-[11px] font-semibold tracking-widest uppercase transition-all"
            :class="activeCategory === cat
              ? 'bg-[#0d0d0d] text-white'
              : 'text-[#7a746c] hover:text-[#0d0d0d]'"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Package grid -->
      <Transition name="fade" mode="out-in">
        <div :key="activeCategory" class="grid grid-cols-1 md:grid-cols-3 border border-[#ddd8cf]">
          <div
            v-for="pkg in activePackages"
            :key="pkg.name"
            class="relative flex flex-col border-b md:border-b-0 md:border-r border-[#ddd8cf] last:border-r-0 last:border-b-0"
            :class="pkg.featured ? 'bg-[#0d0d0d]' : 'bg-cream'"
          >
            <!-- Featured badge -->
            <div v-if="pkg.featured" class="bg-gold text-dark text-[10px] font-bold tracking-widest uppercase text-center py-2">
              {{ pkg.badge }}
            </div>

            <div class="p-8 flex flex-col flex-1">
              <div class="mb-6 pb-6 border-b" :class="pkg.featured ? 'border-white/10' : 'border-[#ddd8cf]'">
                <h3
                  class="font-bold text-lg tracking-tight mb-1"
                  :class="pkg.featured ? 'text-white' : 'text-[#0d0d0d]'"
                >{{ pkg.name }}</h3>
                <p :class="pkg.featured ? 'text-gray-500' : 'text-[#9a9188]'" class="text-xs font-medium">{{ pkg.subtitle }}</p>
              </div>

              <!-- Price -->
              <div class="mb-8">
                <span class="font-black text-4xl text-gold tracking-tighter">{{ pkg.price }}</span>
                <span :class="pkg.featured ? 'text-gray-600' : 'text-[#9a9188]'" class="text-xs font-medium ml-2">{{ pkg.unit }}</span>
              </div>

              <!-- Features -->
              <ul class="space-y-3 mb-8 flex-1">
                <li
                  v-for="feat in pkg.features"
                  :key="feat"
                  class="flex items-start gap-3 text-sm font-light"
                  :class="pkg.featured ? 'text-gray-400' : 'text-[#5a5550]'"
                >
                  <svg class="w-3.5 h-3.5 text-gold mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                  </svg>
                  {{ feat }}
                </li>
              </ul>

              <!-- CTA -->
              <button
                @click="scrollTo('booking')"
                class="w-full py-3 text-[11px] font-semibold tracking-widest uppercase transition-all"
                :class="pkg.featured
                  ? 'bg-gold hover:bg-gold-light text-dark'
                  : 'border border-[#0d0d0d] text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-white'"
              >
                Book This Package
              </button>
            </div>
          </div>
        </div>
      </Transition>

      <!-- Custom note -->
      <p class="mt-8 text-center text-[#9a9188] text-xs font-light">
        Need something bespoke?
        <a href="mailto:shazeefilms@gmail.com" class="text-[#b08a3c] hover:underline mx-1">Email us</a>
        or
        <a href="tel:+2347031178997" class="text-[#b08a3c] hover:underline mx-1">call +234 703 117 8997</a>
        for a custom quote.
      </p>

    </div>
  </section>
</template>

<script setup lang="ts">
const activeCategory = ref('Indoor')
const categories = ['Indoor', 'Outdoor', 'Drone & Aerial']

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const activePackages = computed(() => {
  if (activeCategory.value === 'Indoor') return indoorPackages
  if (activeCategory.value === 'Outdoor') return outdoorPackages
  return dronePackages
})

const indoorPackages = [
  {
    name: 'Studio Essentials',
    subtitle: 'Portraits & headshots',
    price: '₦255,000',
    unit: '/ session',
    badge: '',
    featured: false,
    features: [
      '2-hour studio session',
      '1 photographer',
      'Up to 25 edited photos',
      'Backdrop & lighting setup',
      'Digital delivery (3–5 days)',
    ],
  },
  {
    name: 'Studio Pro',
    subtitle: 'Product & lifestyle shoots',
    price: '₦600,000',
    unit: '/ session',
    badge: 'Most Popular',
    featured: true,
    features: [
      '4-hour studio session',
      'Photographer + 1 assistant',
      'Up to 80 edited photos',
      'Multiple backdrop options',
      'Full lighting kit',
      'Express delivery (1–2 days)',
    ],
  },
  {
    name: 'Studio Elite',
    subtitle: 'Full-day commercial production',
    price: '₦1,350,000',
    unit: '/ day',
    badge: '',
    featured: false,
    features: [
      'Full 8-hour studio day',
      'Lead photographer + 2 assistants',
      'Unlimited edited selects',
      'Full lighting & grip setup',
      'Video BTS included',
      'Same-day preview gallery',
      'Commercial usage rights',
    ],
  },
]

const outdoorPackages = [
  {
    name: 'Location Session',
    subtitle: 'Individuals & couples',
    price: '₦285,000',
    unit: '/ session',
    badge: '',
    featured: false,
    features: [
      '2-hour outdoor session',
      '1 photographer',
      'Up to 30 edited photos',
      'Single location in Abuja',
      'Natural & fill lighting',
      'Digital delivery (3–5 days)',
    ],
  },
  {
    name: 'Event Coverage',
    subtitle: 'Weddings, parties & corporate',
    price: '₦960,000',
    unit: '/ event',
    badge: 'Best Value',
    featured: true,
    features: [
      'Up to 6 hours coverage',
      'Lead photographer + assistant',
      'Unlimited edited photos',
      'Candid + formal shots',
      'Online gallery delivery',
      'Print-ready resolution',
      '48-hour express turnaround',
    ],
  },
  {
    name: 'Full Production',
    subtitle: 'Multi-location brand & film shoots',
    price: '₦2,100,000',
    unit: '/ project',
    badge: '',
    featured: false,
    features: [
      'Full-day outdoor production',
      'Photographer + videographer',
      'Up to 3 Abuja locations',
      'Edited photos + highlight reel',
      'Drone add-on available',
      'Commercial usage rights',
      'Dedicated creative director',
    ],
  },
]

const dronePackages = [
  {
    name: 'Aerial Lite',
    subtitle: 'Quick aerial shots',
    price: '₦360,000',
    unit: '/ session',
    badge: '',
    featured: false,
    features: [
      '1-hour flight time',
      'Licensed pilot + operator',
      '4K aerial video footage',
      'Up to 20 aerial stills',
      'Single location',
      'Delivery in 2–3 days',
    ],
  },
  {
    name: 'Aerial Pro',
    subtitle: 'Events & real estate',
    price: '₦840,000',
    unit: '/ session',
    badge: 'Popular Choice',
    featured: true,
    features: [
      'Up to 3-hour flight coverage',
      'Licensed CAA-certified pilot',
      '4K footage — color graded',
      'Up to 50 aerial stills',
      'Multiple angles & passes',
      'Edited highlight reel',
      'Next-day delivery',
    ],
  },
  {
    name: 'Aerial Cinema',
    subtitle: 'Full cinematic aerial production',
    price: '₦1,740,000',
    unit: '/ project',
    badge: '',
    featured: false,
    features: [
      'Full-day aerial coverage',
      'Drone + ground camera team',
      '6K / 4K cinema-grade footage',
      'Unlimited aerial stills',
      'Full edited video + stills',
      'Motion graphics intro',
      'Commercial usage license',
    ],
  },
]
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
