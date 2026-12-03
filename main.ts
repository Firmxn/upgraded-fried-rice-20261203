import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `UPGRADED FRIED RICE
INGREDIENTS
Rice: 1 bowl (250g) cooked rice
Protein: 120g diced chicken thigh
Egg: 1 large egg, beaten
Veg: 1/3 cup thawed peas & carrots
Aromatics: 2 minced garlic cloves, 2 split scallions, 1 tbsp oil
Sauce: 1 tbsp soy sauce, 1 tsp dark soy, 1 tsp oyster sauce, 1/2 tsp sesame oil, 1/4 tsp white pepper
STEPS
0. Spread rice thin; chill uncovered 20m so surface moisture evaporates.
1. Mix sauce. Heat oil in wok HIGH 45s.
2. Brown chicken HIGH 2m; push aside.
3. Scramble egg MED-HIGH 30s till set.
4. Fry garlic & scallion whites HIGH 20s.
5. Add rice & veg; press & toss HIGH 2m.
6. Sauce on rim; toss HIGH 1m till smoky. Off heat; add greens.
VARIATIONS
- Kimchi: Sub 1/3 cup kimchi + 1 tsp gochujang for chicken.
- Shrimp: Use 120g shrimp; finish with 1 tsp butter.
TIPS
1. Cold, dry rice keeps grains separate.
2. High heat & space in pan build smoky wok flavor.
3. Pour sauce on hot rim, not rice, to prevent sogginess.
`;

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, recipe, "utf8");
