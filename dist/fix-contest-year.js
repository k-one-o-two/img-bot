/**
 * One-time fix: re-render the "Best of <year> contest: <n>" caption on every
 * contest entry in ./contest/ using CONTEST_YEAR from .env.
 *
 * The caption number comes from the entry's photoIndex in the DB (the number
 * people vote with). Files are overwritten in place; the old caption strip
 * (bottom 80px) is painted over. Safe to re-run.
 *
 * Usage:
 *   npx tsx fix-contest-year.ts
 */
import fs from "fs";
import path from "path";
import { init } from "./db.js";
import { contest } from "./contest.js";
import { utils } from "./utils.js";
import { settings } from "./settings.js";
const PROJECT_ROOT = process.cwd();
const main = async () => {
    if (!process.env.CONTEST_YEAR) {
        console.error("CONTEST_YEAR is not set in .env, aborting");
        process.exit(1);
    }
    await init();
    const entries = await contest.getContestList();
    console.log(`Re-captioning ${entries.length} entries with year ${settings.contestYear}`);
    let done = 0;
    for (const entry of entries) {
        if (!fs.existsSync(path.join(PROJECT_ROOT, entry.filename))) {
            console.warn(`skip #${entry.photoIndex}: ${entry.filename} not found`);
            continue;
        }
        await utils.addWatermark(entry.filename, `Best of ${settings.contestYear} contest: ${entry.photoIndex}`, undefined, { replace: true, noPalette: true });
        console.log(`ok   #${entry.photoIndex}: ${entry.filename}`);
        done++;
    }
    console.log(`Done: ${done}/${entries.length}`);
};
main()
    .then(() => process.exit(0))
    .catch((e) => {
    console.error(e);
    process.exit(1);
});
//# sourceMappingURL=fix-contest-year.js.map