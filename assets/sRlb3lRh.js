function e(e,t={},...n){let[r,...i]=e.split(`.`),a=document.createElement(r);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t))if(n!=null&&n!==!1){if(e.startsWith(`on`)&&typeof n==`function`)a.addEventListener(e.slice(2),n);else if(e===`html`)a.innerHTML=String(n);else if(e===`style`&&typeof n==`object`)for(let[e,t]of Object.entries(n))e.startsWith(`--`)?a.style.setProperty(e,t):a.style[e]=t;else a.setAttribute(e,n===!0?``:String(n))}for(let e of n)e!=null&&e!==!1&&a.append(e);return a}var t=e=>new Promise(t=>setTimeout(t,e));function n(e){let t=[...e];for(let e=t.length-1;e>0;e--){let n=Math.random()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}return t}var r=e=>e[Math.random()*e.length|0];function i(e,...t){e.replaceChildren(...t.filter(e=>e!=null&&e!==!1))}var a=(e,t,n,r=1)=>`
  <g class="gorro" transform="translate(${e} ${t}) rotate(${n}) scale(${r})">
    <path d="M-34 6 C -28 -24, 8 -36, 38 -20 L 44 -8 C 30 -12, 26 -6, 30 6 Z" fill="#d62839"/>
    <path d="M-34 6 C -28 -24, 8 -36, 38 -20 L 40 -16 C 10 -28, -22 -18, -30 6 Z" fill="#ff4d5e" opacity=".45"/>
    <rect x="-40" y="0" width="76" height="13" rx="6.5" fill="#fff"/>
    <circle cx="44" cy="-8" r="8.5" fill="#fff"/>
  </g>`,o=(e,t,n,r=`#1d1d1f`,i=4.2)=>`
  <g class="ojos" style="transform-origin:60px ${n}px">
    <circle cx="${e}" cy="${n}" r="${i}" fill="${r}"/>
    <circle cx="${t}" cy="${n}" r="${i}" fill="${r}"/>
    <circle cx="${e+1.4}" cy="${n-1.6}" r="${i*.35}" fill="#fff"/>
    <circle cx="${t+1.4}" cy="${n-1.6}" r="${i*.35}" fill="#fff"/>
  </g>`,s=(e,t,n)=>`
  <ellipse cx="${e}" cy="${n}" rx="7" ry="4.5" fill="#ff8fa8" opacity=".75"/>
  <ellipse cx="${t}" cy="${n}" rx="7" ry="4.5" fill="#ff8fa8" opacity=".75"/>`,c={pandita:()=>`
  <circle cx="24" cy="48" r="14" fill="#1f1f24"/>
  <circle cx="96" cy="48" r="14" fill="#1f1f24"/>
  <ellipse cx="60" cy="74" rx="44" ry="39" fill="#fffdf8"/>
  <ellipse cx="60" cy="74" rx="44" ry="39" fill="none" stroke="#e6ddcf" stroke-width="2"/>
  <ellipse cx="41" cy="71" rx="11" ry="14.5" transform="rotate(-28 41 71)" fill="#1f1f24"/>
  <ellipse cx="79" cy="71" rx="11" ry="14.5" transform="rotate(28 79 71)" fill="#1f1f24"/>
  <g class="ojos" style="transform-origin:60px 70px">
    <circle cx="43" cy="70" r="5" fill="#fff"/><circle cx="77" cy="70" r="5" fill="#fff"/>
    <circle cx="44" cy="70.5" r="2.6" fill="#1f1f24"/><circle cx="76" cy="70.5" r="2.6" fill="#1f1f24"/>
  </g>
  <ellipse cx="60" cy="86" rx="6.5" ry="4.2" fill="#1f1f24"/>
  <path d="M53 93 q7 7 14 0" stroke="#1f1f24" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${s(29,91,90)}
  ${a(62,36,-6)}`,galletita:()=>`
  <rect x="12" y="78" width="96" height="22" rx="11" fill="#c27a3a"/>
  <rect x="32" y="70" width="56" height="50" rx="22" fill="#c27a3a"/>
  <circle cx="60" cy="52" r="32" fill="#cf8945"/>
  <path d="M18 83 l3 4 l3 -4 l3 4 M93 83 l3 4 l3 -4 l3 4" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M34 72 q26 12 52 0 v9 q-26 12 -52 0z" fill="#2fbf71"/>
  <path d="M74 78 l6 22 l9 -3 l-6 -20z" fill="#27a862"/>
  <circle cx="60" cy="96" r="4" fill="#d62839"/>
  <circle cx="60" cy="108" r="4" fill="#2fbf71"/>
  ${o(48,72,50)}
  <path d="M41 42 q6 -4 11 0 M68 42 q6 -4 11 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M49 62 q11 9 22 0" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  ${s(39,81,60)}
  ${a(62,22,8,.85)}`,estufita:()=>`
  <g class="calor" stroke="#ffb02e" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8">
    <path d="M40 22 q-5 -6 0 -12 q5 -6 0 -12"/>
    <path d="M60 18 q-5 -6 0 -12 q5 -6 0 -12"/>
    <path d="M80 22 q-5 -6 0 -12 q5 -6 0 -12"/>
  </g>
  <rect x="28" y="110" width="14" height="8" rx="3" fill="#5a2a1c"/>
  <rect x="78" y="110" width="14" height="8" rx="3" fill="#5a2a1c"/>
  <rect x="18" y="34" width="84" height="80" rx="18" fill="#e4572e"/>
  <rect x="18" y="34" width="84" height="22" rx="11" fill="#ff7a4d" opacity=".5"/>
  <rect x="28" y="72" width="64" height="34" rx="9" fill="#3a1a12"/>
  <g class="brasas" stroke-width="3.4" fill="none" stroke-linecap="round">
    <path d="M34 80 q7 -5 13 0 t13 0 t13 0 t13 0" stroke="#ffb02e"/>
    <path d="M34 89 q7 -5 13 0 t13 0 t13 0 t13 0" stroke="#ff7a1a"/>
    <path d="M34 98 q7 -5 13 0 t13 0 t13 0 t13 0" stroke="#ffb02e"/>
  </g>
  ${o(46,74,54)}
  <path d="M53 62 q7 6 14 0" stroke="#1d1d1f" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  ${s(34,86,61)}
  ${a(38,34,-18,.62)}`},l={pandita:`Pandita`,galletita:`Galletita`,estufita:`Estufita`};function u(e,t=``){return`<svg class="mascota mascota--${e} ${t}" viewBox="0 0 120 124" role="img" aria-label="${l[e]}" overflow="visible">${c[e]()}</svg>`}var d={pandita:[`¡Abrazo de panda! 🐼`,`Hoy toca comer bambú… o galletas`,`¿Ya abriste tu regalo?`,`Me encanta diciembre 💚`],galletita:[`¡No me muerdas! 🍪`,`Huelo a canela y jengibre`,`Soy dulce, como tú`,`¿Quién quiere galletas?`],estufita:[`¡Te mantengo calientita! 🔥`,`Abrazo calentito en camino`,`¿Tienes frío? Ven acá`,`Prendida al 100% de amor`]};export{t as a,i as c,r as i,l as n,e as o,u as r,n as s,d as t};