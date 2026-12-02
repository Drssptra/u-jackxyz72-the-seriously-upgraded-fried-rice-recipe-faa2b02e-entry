// The Seriously Upgraded Fried Rice Recipe — make.fun bounty entry.
// Writes one complete recipe (1-1000 chars) to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const recipe = `GARLIC-BUTTER WOK-HEI FRIED RICE (serves 2, 15 min)
RICE: 400g cold day-old jasmine rice.
SAUCE: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp fish sauce, 1 tsp sesame oil, 1/2 tsp sugar.
PROTEIN: 150g chicken thigh, 1 tsp soy + 1 tsp cornstarch.
VEG: 80g peas, 1 carrot, 3 onions.
EGG: 2 eggs beaten. AROMATICS: 4 garlic cloves, 1 tbsp ginger, 1 tbsp chilli crisp.
1. Smoking-hot wok, 1 tbsp oil; sear chicken 2 min; remove.
2. Fry garlic + ginger 20 sec; scramble eggs 30 sec; remove.
3. 1 tbsp oil, rice in, char 1 min, toss 2 min on max heat.
4. Sauce round the wok edge; toss 1 min.
5. Fold in chicken, peas, carrot, egg, onions; 1 min.
6. OFF heat, stir in 15g cold butter + chilli crisp.
VARIATIONS: Prawn & pineapple (150g prawns, 80g pineapple). Kimchi & spam (100g each, skip fish sauce).
TIPS: (1) Cold day-old rice — warm rice clumps. (2) Never crowd the wok; fry in batches so grains crisp. (3) Sauce on the hot wok edge, never on the rice — it caramelises for wok hei.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${recipe.length} chars)`);
