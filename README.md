# Fastest CSV Dedupe Sprint in Node

Entry program: `main.mjs` — reads CSV from /input/<id>.in, keeps the header once unchanged, removes exact duplicate data rows keeping the first occurrence and original order, ignores a single trailing empty line, and writes /output/<id>.out with a newline ending every line.

`main.ts` is the hand-in program: it writes `main.mjs` to /output/entry.txt for judging.
