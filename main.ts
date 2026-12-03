import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Golden Yolk-Coat Fried Rice (serves 2). Need: 3 cups cold day-old cooked rice; 2 egg yolks + 1 whole egg; 150g prawns, peeled; 1 lap cheong (Chinese sausage), diced; 1/2 cup frozen peas; 4 spring onions, sliced; 2 garlic cloves, minced; 1 tbsp grated ginger. Sauce: 2 tbsp light soy, 1 tsp fish sauce, 1 tsp sugar, 1/2 tsp white pepper, 1 tsp sesame oil. 1) Toss rice with yolks until every grain is gold. 2) Wok highest heat, 2 tbsp oil: sear prawns 1 min, set aside. 3) Sausage 2 min till edges crisp; garlic + ginger 30 sec. 4) Rice in, spread flat, untouched 30 sec for smoky char, then toss 2 min. 5) Push rice aside, scramble whole egg in gap till just set; fold all together with peas + sauce, 1 min. Off heat: spring onions. Variations: swap prawns for diced char siu; or stir in 1 tsp chilli crisp at end. Tips: day-old rice is drier, grains stay separate; yolk coat stops clumping, adds richness; screaming-hot wok, unstirred first, gives smoky wok hei, never soggy.";

if (LINE.trim().length === 0) {
  throw new Error("entry is blank");
}
if (LINE.length < 1 || LINE.length > 1000) {
  throw new Error(`entry length ${LINE.length} outside gate 1..1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
