<script setup lang="ts">
const count = ref(1000)
</script>

<template>
  <button
    type="button"
    class="mark justify-self-center lg:col-start-2"
    :aria-label="`ZXC: ${count} минус семь`"
    @click="count = count < 7 ? 1000 : count - 7"
  >
    <svg aria-hidden="true" viewBox="0 0 600 530" fill="currentColor">
      <defs>
        <pattern id="ink" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <circle cx="3" cy="3" r="1.7" />
        </pattern>
        <path id="blade" d="M-48 476Q58 361 226 322L157 330C354 248 537 280 690 29Q622 186 508 240L565 216Q466 304 309 344L391 332Q78 394 -48 476Z" />
      </defs>
      <circle cx="300" cy="254" r="221" fill="url(#ink)" opacity=".55" />
      <g class="wing">
        <use href="#blade" transform="translate(300 260) rotate(-34) scale(.64) translate(-300 -260)" />
        <use href="#blade" />
        <path d="M-65 435Q87 326 296 287Q89 337 -65 435M341 260Q597 174 668 0Q596 194 341 260M-50 528Q90 400 353 356Q84 414 -50 528" />
        <path d="M65 297l90-64-58 52zm428 31 130-37-107 44zm-81-217 48-86-27 69zM132 441l-53 34 31-31z" />
      </g>
      <g transform="translate(119 66) scale(.71) rotate(-10 256 256)">
        <path fill="black" d="M46 281 146 129 385 124 466 281 321 435 170 424Z" />
        <image :href="withBase('/favicon.svg')" width="512" height="512" class="bone" />
        <g class="eye">
          <circle cx="348" cy="306" r="29" />
          <circle cx="348" cy="306" r="20" fill="black" />
          <path d="M120 306 348 301 687 303 348 310Z" />
          <circle cx="348" cy="306" r="10" fill="var(--blood)" />
        </g>
      </g>
      <g :key="count" class="cut">
        <path d="M-20 174 416 161 325 169 362 170ZM236 388 622 363 442 382 488 381Z" />
        <path fill="var(--blood)" d="M56 185 265 173 182 181ZM373 390 514 379 419 389Z" />
      </g>
    </svg>
    <span aria-live="polite"><b>ZXC</b> / {{ count }} − 7</span>
  </button>
</template>

<style scoped>
.mark {
  position: relative;
  isolation: isolate;
  color: var(--blood);
  width: min(74vw, 22rem);
  margin-bottom: 2rem;
  font: bold .8rem monospace;
  letter-spacing: .22em;
}
@media (min-width: 1024px) {
  .mark { width: 100%; margin: 0; }
}
.mark::before {
  content: '';
  position: absolute;
  inset: -2% -8% 2%;
  z-index: -1;
  background: url('/impact.svg') center / 100% 100% no-repeat;
  clip-path: polygon(14% 6%, 100% 0, 93% 92%, 0 100%);
}
svg { overflow: visible; width: 100%; }
span { color: var(--blood); background: black; padding: .55em 1em; position: relative; border: 2px solid var(--blood); border-radius: .6rem; }
b { color: var(--blood); }
.bone { filter: drop-shadow(8px 10px 0 black); }
.eye { filter: drop-shadow(0 0 12px var(--blood)) drop-shadow(0 0 22px var(--blood)); }
.wing, .eye { transform-box: fill-box; transform-origin: center; }
.mark:is(:hover, :focus-visible) .wing { filter: drop-shadow(0 0 12px var(--blood)); }
@media (prefers-reduced-motion: no-preference) {
  .wing { animation: unfurl 7s ease-in-out infinite alternate; }
  .eye { animation: pulse-eye 2.8s ease-in-out infinite alternate; }
  .cut { animation: fracture 5s steps(1) infinite; }
}
@keyframes unfurl { to { transform: rotate(6deg) scale(1.08); } }
@keyframes pulse-eye { to { transform: scale(.88); opacity: .58; } }
@keyframes fracture {
  0%, 96% { transform: translateX(-16px); }
  2%, 98% { transform: translateX(24px); }
  4%, 95%, 100% { transform: none; }
}
</style>
