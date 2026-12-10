<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  art: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    default: 'Botanical illustration',
  },
})

const PHOTO_MAP = {
  'hero-living': { file: 'hero-living.webp', position: 'object-center', eager: true },
  'hero-holiday': { file: 'hero-holiday.webp', position: 'object-center', eager: true },
  'living-room': { file: 'living-room.webp', position: 'object-[center_58%]' },
  unboxing: { file: 'workshop-bamboo.webp', position: 'object-center' },
  'gift-box': { file: 'pot-kham-trai-tron.webp', position: 'object-center' },
  'bamboo-pot': { file: 'pot-tre-tron.webp', position: 'object-center' },
  'pearl-pot': { file: 'pot-kham-trai-tron.webp', position: 'object-center' },
  'pearl-vase': { file: 'pot-kham-trai-cao.webp', position: 'object-center' },
  monstera: { file: 'plant-trau-ba-thanh-xuan.webp', position: 'object-center' },
  ficus: { file: 'plant-hanh-phuc.webp', position: 'object-center' },
  patio: { file: 'plant-hanh-phuc.webp', position: 'object-center' },
  snake: { file: 'plant-mon-quan-am.webp', position: 'object-center' },
  calathea: { file: 'plant-trau-ba-sua.webp', position: 'object-center' },
  airplant: { file: 'plant-trau-ba-sua.webp', position: 'object-center' },
  poinsettia: { file: 'plant-van-loc.webp', position: 'object-center' },
  succulent: { file: 'plant-van-loc.webp', position: 'object-center' },
  pine: { file: 'hero-holiday.webp', position: 'object-center' },
  bromeliad: { file: 'flower-thu-hai-duong.webp', position: 'object-center' },
  orchid: { file: 'flower-lan-ho-diep-studio.webp', position: 'object-center' },
  'orchid-white': { file: 'flower-lan-ho-diep-trang.webp', position: 'object-[center_35%]' },
  'orchid-spotted': { file: 'flower-lan-ho-diep-cham.webp', position: 'object-center' },
}

const imgFailed = ref(false)

watch(
  () => props.art,
  () => {
    imgFailed.value = false
  },
)

const photoConfig = computed(() => PHOTO_MAP[props.art] || null)
const photoSrc = computed(() =>
  photoConfig.value ? `${import.meta.env.BASE_URL}images/potolife/${photoConfig.value.file}` : '',
)
const showPhoto = computed(() => Boolean(photoSrc.value) && !imgFailed.value)
</script>

<template>
  <div
    class="relative h-full w-full overflow-hidden select-none"
    :role="showPhoto ? undefined : 'img'"
    :aria-label="showPhoto ? undefined : alt"
  >
    <!-- Real Potolife Photography -->
    <img
      v-if="showPhoto"
      :src="photoSrc"
      :alt="alt"
      :loading="photoConfig.eager ? 'eager' : 'lazy'"
      decoding="async"
      class="h-full w-full object-cover"
      :class="photoConfig.position"
      @error="imgFailed = true"
    />

    <!-- Hero Holiday Scene (SVG Fallback) -->
    <svg
      v-else-if="art === 'hero-holiday'"
      viewBox="0 0 1200 460"
      preserveAspectRatio="xMidYMid slice"
      class="h-full w-full"
    >
      <defs>
        <radialGradient id="hhGlow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stop-color="#4e5d47" />
          <stop offset="60%" stop-color="#343f32" />
          <stop offset="100%" stop-color="#222a20" />
        </radialGradient>
      </defs>
      <rect width="1200" height="460" fill="url(#hhGlow)" />
      <!-- Left Pine & Poinsettia -->
      <g opacity="0.9">
        <path d="M120 460 L190 190 L260 460 Z" fill="#29402b" />
        <path d="M70 460 L155 250 L240 460 Z" fill="#3a5738" />
        <circle cx="240" cy="340" r="34" fill="#bc106a" />
        <circle cx="268" cy="355" r="26" fill="#d92b7d" />
        <circle cx="215" cy="360" r="24" fill="#9a0c54" />
        <circle cx="244" cy="350" r="7" fill="#f3d678" />
      </g>
      <!-- Right Evergreen & Ceramic Pot -->
      <g opacity="0.9">
        <path d="M920 460 L1010 150 L1100 460 Z" fill="#2c452d" />
        <path d="M975 460 L1060 220 L1145 460 Z" fill="#3e5f3d" />
        <ellipse cx="950" cy="370" rx="55" ry="22" fill="#c99383" opacity="0.55" />
        <circle cx="945" cy="315" r="28" fill="#bc106a" />
        <circle cx="972" cy="332" r="22" fill="#d83582" />
        <circle cx="948" cy="324" r="6" fill="#f3d678" />
      </g>
      <!-- Subtle Gold Sparkles -->
      <g fill="#f6f5ee" opacity="0.35">
        <circle cx="310" cy="110" r="3" />
        <circle cx="880" cy="95" r="3.5" />
        <circle cx="820" cy="210" r="2" />
        <circle cx="370" cy="240" r="2" />
      </g>
    </svg>

    <!-- Hero Living Space Scene -->
    <svg
      v-else-if="art === 'hero-living'"
      viewBox="0 0 1200 460"
      preserveAspectRatio="xMidYMid slice"
      class="h-full w-full"
    >
      <rect width="1200" height="460" fill="#343f32" />
      <rect x="0" y="340" width="1200" height="120" fill="#475440" />
      <circle cx="960" cy="140" r="140" fill="#818b5e" opacity="0.28" />
      <g transform="translate(120,90)">
        <ellipse cx="90" cy="265" rx="52" ry="12" fill="#222a20" opacity="0.35" />
        <path d="M52 200 L128 200 L118 265 L62 265 Z" fill="#edebdd" />
        <path d="M90 205 C65 135 20 120 15 65 C55 60 85 110 90 175 Z" fill="#6b8e58" />
        <path d="M90 205 C115 125 165 110 170 50 C130 50 98 100 90 175 Z" fill="#818b5e" />
        <path d="M90 190 C75 100 75 45 92 15 C115 45 112 105 90 185 Z" fill="#a2b97a" />
      </g>
      <g transform="translate(930,115)">
        <path d="M40 190 L110 190 L100 245 L50 245 Z" fill="#c99383" />
        <path d="M75 190 C50 130 25 85 35 30 C60 65 72 115 75 190 Z" fill="#8fa871" />
        <path d="M75 190 C95 120 125 75 115 20 C88 60 78 110 75 190 Z" fill="#d6e1b2" />
      </g>
    </svg>

    <!-- Lifestyle Living Room Hotspots Scene -->
    <svg
      v-else-if="art === 'living-room'"
      viewBox="0 0 800 580"
      preserveAspectRatio="xMidYMid slice"
      class="h-full w-full"
    >
      <rect width="800" height="580" fill="#edebdd" />
      <!-- Sunlit Window Shadow -->
      <polygon points="80,0 440,0 560,410 40,410" fill="#f6f5ee" opacity="0.7" />
      <!-- Floor -->
      <rect x="0" y="410" width="800" height="170" fill="#e1dcc9" />
      <!-- Low Sofa / Console -->
      <rect x="270" y="310" width="320" height="82" rx="18" fill="#d8b2a7" />
      <rect x="285" y="392" width="12" height="32" rx="4" fill="#343f32" />
      <rect x="560" y="392" width="12" height="32" rx="4" fill="#343f32" />
      <!-- Coffee Table -->
      <ellipse cx="445" cy="438" rx="95" ry="22" fill="#c99383" opacity="0.55" />
      <rect x="375" y="380" width="140" height="14" rx="7" fill="#c18471" />
      <!-- Left Floor Monstera (Spot 1 ~ x:24%, y:44%) -->
      <g transform="translate(105,175)">
        <path d="M54 190 L118 190 L110 252 L62 252 Z" fill="#f6f5ee" />
        <path d="M86 195 C55 130 15 112 10 55 C52 50 78 100 86 170 Z" fill="#343f32" />
        <path d="M86 195 C115 125 162 110 165 48 C122 50 96 105 86 170 Z" fill="#4f6b47" />
        <path d="M86 185 C72 100 72 40 90 10 C110 45 106 105 86 175 Z" fill="#6b8e58" />
      </g>
      <!-- Center Table Orchid (Spot 2 ~ x:56%, y:56%) -->
      <g transform="translate(410,275)">
        <path d="M22 82 L58 82 L54 112 L26 112 Z" fill="#f6f5ee" />
        <path d="M40 82 Q44 35 66 24" stroke="#4f6b47" stroke-width="3.5" fill="none" />
        <circle cx="56" cy="30" r="10" fill="#ffffff" />
        <circle cx="68" cy="22" r="9" fill="#ffffff" />
        <circle cx="62" cy="44" r="9" fill="#ffffff" />
        <circle cx="56" cy="30" r="3" fill="#bc106a" />
        <circle cx="68" cy="22" r="3" fill="#bc106a" />
      </g>
      <!-- Right Tall Console & Snake Plant (Spot 3 ~ x:78%, y:34%) -->
      <g transform="translate(570,115)">
        <rect x="20" y="165" width="110" height="140" rx="8" fill="#d3cbb8" />
        <path d="M52 125 L98 125 L92 165 L58 165 Z" fill="#343f32" />
        <path d="M68 125 L60 32 L76 72 Z" fill="#5e7f52" />
        <path d="M76 125 L75 18 L88 68 Z" fill="#818b5e" />
        <path d="M84 125 L96 42 L94 90 Z" fill="#d6e1b2" />
      </g>
    </svg>

    <!-- Gift Box & Personalized Pot -->
    <svg
      v-else-if="art === 'gift-box'"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      class="h-full w-full"
    >
      <rect width="400" height="400" fill="#e9e4d3" />
      <circle cx="200" cy="190" r="135" fill="#f6f5ee" opacity="0.65" />
      <!-- Engraved Ceramic Planter -->
      <path d="M135 210 L265 210 L250 325 C248 338 238 345 224 345 L176 345 C162 345 152 338 150 325 Z" fill="#c99383" />
      <ellipse cx="200" cy="210" rx="65" ry="12" fill="#b47b6b" />
      <!-- Ribbon & Gift Tag -->
      <rect x="192" y="210" width="16" height="135" fill="#bc106a" opacity="0.85" />
      <circle cx="200" cy="242" r="16" fill="#f6f5ee" />
      <path d="M188 242 L212 242 M200 230 L200 254" stroke="#bc106a" stroke-width="2.5" />
      <!-- Lush Leaves -->
      <path d="M200 212 C160 155 120 135 125 85 C165 95 190 140 200 212 Z" fill="#343f32" />
      <path d="M200 212 C235 148 275 130 278 82 C235 90 212 140 200 212 Z" fill="#5e7f52" />
      <path d="M200 212 C185 135 192 75 202 52 C218 82 216 142 200 212 Z" fill="#818b5e" />
    </svg>

    <!-- Unboxing Subscription Scene -->
    <svg
      v-else-if="art === 'unboxing'"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      class="h-full w-full"
    >
      <rect width="400" height="400" fill="#e5e0cf" />
      <rect x="85" y="195" width="230" height="145" rx="8" fill="#c7b89e" />
      <polygon points="85,195 145,155 315,155 315,195" fill="#d8cbb4" />
      <text
        x="200"
        y="282"
        text-anchor="middle"
        fill="#343f32"
        font-size="22"
        font-family="serif"
        letter-spacing="4"
      >
        #POTOLIFE
      </text>
      <!-- Plant Emerging -->
      <path d="M165 188 L235 188 L228 228 L172 228 Z" fill="#343f32" />
      <path d="M200 188 C165 135 135 120 142 75 C175 88 195 135 200 188 Z" fill="#5e7f52" />
      <path d="M200 188 C235 135 265 120 258 75 C225 88 205 135 200 188 Z" fill="#818b5e" />
      <path d="M200 185 C188 125 192 75 202 52 C214 82 212 132 200 185 Z" fill="#d6e1b2" />
    </svg>

    <!-- Patio Plant Scene -->
    <svg
      v-else-if="art === 'patio'"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      class="h-full w-full"
    >
      <rect width="400" height="400" fill="#d6e1b2" />
      <circle cx="200" cy="180" r="145" fill="#f6f5ee" opacity="0.55" />
      <path d="M145 235 L255 235 L240 340 L160 340 Z" fill="#c99383" />
      <path d="M200 235 L200 105" stroke="#5e4b3c" stroke-width="10" stroke-linecap="round" />
      <circle cx="200" cy="120" r="68" fill="#343f32" />
      <circle cx="165" cy="140" r="46" fill="#4f6b47" />
      <circle cx="235" cy="138" r="46" fill="#818b5e" />
    </svg>

    <!-- Garden Club Botanical Line Art -->
    <svg
      v-else-if="art === 'garden-club'"
      viewBox="0 0 360 120"
      class="mx-auto h-24 w-auto text-forest"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="M30 98 H330" opacity="0.3" />
      <path d="M150 98 L156 64 H204 L210 98 Z" />
      <path d="M180 64 C168 38 148 34 142 18 C160 18 175 34 180 64 Z" />
      <path d="M180 64 C192 36 212 32 218 16 C200 18 186 34 180 64 Z" />
      <path d="M180 64 C176 32 180 14 184 8 C190 22 188 42 180 64 Z" />
      <circle cx="95" cy="76" r="16" />
      <path d="M95 60 V92 M79 76 H111" opacity="0.45" />
      <path d="M250 98 L255 72 H285 L290 98 Z" />
      <path d="M270 72 C262 54 256 45 262 34 C272 44 274 56 270 72 Z" />
      <path d="M270 72 C278 54 286 45 280 34 C270 44 268 56 270 72 Z" />
    </svg>

    <!-- Individual Plant Studio Cards (Square 1:1) -->
    <svg v-else viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" class="h-full w-full">
      <rect width="400" height="400" fill="#edebdd" />
      <circle cx="200" cy="185" r="138" fill="#f6f5ee" opacity="0.72" />
      <ellipse cx="200" cy="348" rx="76" ry="12" fill="#343f32" opacity="0.1" />

      <!-- Pot (shared warm ceramic base, varied by plant) -->
      <path
        v-if="art === 'poinsettia' || art === 'pine'"
        d="M140 245 L260 245 L245 342 C243 350 236 354 226 354 L174 354 C164 354 157 350 155 342 Z"
        fill="#343f32"
      />
      <path
        v-else-if="art === 'orchid' || art === 'airplant'"
        d="M145 255 L255 255 L244 340 C242 348 234 354 224 354 L176 354 C166 354 158 348 156 340 Z"
        fill="#f6f5ee"
        stroke="#d7d2c0"
        stroke-width="2"
      />
      <path
        v-else
        d="M142 248 L258 248 L244 342 C242 350 234 354 224 354 L176 354 C166 354 158 350 156 342 Z"
        fill="#c99383"
      />

      <!-- Monstera -->
      <g v-if="art === 'monstera'">
        <path d="M200 250 C145 180 95 160 92 92 C142 82 182 135 200 230 Z" fill="#343f32" />
        <path d="M200 250 C255 178 308 160 306 90 C258 84 218 136 200 230 Z" fill="#4e6b46" />
        <path d="M200 235 C178 145 182 70 202 36 C228 70 226 146 200 235 Z" fill="#6f8d5a" />
        <path d="M116 122 L144 134 M124 146 L152 154 M282 120 L254 132 M276 146 L248 154" stroke="#f6f5ee" stroke-width="5" stroke-linecap="round" />
      </g>

      <!-- Snake Plant -->
      <g v-else-if="art === 'snake'">
        <path d="M172 250 L152 72 L186 135 L188 250 Z" fill="#4f6b47" />
        <path d="M188 250 L198 46 L216 140 L212 250 Z" fill="#343f32" />
        <path d="M210 250 L246 84 L238 170 L226 250 Z" fill="#818b5e" />
        <path d="M156 90 L166 245 M202 62 L204 245 M242 98 L224 245" stroke="#d6e1b2" stroke-width="3" opacity="0.85" />
      </g>

      <!-- Orchid -->
      <g v-else-if="art === 'orchid'">
        <ellipse cx="176" cy="248" rx="34" ry="12" fill="#4f6b47" />
        <ellipse cx="224" cy="248" rx="34" ry="12" fill="#5e7f52" />
        <path d="M198 252 Q204 140 248 92" stroke="#4f6b47" stroke-width="5" fill="none" />
        <path d="M196 252 Q188 155 152 108" stroke="#5e7f52" stroke-width="4" fill="none" />
        <g fill="#ffffff" stroke="#e8e8e1" stroke-width="1.5">
          <circle cx="242" cy="96" r="22" />
          <circle cx="226" cy="134" r="20" />
          <circle cx="158" cy="112" r="21" />
          <circle cx="176" cy="150" r="19" />
        </g>
        <g fill="#bc106a">
          <circle cx="242" cy="98" r="5" />
          <circle cx="226" cy="136" r="4.5" />
          <circle cx="158" cy="114" r="5" />
          <circle cx="176" cy="152" r="4.5" />
        </g>
      </g>

      <!-- Ficus / Fiddle Leaf -->
      <g v-else-if="art === 'ficus'">
        <path d="M200 250 V100" stroke="#6c584c" stroke-width="10" stroke-linecap="round" />
        <ellipse cx="154" cy="152" rx="44" ry="30" transform="rotate(-24 154 152)" fill="#343f32" />
        <ellipse cx="248" cy="144" rx="44" ry="30" transform="rotate(24 248 144)" fill="#4f6b47" />
        <ellipse cx="200" cy="88" rx="40" ry="48" fill="#5e7f52" />
        <path d="M200 50 V126 M124 166 L180 142 M276 158 L220 134" stroke="#d6e1b2" stroke-width="2" opacity="0.55" />
      </g>

      <!-- Calathea -->
      <g v-else-if="art === 'calathea'">
        <path d="M200 252 C142 195 112 140 132 82 C164 110 185 165 200 252 Z" fill="#4f6b47" />
        <path d="M200 252 C258 195 288 140 268 82 C236 110 215 165 200 252 Z" fill="#343f32" />
        <path d="M200 252 C178 165 182 88 200 54 C218 88 222 165 200 252 Z" fill="#818b5e" />
        <path d="M138 106 L160 120 M148 136 L172 150 M262 106 L240 120 M252 136 L228 150" stroke="#d6e1b2" stroke-width="3" stroke-linecap="round" />
      </g>

      <!-- Poinsettia -->
      <g v-else-if="art === 'poinsettia'">
        <ellipse cx="145" cy="218" rx="48" ry="24" transform="rotate(-20 145 218)" fill="#343f32" />
        <ellipse cx="255" cy="218" rx="48" ry="24" transform="rotate(20 255 218)" fill="#343f32" />
        <ellipse cx="155" cy="162" rx="46" ry="24" transform="rotate(-28 155 162)" fill="#bc106a" />
        <ellipse cx="245" cy="162" rx="46" ry="24" transform="rotate(28 245 162)" fill="#bc106a" />
        <ellipse cx="200" cy="118" rx="26" ry="48" fill="#d92b7d" />
        <ellipse cx="200" cy="186" rx="46" ry="22" fill="#9a0c54" />
        <circle cx="200" cy="162" r="11" fill="#f3d678" />
      </g>

      <!-- Norfolk Pine -->
      <g v-else-if="art === 'pine'">
        <polygon points="200,52 118,175 282,175" fill="#4f6b47" />
        <polygon points="200,96 105,216 295,216" fill="#3b5638" />
        <polygon points="200,138 96,252 304,252" fill="#2d432b" />
        <circle cx="176" cy="150" r="6" fill="#c99383" />
        <circle cx="230" cy="192" r="6" fill="#bc106a" />
        <circle cx="158" cy="222" r="6" fill="#f6f5ee" />
      </g>

      <!-- Bromeliad -->
      <g v-else-if="art === 'bromeliad'">
        <path d="M200 250 C130 220 98 182 104 148 C142 162 178 195 200 245 Z" fill="#4f6b47" />
        <path d="M200 250 C270 220 302 182 296 148 C258 162 222 195 200 245 Z" fill="#343f32" />
        <path d="M200 218 L175 112 L200 72 L225 112 Z" fill="#bc106a" />
        <path d="M200 206 L156 145 L200 124 L244 145 Z" fill="#d9428c" />
      </g>

      <!-- Succulents -->
      <g v-else-if="art === 'succulent'">
        <g transform="translate(200,192)">
          <circle r="58" fill="#818b5e" />
          <circle r="42" fill="#a2b97a" />
          <circle r="26" fill="#d6e1b2" />
          <circle r="11" fill="#c99383" />
        </g>
      </g>

      <!-- Air Plant -->
      <g v-else>
        <circle cx="200" cy="162" r="78" fill="#ffffff" fill-opacity="0.55" stroke="#d5d0be" stroke-width="3" />
        <path d="M200 212 C160 175 135 130 148 102 C168 128 188 165 200 205 Z" fill="#818b5e" />
        <path d="M200 212 C240 175 265 130 252 102 C232 128 212 165 200 205 Z" fill="#a2b97a" />
        <path d="M200 210 C190 155 194 108 200 90 C208 112 210 156 200 210 Z" fill="#d6e1b2" />
      </g>
    </svg>
  </div>
</template>
