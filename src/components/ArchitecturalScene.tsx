import { useState } from 'react'
import { siteConfig } from '../config'

/** Vector artwork stays complete if animations or a replacement image fail. */
export default function ArchitecturalScene() {
  const [imageFailed, setImageFailed] = useState(false)
  const image = siteConfig.heroVisual.image

  return <figure className="architecture-scene">
    <div className="scene-topline" aria-hidden="true"><span>DO DESENHO AO VOLUME</span><span className="scene-cross">+</span></div>
    <svg className="house-scene" viewBox="0 0 680 530" role="img" aria-labelledby="house-title house-description">
      <title id="house-title">Uma construção ganhando forma</title>
      <desc id="house-description">Conceito vetorial de uma casa contemporânea: linhas técnicas dão lugar aos volumes, aos vidros e aos acabamentos da fachada.</desc>
      <defs>
        <linearGradient id="house-wall" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#dce5e8"/><stop offset="1" stopColor="#94acb8"/></linearGradient>
        <linearGradient id="house-roof" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#edf1eb"/><stop offset="1" stopColor="#b9cdd3"/></linearGradient>
        <linearGradient id="house-glass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3879a0"/><stop offset=".48" stopColor="#122d41"/><stop offset="1" stopColor="#1e4765"/></linearGradient>
        <linearGradient id="house-wood"><stop stopColor="#927453"/><stop offset=".5" stopColor="#c39b6a"/><stop offset="1" stopColor="#8a6b4c"/></linearGradient>
        <linearGradient id="house-scan"><stop stopColor="#77b8ff" stopOpacity="0"/><stop offset=".55" stopColor="#77b8ff" stopOpacity=".2"/><stop offset=".94" stopColor="#c4e2ff" stopOpacity=".7"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></linearGradient>
        <pattern id="scene-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="#6c9ce7" strokeWidth=".55" opacity=".2"/></pattern>
        <clipPath id="house-clip"><path d="M104 393V217L275 127l292 137v143L403 487z"/></clipPath>
      </defs>
      <rect width="680" height="530" fill="url(#scene-grid)" opacity=".65"/>
      <g className="scene-ground" fill="none" stroke="#6595da" strokeWidth=".8">
        <path d="M27 386 279 253l367 178-252 99zM65 368l367 178M124 337l367 178M182 306l367 178M241 275l367 178M88 416l252-133M150 446l252-133M211 476l252-133M272 506l252-133" opacity=".22"/>
        <path d="M80 423 401 514 601 418M85 412v24m316 65v24m200-120v24M69 229v174m-9-174h18m-18 174h18" strokeDasharray="3 5" opacity=".6"/>
        <circle cx="80" cy="423" r="3" fill="#F6BA32" stroke="none"/><circle cx="601" cy="418" r="3" fill="#F6BA32" stroke="none"/>
      </g>
      <g className="scene-trace" fill="none" stroke="#649cff" strokeWidth="1.4" strokeLinejoin="round">
        <path pathLength="1" d="M104 393V217L275 127l292 137v143L403 487zM104 217l299 135 164-88M403 352v135M275 127v162M104 393l171-104 292 118M140 256v111l220 100V355zM431 364v79l106-53v-79z"/>
        <path pathLength="1" d="M104 199 275 109l310 145M104 217v-41M275 127V86M567 264v-31M82 230l299 135M381 352v139" strokeDasharray="4 7" strokeWidth=".65"/>
      </g>
      <g className="scene-volume">
        <path d="M98 400 277 299l302 111-176 91z" fill="#102b42" stroke="#42617a" strokeWidth="1"/>
        <path d="M111 383 277 295l286 110-160 79z" fill="#536d7a"/>
        <path d="M111 234 403 364v119L111 353z" fill="url(#house-wall)"/>
        <path d="M403 364 558 283v119l-155 81z" fill="#71909e"/>
        <path d="M112 217 274 132l291 133-161 85z" fill="url(#house-roof)"/>
        <path d="M112 217 404 350v20L112 238z" fill="#bfced1"/>
        <path d="M404 350 565 265v20l-161 85z" fill="#829ca8"/>
        <path d="M127 248 369 357v85L127 333z" fill="#173449"/>
        <g className="scene-materials">
        <path d="M139 260 269 319v78l-130-59z" fill="url(#house-glass)"/>
        <path d="M280 324 355 358v77l-75-34z" fill="url(#house-wood)"/>
        <path d="M421 367 539 306v83l-118 61z" fill="url(#house-glass)"/>
        <path d="M273 279 329 250l220 100-55 29z" fill="#c4d3d4" opacity=".12"/>
        <path d="M181 280v77m43-57v77M459 347v83m39-103v83" fill="none" stroke="#9eb7c1" strokeWidth="2"/>
        <path d="M150 268 166 275v77l-16-7zM432 361l10-5v81l-10 5z" fill="#98c6df" opacity=".22"/>
        <path d="M286 330v73m8-69v73m8-69v73m8-69v73m8-69v73m8-69v73m8-69v73m8-69v73" stroke="#654c36" strokeWidth="1" opacity=".5"/>
        <path d="m341 379 2 1v19l-2-1z" fill="#213c4e"/>
        </g>
        <path d="M366 347v102l11 5V352zM126 238v102l10 5V243z" fill="#d0dedf"/>
        <path d="M367 449 405 466l-26 14-39-18zM341 462l38 18v6l-38-17zM379 480l26-14v6l-26 14z" fill="#a8bfc6"/>
      </g>
      <g className="scene-finish">
        <path d="M136 247 367 352" stroke="#F6BA32" strokeWidth="2" opacity=".85"/>
        <path d="M425 365 538 307" stroke="#88b6db" strokeWidth="1.5"/>
        <path d="M137 349 212 383v18l-75-34z" fill="#284c4b"/>
        <path d="M137 349 155 341l74 34-17 8z" fill="#52716a"/>
        <path d="M154 355v-22m15 29v-28m16 35v-23m15 30v-22" stroke="#82a18c" strokeWidth="5"/>
        <path d="M490 443 543 416v18l-53 27z" fill="#2b5055"/>
        <path d="M490 443 480 438l53-28 10 6z" fill="#638775"/>
        <path d="M502 437v-19m14 12v-25m14 18v-22" stroke="#84a28d" strokeWidth="4"/>
        <path d="M123 405 324 481M412 492l151-75" stroke="#7b9fba" strokeWidth="1" opacity=".5"/>
      </g>
      <g clipPath="url(#house-clip)" aria-hidden="true"><rect className="scene-light" x="-230" y="80" width="220" height="450" fill="url(#house-scan)"/></g>
      <g className="scene-annotation" fill="#9eafc1" fontFamily="monospace" fontSize="9" letterSpacing="2">
        <text x="40" y="178" transform="rotate(-90 40 178)">ELEVAÇÃO / PERSPECTIVA</text>
        <path d="M545 202h67v43" fill="none" stroke="#7094bd" strokeWidth=".7"/>
        <text x="550" y="191">VOLUME</text>
        <path d="M577 457h41v-31" fill="none" stroke="#7094bd" strokeWidth=".7"/>
      </g>
    </svg>
    {image && !imageFailed && <img className="scene-replacement" src={image} alt={siteConfig.heroVisual.imageAlt} onError={() => setImageFailed(true)} />}
    <figcaption><span className="scene-status" aria-hidden="true"><i/><i/><i/></span>{siteConfig.heroVisual.caption}</figcaption>
  </figure>
}
