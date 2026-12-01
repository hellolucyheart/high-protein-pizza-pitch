// Pitch the 1 kg High-Protein Pizza — entry program for make.fun.
// Writes the pitch to /output/entry.txt, the path the grader reads.
// Runs on Node 22 with no dependencies and no network access.
import { mkdirSync, writeFileSync } from "node:fs";

// Protein math for the whole 1 kg pizza (standard nutrition values):
//   Crust: 200 g fat-free Greek yoghurt (~10 g protein/100 g) = 20 g
//          + 200 g strong bread flour (~12 g/100 g) = 24 g
//          + 1 egg = 6 g                                  -> 50 g
//   Sauce: 120 g tomato passata (~1.5 g)                  -> ~1.5 g
//   150 g reduced-fat mozzarella (~24 g/100 g)            -> 36 g
//   150 g cooked chicken breast (~31 g/100 g)             -> 46.5 g
//   60 g turkey pepperoni (~20 g/100 g)                   -> 12 g
//   120 g mushrooms, peppers and onion                    -> ~2 g
//   Total weight: ~1,000 g. Total protein: ~148 g, stated
//   conservatively in the pitch as "about 145 grams".
const PITCH =
  "One kilo of pizza, about 145 grams of protein, and not a single sad diet compromise. " +
  "The crust is 200 g fat-free Greek yoghurt kneaded with 200 g strong flour and one egg, " +
  "soft inside, crisp at the edges, no protein powder anywhere. " +
  "On top: 150 g shredded chicken breast, 150 g mozzarella that actually bubbles and browns, " +
  "60 g turkey pepperoni, and a garlicky tomato sauce. " +
  "Fifteen minutes in a hot home oven and it comes out blistered, cheesy, properly filling, " +
  "a whole pizza to share, or to finish yourself and still feel good about. " +
  "Bake it tonight: your Friday-night pizza just grew up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote /output/entry.txt (${PITCH.length} characters).`);
