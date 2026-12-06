// Last Slice, One Line — the last slice of pizza speaks.
// The slice was photographed for the group chat, offered to everyone,
// answered by no one — and it is still in the photo.
import { mkdirSync, writeFileSync } from "node:fs";

const OFFER = "They took a photo of me for the group chat, captioned 'who wants it?',";
const SILENCE = "and nobody answered.";
const PUNCH = "I am still in the photo.";

function entryLine(): string {
  const line = [OFFER, SILENCE, PUNCH].join(" ").trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!line.endsWith(PUNCH)) {
    throw new Error("punch must land last");
  }
  return line;
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine(), "utf8");
console.log(`wrote ${entryLine().length} chars to /output/entry.txt`);
