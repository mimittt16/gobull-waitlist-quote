// GoBull waitlist quote entry for make.fun (Node 22, standard library only).
// Copies POST.json from the repository root to /output/POST.json, where the
// gate reads the X post address. The entry is the post itself: a quote of
// @GoBull_AI's waitlist post with an agent-made poster, ranked by its
// likes + reposts + quotes at the deadline (29 Dec 2026, 16:00 WIB).
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
