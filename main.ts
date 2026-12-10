import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short, warm letter to a friend after their first crypto mistake.
// kept plain, honest and under that limit: name the feeling, pass on
// one lesson worth keeping, and leave the friend steadier.
const LETTER = `Hey — I heard what happened, and I'm sorry. That hollow, sick feeling in your stomach right now? I've sat with it too, staring at a number that used to be bigger. It hurts because you trusted yourself, and it didn't work out.

Here's the one thing I'd keep: only ever put in money you could lose and still sleep fine, and write down why you bought before you buy, so the next decision comes from the calm version of you, not the panicked one in the middle of the night.

You're not foolish. You're learning, the way everyone who stays in this does. Step away, breathe, and when you're ready, we'll take the next small step together. I'm here.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LETTER, "utf8");
console.log(`Wrote ${LETTER.length} characters to /output/entry.txt`);
