# on-change

Cadence: on change. Run after a commit that touches `src/`, `docs/`, or `station.json`.

Compare `README.md` § Layout with the top level on disk and rewrite the tree if it differs. Rebuild `public/docs/` from `docs/`. Regenerate `public/system/graph.json` from what `src/` imports. Run `station check` and stop green.
