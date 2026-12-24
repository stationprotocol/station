---
standard: CONTENT
version: 1.0.0
status: stable
---

# CONTENT Standard

Rules for written words in documents, manifests, and READMEs. Part of [Station](../STATION.md).

---

1. Every file opens by saying what it is, so a reader knows in one line whether to keep reading.
2. Headings name what follows. Vague headings (`Overview`, `Introduction`, `Miscellaneous`, `Notes`, `Other`, `Details`) fail `station check`, except in `DESIGN.md` where section names are fixed.
3. No filler. Phrases such as `simply`, `basically`, `in order to`, `it is important to note`, `please note`, and `as mentioned above` fail `station check` in prose.
4. One place per fact. Replace restatements with a link.
5. Keep texts short: a module `README.md` fits one screen (60 lines or fewer), a repository `README.md` has four required sections, and each standard fits one page.
6. Use the plain noun people already use; every new term must pass the sentence test in [Station §1](../STATION.md#1-words).
7. Write headings in sentence case. Use present tense for what is true now and past tense for what happened.
8. Describe; do not sell. Avoid superlatives, unverifiable claims, and comparisons with named third-party products.
