// Grandma's Funniest One-Liner
// The text is pure grandma: an affectionate opener, the book club
// treated like a crack unit, and Margaret's fifty years of marital
// escape experience delivered as the reason they won. The sign-off
// kisses keep it a message she would actually send, not a stand-up
// line wearing a cardigan.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "Darling, book club did an escape room. We escaped in nine " +
  "minutes; Margaret's been escaping husbands since 1974. xx";

// The gate: UTF-8 text of 1 to 120 characters, not only white
// space. This entry is also held to a single line, because the
// brief asks for one text message. Count code points so the
// limit is measured the way a reader counts characters.
function validate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing space");
  }
}

// Brief anchors: the joke needs the book club, the nine-minute
// escape, Margaret, and the 1974 start date. If a future edit
// drops one, the turn collapses, so fail loudly instead of
// quietly shipping a weaker line.
for (const anchor of [
  "Darling,",
  "book club",
  "escape room",
  "nine minutes",
  "Margaret's been escaping husbands since 1974",
  "xx",
]) {
  if (!message.includes(anchor)) {
    throw new Error(`entry lost its grandma-text anchor: ${anchor}`);
  }
}

validate(message);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message, "utf8");
