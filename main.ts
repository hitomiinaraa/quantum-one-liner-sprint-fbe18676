import { mkdirSync, writeFileSync } from "node:fs";

const line = "My therapist calls it commitment issues; I call it unobserved superposition.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
