# DTAdvisor · ATM-Bench-Hard review notes

These records document the [submitted run](https://github.com/cglovecode/atmbench.github.io/tree/8cc1720522525377e263e4d7ae242a321b37bcab/docs/dtadvisor/atm-hard). All 31 predictions, rankings and grades are unchanged.

## 1. Query-time accounting

The Hard row combines two kinds of units. Encoder positions include special tokens and exclude padding. The combined total describes query workload. It does not measure cost or equivalent compute.

| Component | Count | How counted |
| --- | ---: | --- |
| Generative input | 1,699,282 | Advisor, planner and reader prompt usage |
| Generative output | 58,034 | Completion usage for the same calls, including reported reasoning tokens |
| Field query encoder | 879 | One encoding of each question |
| Event query encoder | 879 | A separate encoding of each question for the event retrieval path |
| Cross-encoder | 1,393,546 | Both sides of 7,122 question–candidate pairs, including the repeated question |
| **Total** | **3,152,620** | **1,757,316 generative tokens + 1,395,304 encoder positions** |

The run recorded aggregate counts by stage. We reconstructed the [31 rows](encoder-counts.csv) after review from the original questions, stored first-pass scores and memory records using the frozen preprocessing. The three reconstructed encoder sums match the three run counters separately. Index construction (4,840,713 positions), training and evaluation (9,810 judge tokens) are excluded.

To check the totals, join the CSV to [predictions](https://github.com/cglovecode/atmbench.github.io/blob/8cc1720522525377e263e4d7ae242a321b37bcab/docs/dtadvisor/atm-hard/predictions.jsonl) by ID. For each row, sum the two query columns and `cross_positions` to obtain `encoder_positions`. Add the prediction's prompt and completion counts once to obtain `total_query_units`. The pair count is descriptive.

The two query encodings use [all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/tree/1110a243fdf4706b3f48f1d95db1a4f5529b4d41) at a 256-position limit. The [ms-marco-TinyBERT-L2-v2 reranker](https://huggingface.co/cross-encoder/ms-marco-TinyBERT-L2-v2/tree/81d1926f67cb8eee2c2be17ca9f793c7c3bd20cc) uses the same uncased BERT WordPiece vocabulary. Each pair is an original question and a candidate serialized in this order — modality, date, location, cleaned OCR (first 190 characters), joined tags (first 120 characters), summary and detail. Pair encoding uses longest-first truncation at 224 positions. Counts sum the attention mask after truncation. Candidate IDs were reconstructed from the first-pass scores and cross-checked against every populated reranker entry.

## 2. Activity search

### Trigger and scope

The run began at 04:51:11 UTC on 28 December 2026. The planner received the question, public question type, examples from retrieval and an archive calendar. It chose one of six modes. The frozen planner described `activity` as “attendance, participation, activities and related documents”. Invalid modes defaulted to `event`. Only an exact normalized mode of `activity` enabled the branch. There was no question ID, literal question match, named conference, answer list or target count in this trigger.

The branch is specialized. Its vocabulary favors academic meeting artifacts. We developed it with visibility into the public Hard questions, references, labeled evidence and earlier results. An earlier development version already used a conference sweep for attendance questions. We froze the submitted configuration before the end-to-end run and did not use reference answers, annotated ID lists or grades as inference inputs. We observed one activation in 31 questions and have not tested the trigger on Main.

### Frozen retrieval logic

The following pseudocode isolates the activity-specific operations. Shared retrieval supplies the base score, neighborhood boost and standard candidate pools. Date windows are inclusive. With no valid windows, all dates qualify.

```text
if normalized_plan.mode == "activity":
    for each record:
        add 1.6 for a symposium match and 3.4 for a badge match
        subtract 1.35 for email
        subtract 2.6 if valid windows exist and the date is outside them
    apply the shared temporal-neighbor boost
    initial = best 32 records
    extras = concatenate the best 48 media in windows of at most 7 days,
             the best 42 media with exact place matches, and the best 32 subject hits
    group in-window media matching badge OR symposium by (year-month, city[0:10])
    visit groups by descending size and append up to 3 best records per group,
        capped at 70 records across groups
    ranked = stable_unique(initial[:10] + advisor[:3] + event_hits[:6]
                           + initial + extras + best 135 records)[:135]

    sweep = []
    for photo or video in capture-time order over the whole archive:
        s = summary + " " + OCR[:175] + " " + location
        skip unless sweep_pattern matches s, ignoring case
        if 4 or more already kept that day:
            skip unless /badge|registration|delegate|pass /i matches s
        keep record and increment that day's count
    keep only sweep records within the planned windows
    reader_ids = stable_unique(ranked[:60] + sweep + ranked[60:])[:216]
```

The first two patterns match normalized summary, detail, OCR and tags. The last pattern applies to the separate sweep above. The sweep uses fixed patterns and the planned time window. It does not filter by the names generated by the planner.

```text
badge       \b(?:badges?|lanyards?|name tag|name card|registration card|attendee pass|participant card|conference pass|conference id|identity card|congress pass|id card|delegate card|visitor pass|admission pass)\b
symposium   \b(?:conferences?|meeting|symposium|convention|poster|workshop|congress|proceedings|researcher|keynote|lectur\w+|presentations?|seminar|meeting|summit|annual meeting|plenary|academic|registration)\b
sweep       \b(?:conferenc\w*|symposium|conference registration|keynote|badge|poster session|workshop|speaker|name tag|academic meeting|congress|conference hall|delegate|paper presentation|lanyard)\b
```

The activity path also uses longer OCR excerpts and supplies the reader with the instruction quoted below. For this open-ended question, the visual selector took the best 34 eligible media items. A badge or symposium match qualified a safe item for selection and added five points to its selection score. It does not insert or delete conference names in the output.

### Observed activation · question 16

**ID** `30ad0a48-89ef-46c4-a388-a3c872bd16b8` · `open_end`

> Today is July, 1 2025, Help me recall all the acadamic conference I went to in the past two years. (Leave out one-day seminars/workshops)

The advisor returned 27 slots, exceeding the limit of 24, and repeated slot 36. Validation discarded the entire selection. The planner received the top 25 event hits with no advisor-selected items. The following values came from the recorded planner response. In particular, the dates, places and event names in this plan were model outputs.

<details>
<summary>Normalized planner output</summary>

```json
{
  "documents": [
    "conference programme",
    "program",
    "schedule",
    "agenda",
    "registration",
    "conference badge",
    "invitation",
    "proceedings",
    "presentation slide",
    "venue sign",
    "attendance confirmation",
    "email"
  ],
  "focus": "Search the full window worldwide, not just the listed places. Verify personal attendance and multi-day duration, group related sessions under each conference, and exclude standalone one-day seminars and workshops. Reconcile conflicting caption and file dates.",
  "media": "any",
  "mode": "activity",
  "needs_text": true,
  "places": [
    "Sydney",
    "ICC Sydney",
    "Bangkok",
    "Siam Kempinski Hotel",
    "New Orleans",
    "Porto",
    "Glasgow",
    "Milan",
    "Santiago de Compostela",
    "London",
    "Newcastle upon Tyne",
    "Durham"
  ],
  "spans": [
    [
      "2023-07-01",
      "2025-07-01"
    ]
  ],
  "subjects": [],
  "terms": [
    "conference",
    "conf",
    "congress",
    "symposium",
    "annual meeting",
    "research poster",
    "keynote",
    "academic",
    "Web Conference",
    "Web2025",
    "WWW",
    "ACL",
    "NeurIPS",
    "MIRC",
    "AI",
    "workshop"
  ]
}
```

</details>

The plan covered 1 July 2023 through 1 July 2025. The sweep retained 86 media records across the archive, 84 in that window. Of those, 35 were already among the 135 ranked records. The other 49 brought the reader input to 184 distinct cards. The reader also received 34 source views on nine contact sheets.

[Complete reader order](activity-evidence.csv) lists one-based slots, source IDs, ranks before the sweep, ranks in the windowed sweep and contact-sheet numbers. A blank cell means that record was absent from that stage. All 184 slots had text. Only the slots with a sheet number also had an attached view.

| Reader slot | Source ID | Evidence available to the reader | Result in the answer |
| ---: | --- | --- | --- |
| 33 | `20231210_111815` | NeurIPS 2023 badge | Included |
| 59 | `20240701_120945` | UKIS 2024 badge | Included |
| 35 | `20240811_150248` | ACL 2024 badge | Included |
| 27 | `20240930_132654` | European Conference on Computer Vision badge | Included |
| 96 | `20241021_153837` | ECAI conference badge | Included |
| 107 | `20241127_193516` | BMVC 2024 presentation, added by the sweep | Included |
| 113 | `20250223_100830` | ROBOVIS 2025 conference registration invoice, added by the sweep | Explicitly excluded |
| 2 | `20250428_114126` | The Web Conference pass | Included |

This table maps observable evidence to the answer. The reader did not return per-claim citations. We cannot identify which particular view caused each decision.

**Activity instruction given to the reader**

> Use primary artifacts, signs, registrations, program information and local capture history to establish actual participation. A plan, invitation or generic topic match does not show attendance. Cover the requested interval including all relevant years. Separate the main activity, individual sessions and satellite events. If asked about a specific day use the actual program or schedule. Check every record for multiple distinct items and every view of an item, deduplicating concepts but retaining individual records when requested.

**Original reader output**

```json
{"answer":"You attended seven multi-day academic conferences in the two years before 1 July 2025:\n\n1. NeurIPS 2023 — New Orleans, USA, 10–16 December 2023.\n2. UKIS 2024 (UK and Ireland Speech Conference) — Cambridge, UK; photographed on its opening day, 1 July 2024.\n3. ACL 2024 (Annual Meeting of the Association for Computational Linguistics) — Bangkok, Thailand, 11–16 August 2024.\n4. ECCV 2024 (European Conference on Computer Vision) — Milan, Italy, 29 September–4 October 2024.\n5. ECAI 2024 (European Conference on Artificial Intelligence) — Santiago de Compostela, Spain, 19–24 October 2024.\n6. BMVC 2024 (British Machine Vision Conference) — Glasgow, UK; photographed attending on 25–27 November 2024.\n7. The Web Conference 2025 — Sydney, Australia, 28 April–2 May 2025.\n\nI counted conference workshops and sessions under their parent conferences, not separately. I left out ROBOVIS 2025: the registration invoice alone does not establish attendance."}
```

The open-answer formatter extracted `answer` and stripped surrounding whitespace. The resulting string matches the [submitted prediction](https://github.com/cglovecode/atmbench.github.io/blob/8cc1720522525377e263e4d7ae242a321b37bcab/docs/dtadvisor/atm-hard/predictions.jsonl#L16) exactly. The reader rejected the ROBOVIS invoice as insufficient proof of attendance. The [official judge](https://github.com/cglovecode/atmbench.github.io/blob/8cc1720522525377e263e4d7ae242a321b37bcab/docs/dtadvisor/atm-hard/official-evaluator/atm_gpt-5-mini.json) counted the missing event as an error. **Question score = 0.** We kept that result.

After scoring, we checked the eight annotated sources. Six were already in the ranked set and all eight appeared in the final context. The sweep preserved the first 60 slots. Only `20250428_114056` matched the reference IDs in the top ten, giving **Recall@10 = 1/8 (12.5%)** on this question. The earlier activity scoring can affect ranks even though the later sweep cannot change the top ten.

For comparison with the archived run, the SHA-256 digests of the serialized requests use compact UTF-8 JSON with sorted keys. The reader digest includes the encoded contact sheets.

- Planner `94a925b21099fa9868b9e51883e88e3d486070a552cf162c7ece22bb63be1ec1`
- Reader `4a3f2a84aceb6122591618c23721bde7a8ac2d3d9cabfcae822b8a4803c54315`
