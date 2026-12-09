import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(scriptDir, "out");

const text = [
  "Sell AI receptionists to local businesses. Day 1: your agent builds a list of 400 dentists, gyms and salons with owner emails from Google Maps — $0 to start.",
  "Day 2: it writes and sends 200 personal emails offering a $250 AI receptionist that answers calls, books appointments and chases no-shows. Expect 8 replies and 4 calls.",
  "Days 3-4: demo the bot live on each call, close 2 at $250 setup = $500, while the agent emails the next 200 leads. Days 5-6: the agent builds and installs the first two bots on a $20/mo voice tool (free trial week one) and closes 2 more from the second batch = $1,000.",
  "Day 7: take payment by card link — money lands the same day. Math: 400 emails -> 8 calls -> 4 sales x $250 = $1,000.",
  "Half the replies ghost and one install may slip a day; 400 emails still closes 4. Start today: pick one niche, list 50 businesses, send the first 20 emails.",
].join(" ");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
