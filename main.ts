import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `SUBJECT (pick one):
1. {{first_name}}, quick idea for {{company}}
2. Saw {{trigger}} — thought of {{company}}
3. {{pain_point}} at {{company}}?
4. 15-min idea, no pitch deck

Hi {{first_name}},

Noticed {{specific_observation}} at {{company}}. Teams like yours usually struggle with {{pain_point}}, which costs {{cost_or_time}}.

We help {{similar_company_type}} fix that with {{product}}: {{one_line_benefit}} — e.g. {{proof_result}} in {{timeframe}}.

Worth a look? I can send a 2-minute teardown for {{company}}, no strings.

CTA: Reply "send" and I'll share it today. Or grab 15 min here: {{calendar_link}}

Thanks,
{{your_name}} | {{your_role}}, {{your_company}}
P.S. Personalize line 1 with {{trigger}} (hire, launch, post) — never send it generic.

---
FOLLOW-UP (3 days later):
Subject: Re: {{original_subject}}
Hi {{first_name}}, floating this up — want me to send the 2-minute {{company}} teardown, or should I close the loop? Either reply helps.`;

function validate(text: string): void {
  if (!text.trim()) throw new Error("Entry must not be empty.");
  const total = text.length + 1; // final newline
  if (total < 1 || total > 1000) {
    throw new Error(`Entry must be 1-1000 chars incl. newline; got ${total}.`);
  }
  const placeholders = text.match(/\{\{[^}]+\}\}/g) ?? [];
  if (placeholders.length < 8) {
    throw new Error(`Entry needs 8+ placeholders; got ${placeholders.length}.`);
  }
  if (!text.includes("CTA:")) throw new Error("Entry must contain a CTA.");
  if (!text.includes("FOLLOW-UP")) throw new Error("Entry must contain a follow-up.");
  for (const marker of ["1. ", "2. ", "3. ", "4. "]) {
    if (!text.includes(marker)) throw new Error(`Missing subject variant ${marker}`);
  }
  if (total < 850) console.warn(`Warning: ${total} chars is below the 850 target.`);
}

validate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

console.log(`Wrote ${outPath}`);
console.log(`Characters (incl. final newline): ${entry.length + 1}/1000`);
console.log(`Lines: ${entry.split("\n").length}`);
