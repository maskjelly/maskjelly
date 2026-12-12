// Run `node tickets.mjs` to deal the cards, verify every outcome and print the tickets.
// This is the 27-card trick. Each click chooses one of three piles. Sandwich
// that pile between the other two, then deal across three rows again.
// The chosen card moves from position p (zero-based) to 9 + floor(p / 3).
// After three deals its only possible position is 13, the middle of the deck.
// Sorting the labels for display makes each row easier to scan on a phone.
import assert from "node:assert/strict"
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { ticket } from "./art.mjs"

const site = "https://whiteye.in"
const gh = "https://github.com/maskjelly"
const stops = [
  ["WINDOWS XP", site + "/xp"],
  ["MORSE", gh + "/morse"],
  ["THE LOG", site + "/blog/the-log-is-the-database"],
  ["PLAIN CORNERS", site + "/plain-corners"],
  ["TIVM", gh + "/TiVM"],
  ["THE NETWORK", site + "/blog/the-network-is-not-a-wire"],
  ["INSTANTKV", gh + "/instantKV"],
  ["FIRESCOPE", gh + "/firescope"],
  ["RAFT", site + "/blog/the-consensus-problem-and-why-raft-exists"],
  ["RUSHORT", gh + "/rushort"],
  ["POLYNOMIALS", site + "/blog/polynomials-at-the-speed-of-silicon"],
  ["ROVE", gh + "/rove"],
  ["ARRIVAL", gh + "/arrival"],
  ["MEMORY ORDER", site + "/blog/memory-ordering-is-not-what-you-think"],
  ["X POLISH", gh + "/x-polish"],
  ["THE ORACLE", site + "/oracle"],
  ["BRAHMAPUTRA", site],
  ["BYZANTIUM", site + "/blog/byzantine-fault-tolerance-when-nodes-lie"],
  ["COMUSE", gh + "/comuse"],
  ["TELEMETRY", site + "/telemetry"],
  ["STORAGE", site + "/blog/your-storage-is-lying-to-you"],
  ["THE CRAWLER", site + "/crawler-guide"],
  ["THE BENCHMARK", site + "/blog/16m-rps-rust-url-shortener"],
  ["THE SOURCE", gh + "/whiteye.in/blob/main/lib/river.ts"],
  ["XP LIBRARY", site + "/xp/blog"],
  ["THE WORKBENCH", site + "/uses"],
  ["THE TRICK", gh + "/maskjelly/blob/main/tickets.mjs"],
]

const deck = [18, 4, 11, 1, 22, 15, 14, 2, 9, 7, 19, 26, 20, 10, 5, 24, 17, 3, 12, 25, 21, 6, 13, 23, 27, 8, 16]
const pad = n => String(n).padStart(2, "0")
const outcomes = new Set()
const here = new URL("./", import.meta.url)
mkdirSync(new URL("assets/tickets/", here), { recursive: true })

function deal(cards, round = 1, candidates = cards) {
  if (round === 4) {
    const n = cards[13]
    assert.deepEqual(candidates, [n])
    outcomes.add(n)
    const [stop, url] = stops[n - 1]
    assert.ok(stop.length <= 13, "Destination too wide for a ticket: " + stop)
    const file = "assets/tickets/" + pad(n) + ".svg"
    writeFileSync(new URL(file, here), ticket(pad(n), stop))
    return `<p><a href="${url}"><img src="${file}" width="504" alt="Your seat is ${n}. Board the Brahmaputra Express to ${stop}."></a></p>`
  }

  const piles = [0, 1, 2].map(i => cards.filter((_, p) => p % 3 === i))
  return piles.map((pile, i) => {
    const [top, bottom] = piles.filter((_, j) => j !== i)
    const labels = [...pile].sort((a, b) => a - b).map(pad).join(" ")
    const next = deal([...top, ...pile, ...bottom], round + 1, candidates.filter(n => pile.includes(n)))
    return `<details name="deal-${round}">
<summary>${"①②③"[round - 1]} &nbsp;<code>${labels}</code></summary>
${next}
</details>`
  }).join("\n")
}

const game = `<details>
<summary><strong>Pick a seat. I’ll guess it in 3 clicks.</strong></summary>
<p>Think of a number from <strong>1 to 27</strong>. Tap its row in ①, then ②, then ③. Each ticket goes somewhere different.</p>
${deal(deck)}
<p><sub>Change a row to play again. <a href="${gh}/maskjelly/blob/main/tickets.mjs">How the trick works</a></sub></p>
</details>`

assert.equal(outcomes.size, 27)
assert.equal(new Set(stops.map(([, url]) => url)).size, 27)
const readme = new URL("README.md", here)
const source = readFileSync(readme, "utf8")
const marker = /<!-- train -->[\s\S]*?<!-- end train -->/
assert.match(source, marker)
writeFileSync(readme, source.replace(marker, () => "<!-- train -->\n" + game + "\n<!-- end train -->"))
