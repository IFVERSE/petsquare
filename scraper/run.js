#!/usr/bin/env node
import { config } from "dotenv";
import { syncApprovedFeeds } from "./lib/approved-feeds.js";

config({ path: ".env.local", quiet: true });
try {
  const args = process.argv.slice(2);
  if (args.some(arg => arg !== "--dry-run")) throw new Error("The only supported option is --dry-run.");
  const result = await syncApprovedFeeds({ dryRun: args.includes("--dry-run") });
  console.log(result.feeds.length
    ? `Read ${result.itemCount} products from ${result.feeds.length} approved Awin feeds.`
    : "No approved Awin feeds configured.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
