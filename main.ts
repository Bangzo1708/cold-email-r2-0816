import { writeFileSync } from "node:fs";

// Cold Email Formula Any Sales Team Can Send
// Chosen angle: specific observation + peer proof + a 3-line teardown offer.
// Every bracketed placeholder is meant to be filled in under a minute.

const MAX_CHARS = 1000;

const subjects: string[] = [
  "1. [Company] + [specific result]?",
  "2. Idea for [pain metric] at [Company]",
  "3. Quick teardown: [page/process]",
];

const opener: string[] = [
  "Hi [Name],",
  "",
  "Saw [specific observation] at [Company]. Teams like [peer company] used [your product] to [specific result] in [timeframe] without [common cost].",
];

const body: string[] = [
  "",
  "Worth a look? I can send a 3-line teardown of [page/process] showing where [pain metric] is leaking — no deck, no pitch call.",
];

const cta: string[] = [
  "",
  'Reply "send" and I\'ll share it today.',
  "",
  "— [Your name], [Role]",
];

const followUp: string[] = [
  "",
  "Follow-up (Day 3):",
  "Subject: Re: [subject]",
  "",
  '[Name], I marked the exact step where [pain metric] drops. Reply "send" for the 3 lines, or "close" and I\'ll drop it.',
];

function buildEntry(): string {
  const sections: string[][] = [
    ["Subject options (pick 1):", ...subjects, ""],
    opener,
    body,
    cta,
    followUp,
  ];
  return sections.map((lines) => lines.join("\n")).join("\n") + "\n";
}

function validate(entry: string): void {
  if (entry.length > MAX_CHARS) {
    throw new Error(`Entry is ${entry.length} chars; limit is ${MAX_CHARS}.`);
  }
  const requiredPlaceholders = [
    "[Name]",
    "[Company]",
    "[specific observation]",
    "[specific result]",
    "[pain metric]",
  ];
  for (const placeholder of requiredPlaceholders) {
    if (!entry.includes(placeholder)) {
      throw new Error(`Missing placeholder: ${placeholder}`);
    }
  }
  if (!entry.includes('Reply "send"')) {
    throw new Error("Missing the single clear CTA.");
  }
}

const entry = buildEntry();
validate(entry);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
writeFileSync(outputPath, entry, "utf8");
console.log(`Wrote ${entry.length}/${MAX_CHARS} chars to ${outputPath}`);
