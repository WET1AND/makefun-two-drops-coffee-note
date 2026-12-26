// Coffee-machine note entry — CAP 180, target 120-178, one family-friendly line.
// Candidate pool: 9 drafted notes covering technically-coffee-emotionally-a-
// threat, naming the drops Hope and Despair, 2 ml / 100 ml numbers, thimble
// and biscuit, "more than a tear", little-applause analogy, garnish revenge,
// friendly warning, and the villain-for-throwing-them-away sting.
// Pairwise ranking on specificity, twist, numbers, scene, memorability, voice.
// Runner-up #1 was crisp but "emotionally a threat" stayed abstract.
// Runner-up #6 had the best numbers yet "Management (not really)" winked too
// hard and broke the polite tone; runner-up #9 turned actively spiteful.
// Winner #8 wins on petty, airtight logic: two drops aren't saving coffee,
// they're handing the next person the blame for throwing them away.
// Beats: kind reminder -> two drops -> moral trap -> full pot or none -> thanks.
// Revision pass: dropped "leaving" and "Please" and made the drops the
// grammatical subject, which tightens the sting and leaves cap headroom.
// Polite sting, quick laugh, no names, no links, one note.
// Cap check: code-point length guard throws above CAP before any file write.
// Output contract: /output/entry.txt gets text + newline; log "n/CAP" and text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 180;
const text = "Kind reminder: two drops in the pot don't save coffee, they just make whoever comes next the villain for throwing them away. Brew a full pot or none. Thank you!";

const length = [...text].length;
if (length > CAP) {
  throw new Error(`Entry length ${length}/${CAP} exceeds CAP`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${length}/${CAP}`, text);
