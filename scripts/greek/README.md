# Greek texts

`build_greek_texts.py` writes the Greek course's data in `src/data/greek/*.generated.ts`
from open sources. Run it from the repo root with a folder holding the sources:

```
python3 scripts/greek/build_greek_texts.py /path/to/src
```

| Folder in `src` | What | Licence |
| --- | --- | --- |
| `morphgnt/61-Mt.txt` … `87-Re.txt` | SBL Greek New Testament, parsed (github.com/morphgnt/sblgnt) | text CC BY 4.0, analysis CC BY-SA 3.0 |
| `dodson.xml` | Dodson's Greek lexicon (github.com/biblicalhumanities/Dodson-Greek-Lexicon) | public domain |
| `BSB.csv` | Berean Standard Bible (github.com/scrollmapper/bible_databases) | public domain |
| `treebank_data/v2.1/Greek` | Perseus Ancient Greek Dependency Treebank (github.com/PerseusDL/treebank_data) | CC BY-SA 3.0 |
| `canonical-greekLit` | Perseus Greek texts and public-domain translations (github.com/PerseusDL/canonical-greekLit) | CC BY-SA |
| `lexica/CTS_XML_TEI/perseus/pdllex/grc/lsj` | LSJ (github.com/PerseusDL/lexica) | CC BY-SA |

`gloss_overrides.json` holds hand-written glosses: `nt` for New Testament words Dodson lacks,
`classical` for learner-friendly glosses of classical words (LSJ's are too dense), and `forms`
for words of the Plato readings that the treebank doesn't cover.

The script stops with a list of anything it can't analyse or gloss. Never type Greek into the
generated files by hand. After a rebuild, run `npm run verify`.
