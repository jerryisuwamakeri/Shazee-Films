<template>
  <section id="booking" class="py-24 bg-dark-card">
    <div class="px-8 sm:px-12 lg:px-16 xl:px-20 max-w-none">
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-16 xl:gap-24 max-w-7xl">

        <!-- Left: 2/5 -->
        <div class="lg:col-span-2">
          <p class="text-[11px] font-medium text-gold tracking-[0.3em] uppercase mb-4">Let's Create Together</p>
          <h2 class="font-extrabold text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-6">
            Let's work<br />together.
          </h2>
          <p class="text-gray-600 text-sm font-light leading-relaxed mb-12">
            Tell us about your project — the occasion, your vision, and what you'd like us to capture. We'll respond within 24 hours.
          </p>

          <!-- Contacts -->
          <div class="space-y-5 border-t border-dark-border pt-8">
            <a href="tel:+2347031178997" class="flex items-center gap-4 group">
              <div class="w-8 h-8 border border-dark-border group-hover:border-gold/40 flex items-center justify-center text-gray-700 group-hover:text-gold transition-all flex-shrink-0">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"/>
                </svg>
              </div>
              <div>
                <p class="text-[10px] text-gray-700 uppercase tracking-widest font-medium mb-0.5">Call / WhatsApp</p>
                <p class="text-white text-sm font-medium group-hover:text-gold transition-colors">+234 703 117 8997</p>
              </div>
            </a>
            <a href="mailto:shazeefilms@gmail.com" class="flex items-center gap-4 group">
              <div class="w-8 h-8 border border-dark-border group-hover:border-gold/40 flex items-center justify-center text-gray-700 group-hover:text-gold transition-all flex-shrink-0">
                <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/>
                </svg>
              </div>
              <div>
                <p class="text-[10px] text-gray-700 uppercase tracking-widest font-medium mb-0.5">Email</p>
                <p class="text-white text-sm font-medium group-hover:text-gold transition-colors break-all">shazeefilms@gmail.com</p>
              </div>
            </a>
            <a href="https://www.instagram.com/shazeefilms/" target="_blank" rel="noopener noreferrer" class="flex items-center gap-4 group">
              <div class="w-8 h-8 border border-dark-border group-hover:border-gold/40 flex items-center justify-center text-gray-700 group-hover:text-gold transition-all flex-shrink-0">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div>
                <p class="text-[10px] text-gray-700 uppercase tracking-widest font-medium mb-0.5">Instagram</p>
                <p class="text-white text-sm font-medium group-hover:text-gold transition-colors">@shazeefilms</p>
              </div>
            </a>
          </div>
        </div>

        <!-- Right: 3/5 -->
        <div class="lg:col-span-3">
          <!-- Success -->
          <div v-if="submitted" class="text-center py-20">
            <div class="w-10 h-10 border border-gold/40 flex items-center justify-center mx-auto mb-6">
              <svg class="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <h3 class="font-bold text-xl text-white mb-3 tracking-tight">Request Received</h3>
            <p class="text-gray-600 text-sm max-w-sm mx-auto font-light">
              Thank you, <strong class="text-white font-medium">{{ form.name }}</strong>. We'll reach out within 24 hours.
            </p>
            <button @click="reset" class="mt-8 text-[11px] tracking-widest uppercase text-gray-600 hover:text-white transition-colors border-b border-gray-800 hover:border-gray-500 pb-0.5">
              Submit Another Request
            </button>
          </div>

          <!-- Form -->
          <form v-else @submit.prevent="handleSubmit" class="space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-2">Full Name *</label>
                <input v-model="form.name" type="text" required placeholder="e.g. Amina Ibrahim"
                  class="w-full bg-dark border border-dark-border focus:border-gold/50 text-white placeholder-gray-800 px-4 py-3 text-sm font-light outline-none transition-colors"/>
              </div>
              <div>
                <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-2">Email *</label>
                <input v-model="form.email" type="email" required placeholder="amina@company.com"
                  class="w-full bg-dark border border-dark-border focus:border-gold/50 text-white placeholder-gray-800 px-4 py-3 text-sm font-light outline-none transition-colors"/>
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-2">Phone *</label>
                <input v-model="form.phone" type="tel" required placeholder="+234 800 000 0000"
                  class="w-full bg-dark border border-dark-border focus:border-gold/50 text-white placeholder-gray-800 px-4 py-3 text-sm font-light outline-none transition-colors"/>
              </div>
              <div>
                <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-2">Location</label>
                <input v-model="form.location" type="text" placeholder="e.g. Maitama, Abuja"
                  class="w-full bg-dark border border-dark-border focus:border-gold/50 text-white placeholder-gray-800 px-4 py-3 text-sm font-light outline-none transition-colors"/>
              </div>
            </div>

            <div>
              <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-3">Service Required *</label>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button v-for="svc in serviceOptions" :key="svc" type="button" @click="toggleService(svc)"
                  class="py-2.5 px-3 border text-[11px] font-semibold tracking-wider uppercase transition-all"
                  :class="form.services.includes(svc) ? 'border-gold bg-gold/10 text-gold' : 'border-dark-border text-gray-600 hover:border-dark-muted hover:text-white'">
                  {{ svc }}
                </button>
              </div>
            </div>

            <div>
              <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-3">Environment *</label>
              <div class="grid grid-cols-3 gap-2">
                <button v-for="env in ['Indoor', 'Outdoor', 'Both']" :key="env" type="button" @click="form.environment = env"
                  class="py-2.5 border text-[11px] font-semibold tracking-wider uppercase transition-all"
                  :class="form.environment === env ? 'border-gold bg-gold/10 text-gold' : 'border-dark-border text-gray-600 hover:text-white'">
                  {{ env }}
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-2">Preferred Date *</label>
                <input v-model="form.date" type="date" required :min="minDate" style="color-scheme: dark;"
                  class="w-full bg-dark border border-dark-border focus:border-gold/50 text-white px-4 py-3 text-sm font-light outline-none transition-colors"/>
              </div>
              <div>
                <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-2">Duration</label>
                <select v-model="form.duration"
                  class="w-full bg-dark border border-dark-border focus:border-gold/50 text-white px-4 py-3 text-sm font-light outline-none transition-colors">
                  <option value="" disabled>Select duration</option>
                  <option>1–2 hours</option>
                  <option>2–4 hours</option>
                  <option>Half day (4 hrs)</option>
                  <option>Full day (8 hrs)</option>
                  <option>Multi-day project</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-3">
                Budget — <span class="text-gold">{{ budgetLabel }}</span>
              </label>
              <input v-model="form.budget" type="range" min="150000" max="3000000" step="75000"
                class="w-full h-px bg-dark-muted appearance-none cursor-pointer"/>
              <div class="flex justify-between mt-1.5 text-[10px] text-gray-800 font-medium">
                <span>₦150k</span><span>₦1.5M</span><span>₦3M+</span>
              </div>
            </div>

            <div>
              <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-3">Delivery Timeline</label>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button v-for="tl in timelineOptions" :key="tl.value" type="button" @click="form.timeline = tl.value"
                  class="py-2.5 border text-center transition-all"
                  :class="form.timeline === tl.value ? 'border-gold bg-gold/10 text-gold' : 'border-dark-border text-gray-600 hover:text-white'">
                  <div class="text-[11px] font-bold tracking-wider uppercase">{{ tl.label }}</div>
                  <div class="text-[10px] text-gray-700 mt-0.5">{{ tl.sub }}</div>
                </button>
              </div>
            </div>

            <div>
              <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-2">How Did You Find Us?</label>
              <select v-model="form.referral"
                class="w-full bg-dark border border-dark-border focus:border-gold/50 text-white px-4 py-3 text-sm font-light outline-none transition-colors">
                <option value="" disabled>Select an option</option>
                <option>Instagram</option>
                <option>Google Search</option>
                <option>Friend / Word of mouth</option>
                <option>Facebook</option>
                <option>LinkedIn</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label class="block text-[10px] font-semibold tracking-widest uppercase text-gray-700 mb-2">Project Description *</label>
              <textarea v-model="form.description" required rows="4"
                placeholder="Tell us about your project — the occasion, vision, key moments to capture..."
                class="w-full bg-dark border border-dark-border focus:border-gold/50 text-white placeholder-gray-800 px-4 py-3 text-sm font-light outline-none transition-colors resize-none"/>
              <div class="text-right text-[10px] text-gray-800 mt-1">{{ form.description.length }} / 1000</div>
            </div>

            <div v-if="validationError" class="border border-red-900/40 bg-red-900/10 px-4 py-3 text-red-400 text-sm font-light">
              {{ validationError }}
            </div>

            <div class="flex items-center gap-5">
              <button type="submit" :disabled="loading"
                class="px-8 py-3.5 bg-gold hover:bg-gold-light text-dark text-[11px] font-bold tracking-widest uppercase transition-all disabled:opacity-50 flex items-center gap-2">
                <svg v-if="loading" class="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                {{ loading ? 'Sending...' : 'Send Request' }}
              </button>
              <p class="text-[11px] text-gray-700 font-light">We respond within 24 hours.</p>
            </div>
          </form>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const submitted = ref(false)
const loading = ref(false)
const validationError = ref('')

const form = reactive({
  name: '', email: '', phone: '', location: '',
  services: [] as string[], environment: '', date: '', duration: '',
  budget: 450000, timeline: '', referral: '', description: '',
})

const serviceOptions = ['Photography', 'Videography', 'Drone', 'Full Package']
const timelineOptions = [
  { label: 'Standard', sub: '5–7 days', value: 'standard' },
  { label: 'Express', sub: '48 hrs', value: 'express' },
  { label: 'Rush', sub: 'Same day', value: 'rush' },
  { label: 'Flexible', sub: 'No hurry', value: 'flexible' },
]

const minDate = computed(() => {
  const d = new Date(); d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
})

const budgetLabel = computed(() => {
  const v = Number(form.budget)
  if (v >= 3000000) return '₦3,000,000+'
  return `₦${v.toLocaleString()}`
})

const toggleService = (svc: string) => {
  const idx = form.services.indexOf(svc)
  if (idx === -1) form.services.push(svc); else form.services.splice(idx, 1)
}

const handleSubmit = async () => {
  validationError.value = ''
  if (!form.services.length) { validationError.value = 'Please select at least one service.'; return }
  if (!form.environment) { validationError.value = 'Please select an environment.'; return }
  loading.value = true
  await new Promise(r => setTimeout(r, 1500))
  loading.value = false
  submitted.value = true
}

const reset = () => {
  submitted.value = false
  Object.assign(form, { name: '', email: '', phone: '', location: '', services: [], environment: '', date: '', duration: '', budget: 450000, timeline: '', referral: '', description: '' })
}
</script>

<style scoped>
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 12px; height: 12px;
  border-radius: 0;
  background: #C9A84C;
  cursor: pointer;
  border: 2px solid #111111;
}
</style>
