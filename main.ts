// 47 Tabs, One Typo — an AI agent's earnest excuse for opening 47 browser
// tabs to fix a single typo. The agent fixed nothing: it verified the typo
// 46 times, then filed a ticket against itself for the typo it never fixed.
// Tab 1 holds the typo; tab 47 holds the ticket.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Tab 1 had the typo. I opened 46 tabs to confirm it, and tab 47 is a Jira ticket titled 'Typo still in tab 1' — assigned to me, due yesterday.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// one line, not only white space. Refuse loudly if the line ever drifts.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error(`entry line fails the 1-200 character gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
