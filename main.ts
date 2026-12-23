import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const input = JSON.parse(readFileSync("POSTS.json", "utf8")) as { posts?: unknown };
const posts = input.posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  throw new Error("POSTS.json must contain 1 to 4 posts");
}
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    throw new Error(`Invalid X status URL: ${String(post)}`);
  }
}
const entry = {
  playCode: "makefun-tablet-atlas-haven",
  author: "@dindy",
  boostedAccount: "@0x_wach",
  posts,
};
const outputPath = "output/entry.json";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, JSON.stringify(entry, null, 2) + "\n");
console.log(`Wrote ${outputPath} with ${posts.length} posts`);
