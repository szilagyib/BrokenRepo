/**
 * The finale illustration: two people (blond, brown eyes) holding hands,
 * with an orange pomeranian sitting between them.
 *
 * Flat vector on purpose — stylised reads as a choice, realism would read as a miss.
 * Animation lives in styles/finale.css.
 */

const SKIN = '#f4cba6';
const SKIN_SHADE = '#e5b48b';
const HAIR = '#ecc86a';
const HAIR_DEEP = '#dcb14e';
const EYE = '#6b4423';
const TROUSERS = '#2f3f8f';
const FUR = '#f59042';
const FUR_LIGHT = '#ffd0a1';
const FUR_DEEP = '#e07a2c';
const MUZZLE = '#ffe6cd';
const SNOUT = '#4a3527';

export function sceneMarkup() {
  return `
<svg class="scene" viewBox="132 76 236 224" role="img"
     aria-label="Two people holding hands with an orange pomeranian puppy"
     preserveAspectRatio="xMidYMid meet">
  <defs>
    <radialGradient id="sceneGlow" cx="50%" cy="55%" r="55%">
      <stop offset="0%" stop-color="#ff6b9d" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#ff6b9d" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="dressGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ff8fb4" />
      <stop offset="100%" stop-color="#e0457c" />
    </linearGradient>
    <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7aa7ff" />
      <stop offset="100%" stop-color="#3f5fd6" />
    </linearGradient>
  </defs>

  <ellipse cx="250" cy="200" rx="150" ry="128" fill="url(#sceneGlow)" />

  <!-- ground shadow -->
  <ellipse class="scene__shadow" cx="250" cy="289" rx="104" ry="11" />

  <!-- ── her ────────────────────────────────────────────────────────── -->
  <g class="figure figure--her">
    <!-- hair, behind the head -->
    <ellipse cx="195" cy="167" rx="35" ry="43" fill="${HAIR}" />
    <path d="M162 186 C 156 218, 160 238, 168 244 L 176 196 Z" fill="${HAIR_DEEP}" />
    <path d="M228 186 C 234 218, 230 238, 222 244 L 214 196 Z" fill="${HAIR_DEEP}" />

    <!-- outer arm -->
    <path class="limb" d="M174 202 Q 163 220, 167 238" stroke="${SKIN}" />
    <!-- body -->
    <path d="M167 286 C 169 212, 176 187, 195 187 C 214 187, 221 212, 223 286 Z"
          fill="url(#dressGrad)" />
    <!-- inner arm, reaching for his -->
    <path class="limb" d="M218 201 Q 238 208, 248 206" stroke="${SKIN}" />

    <!-- face -->
    <circle cx="195" cy="159" r="27" fill="${SKIN}" />
    <path d="M168 156 C 170 133, 220 133, 222 156 C 216 143, 200 137, 189 143 C 181 147, 172 148, 168 156 Z"
          fill="${HAIR}" />
    <ellipse cx="180" cy="169" rx="5" ry="3.4" fill="#ff9db8" opacity="0.55" />
    <ellipse cx="210" cy="169" rx="5" ry="3.4" fill="#ff9db8" opacity="0.55" />
    <g class="blink">
      <circle cx="186" cy="160" r="3.3" fill="${EYE}" />
      <circle cx="204" cy="160" r="3.3" fill="${EYE}" />
    </g>
    <path class="smile" d="M187 171 Q 195 178, 203 171" stroke="${SKIN_SHADE}" />
  </g>

  <!-- ── him ────────────────────────────────────────────────────────── -->
  <g class="figure figure--him">
    <!-- outer arm -->
    <path class="limb" d="M326 202 Q 337 220, 333 238" stroke="${SKIN}" />
    <!-- body -->
    <path d="M277 286 C 279 212, 286 187, 305 187 C 324 187, 331 212, 333 286 Z"
          fill="url(#shirtGrad)" />
    <!-- trousers, so his silhouette does not read as a dress like hers -->
    <path d="M278.6 248 L 331.4 248 L 333 286 L 309 286 L 305 260 L 301 286 L 277 286 Z"
          fill="${TROUSERS}" />
    <!-- inner arm, reaching for hers -->
    <path class="limb" d="M282 201 Q 262 208, 252 206" stroke="${SKIN}" />

    <!-- face -->
    <circle cx="305" cy="159" r="27" fill="${SKIN}" />
    <!-- Short hair: a solid cap following the skull, with a side part swept to the left. -->
    <path d="M278 158 A 27 27 0 0 1 332 158 C 331 148, 325 141, 316 138
             C 312 145, 300 149, 288 148 C 282 150, 279 153, 278 158 Z"
          fill="${HAIR}" />
    <path d="M316 138 C 310 145, 298 149, 288 148 C 296 152, 310 150, 316 144 Z"
          fill="${HAIR_DEEP}" />
    <ellipse cx="290" cy="169" rx="5" ry="3.4" fill="#ff9db8" opacity="0.45" />
    <ellipse cx="320" cy="169" rx="5" ry="3.4" fill="#ff9db8" opacity="0.45" />
    <g class="blink blink--delayed">
      <circle cx="296" cy="160" r="3.3" fill="${EYE}" />
      <circle cx="314" cy="160" r="3.3" fill="${EYE}" />
    </g>
    <path class="smile" d="M297 171 Q 305 178, 313 171" stroke="${SKIN_SHADE}" />
  </g>

  <!-- joined hands -->
  <circle cx="250" cy="206" r="7.5" fill="${SKIN}" />

  <!-- ── the puppy ──────────────────────────────────────────────────── -->
  <!-- A pomeranian is basically an orange cloud: fluff silhouette first, features last. -->
  <g class="puppy">
    <!-- plume tail, curling up over the back -->
    <g class="puppy__tail">
      <path d="M264 268 C 296 272, 310 242, 292 222 C 300 244, 284 256, 262 256 Z" fill="${FUR}" />
      <path d="M272 262 C 292 260, 300 242, 292 230 C 294 246, 284 254, 270 256 Z"
            fill="${FUR_LIGHT}" opacity="0.75" />
    </g>

    <!-- fluffy body: a circle roughed up with bumps so it never reads as a ball -->
    <circle cx="250" cy="264" r="26" fill="${FUR}" />
    <circle cx="228" cy="258" r="9" fill="${FUR}" />
    <circle cx="272" cy="258" r="9" fill="${FUR}" />
    <circle cx="231" cy="275" r="8.5" fill="${FUR}" />
    <circle cx="269" cy="275" r="8.5" fill="${FUR}" />
    <ellipse cx="250" cy="272" rx="15" ry="13" fill="${FUR_LIGHT}" />

    <!-- front paws -->
    <ellipse cx="240" cy="284" rx="7.5" ry="5" fill="${FUR_LIGHT}" />
    <ellipse cx="260" cy="284" rx="7.5" ry="5" fill="${FUR_LIGHT}" />

    <g class="puppy__head">
      <!-- ears: small and triangular, tucked behind the head -->
      <path d="M234 232 L 233 214 L 248 226 Z" fill="${FUR_DEEP}" />
      <path d="M266 232 L 267 214 L 252 226 Z" fill="${FUR_DEEP}" />
      <path d="M237 228 L 237 219 L 245 226 Z" fill="${FUR_LIGHT}" opacity="0.8" />
      <path d="M263 228 L 263 219 L 255 226 Z" fill="${FUR_LIGHT}" opacity="0.8" />

      <!-- cheek fluff, then the face -->
      <circle cx="235" cy="243" r="10" fill="${FUR}" />
      <circle cx="265" cy="243" r="10" fill="${FUR}" />
      <circle cx="250" cy="240" r="18" fill="${FUR}" />

      <ellipse cx="250" cy="247" rx="10" ry="7" fill="${MUZZLE}" />
      <circle cx="243" cy="237" r="2.8" fill="${SNOUT}" />
      <circle cx="257" cy="237" r="2.8" fill="${SNOUT}" />
      <circle cx="244.2" cy="236" r="0.9" fill="#ffffff" />
      <circle cx="258.2" cy="236" r="0.9" fill="#ffffff" />
      <ellipse cx="250" cy="243" rx="3.2" ry="2.4" fill="${SNOUT}" />
      <path class="puppy__smile" d="M245 249 Q 250 253, 255 249" stroke="${SNOUT}" />
    </g>
  </g>

  <!-- drifting hearts -->
  <g class="scene__hearts" fill="#ff6b9d">
    <path class="scene__heart scene__heart--1" transform="translate(157 116) scale(1.5)"
          d="M0 6 C -6.5 0.5, -4 -6.5, 0 -3 C 4 -6.5, 6.5 0.5, 0 6 Z" />
    <path class="scene__heart scene__heart--2" transform="translate(345 104) scale(1.9)"
          d="M0 6 C -6.5 0.5, -4 -6.5, 0 -3 C 4 -6.5, 6.5 0.5, 0 6 Z" />
    <path class="scene__heart scene__heart--3" transform="translate(250 94) scale(1.2)"
          d="M0 6 C -6.5 0.5, -4 -6.5, 0 -3 C 4 -6.5, 6.5 0.5, 0 6 Z" />
  </g>
</svg>`;
}
