// A railway pass drawn on a 252 × 92 grid. Each glyph is five pixels wide.
const glyphs = {
  A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30], C:[15,16,16,16,16,16,15],
  D:[30,17,17,17,17,17,30], E:[31,16,16,30,16,16,31], F:[31,16,16,30,16,16,16],
  G:[14,17,16,23,17,17,14], H:[17,17,17,31,17,17,17], I:[31,4,4,4,4,4,31],
  J:[7,2,2,2,2,18,12], K:[17,18,20,24,20,18,17], L:[16,16,16,16,16,16,31],
  M:[17,27,21,21,17,17,17], N:[17,25,25,21,19,19,17], O:[14,17,17,17,17,17,14],
  P:[30,17,17,30,16,16,16], Q:[14,17,17,17,21,18,13], R:[30,17,17,30,20,18,17],
  S:[15,16,16,14,1,1,30], T:[31,4,4,4,4,4,4], U:[17,17,17,17,17,17,14],
  V:[17,17,17,17,17,10,4], W:[17,17,17,21,21,21,10], X:[17,17,10,4,10,17,17],
  Y:[17,17,10,4,4,4,4], Z:[31,1,2,4,8,16,31],
  0:[14,17,19,21,25,17,14], 1:[4,12,4,4,4,4,14], 2:[14,17,1,6,8,16,31],
  3:[30,1,1,14,1,1,30], 4:[2,6,10,18,31,2,2], 5:[31,16,16,30,1,1,30],
  6:[14,16,16,30,17,17,14], 7:[31,1,2,4,8,8,8], 8:[14,17,17,14,17,17,14],
  9:[14,17,17,15,1,1,14],
}

function letters(text, x, y, scale, color) {
  let path = ""
  for (const letter of text) {
    if (letter !== " ") glyphs[letter].forEach((row, j) => {
      for (let i = 0; i < 5; i++) {
        if (row & (16 >> i)) path += `M${x + i * scale} ${y + j * scale}h${scale}v${scale}h-${scale}Z`
      }
    })
    x += 6 * scale
  }
  return `<path fill="${color}" d="${path}"/>`
}

// The two marks underneath the seat number are its digits in Morse code.
function morse(number) {
  return [...number].map((digit, i) => {
    const n = Number(digit)
    const pattern = n <= 5 ? ".".repeat(n).padEnd(5, "-") : ".".repeat(10 - n).padStart(5, "-")
    return [...pattern].map((mark, j) =>
      `<path d="M${194 + i * 28 + j * 5} 72h${mark === "." ? 2 : 4}v2h-${mark === "." ? 2 : 4}z"/>`
    ).join("")
  }).join("")
}

export function ticket(number, stop) {
  const ink = "#211531"
  const repeat = (n, draw) => Array.from({length: n}, (_, i) => draw(i)).join("")
  const cars = repeat(6, i => `<g transform="translate(${36 * i} 0)">
    <path fill="#351934" d="M0 65h36v9H0z"/>
    <path fill="#d64f4f" d="M0 65h34v2H0zm0 6h34v2H0z"/>
    <path fill="#ffc282" d="M1 64h32v1H1z"/>
    <path fill="#ffdf85" d="M2 68h30v2H2z"/>
    <path stroke="#351934" d="M6 68v2m5-2v2m5-2v2m5-2v2m5-2v2"/>
  </g>`)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="756" height="276" viewBox="0 0 252 92" shape-rendering="crispEdges">
<title>Brahmaputra Express to ${stop}, seat ${number}</title>
<defs>
  <linearGradient id="sky" x2="0" y2="1">
    <stop stop-color="#16112f"/><stop offset=".52" stop-color="#50377f"/><stop offset=".75" stop-color="#fa8d84"/><stop offset="1" stop-color="#8d457d"/>
  </linearGradient>
  <clipPath id="paper"><path d="M4 0H180v3h2v2h4V3h2V0h60v3h4v36h-4v3h-3v8h3v3h4v36h-4v3h-60v-3h-2v-2h-4v2h-2v3H4v-3H0V53h4v-3h3v-8H4v-3H0V3h4z"/></clipPath>
</defs>
<style>@media (prefers-reduced-motion:no-preference) {
  #train {animation:ride 2s steps(36) infinite}
  @keyframes ride {to {transform:translateX(-36px)}}
  #stars {animation:twinkle 2.4s steps(4) infinite alternate}
  @keyframes twinkle {to {opacity:.25}}
}</style>
<g clip-path="url(#paper)">
  <path fill="url(#sky)" d="M0 0h252v92H0z"/>
  <path fill="#ffdc89" d="M13 11h7v2h3v2h-3v2h-7v-2h5v-2h-5z"/>
  ${letters("BRAHMAPUTRA EXPRESS", 27, 10, 1, "#ffdc89")}
  ${letters(stop, 13, 25, 2, "#fff3d1")}
  <path fill="#ffe7a4" d="M149 43h8v2h3v3h2v8h-2v3h-3v2h-8v-2h-3v-3h-2v-8h2v-3h3z"/>
  <path id="stars" fill="#fff6df" d="M23 45h1v5h-1zM21 47h5v1h-5zM91 48h1v5h-1zM89 50h5v1h-5zM112 44h1v1h-1zM57 49h1v1h-1zM169 15h1v1h-1zM154 10h1v5h-1zM152 12h5v1h-5z"/>
  <path fill="#b979aa" d="M48 53h26v1H48zm7-1h10v1H55zm60-2h34v2h-34zm21-2h7v2h-7z"/>
  <path fill="#643765" d="M0 60l23-5 19 7 19-5 10 2 17-4 17 5 24-7 25 11 26-11 9 3v16H0z"/>
  <path fill="#2c214c" d="M0 61l27 3 12-5 16 4 20-4 14 6 31-6 18 4 22-2 24-5v18H0z"/>
  <g id="train">${cars}</g>
  <path fill="#1b122e" d="M0 74h184v3H0zm0 6h184v2H0z"/>
  <path fill="#27163b" d="${repeat(6,i=>`M${i*32+8} 77h5v16h-5z`)}"/>
  <path fill="#fda885" d="M138 83h24v1h-24zm9 3h12v1h-12zm-9 3h17v1h-17zM29 85h22v1H29zm37 3h12v1H66z"/>
  <path fill="#ffcf60" d="M184 0h68v92h-68z"/>
  <path stroke="${ink}" stroke-dasharray="2 3" d="M184 5v82"/>
  ${letters("SEAT", 206, 14, 1, ink)}
  ${letters(number, 196, 31, 4, ink)}
  <g fill="${ink}">${morse(number)}</g>
</g>
</svg>\n`
}
