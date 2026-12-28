/* ATM-Bench-Hard leaderboard rows — the single copy, shared by leaderboard.html
   (which spends it as the Hard track's `rows`) and index.html (which hands it
   to PricePerfFull for the cost-vs-score chart).

   It lives out here for one reason: the full scatter plots these rows rather
   than keeping a dataset of its own, so both pages have to read the same array
   or the chart and the table drift apart. Everything else on the site stays
   inline per the usual convention.

   Contributor flow is unchanged — append one line to the array below. Field
   reference and per-type conventions are in AGENTS.md; the renderer, columns
   and table provenance is written in each row.

   Row order here is cosmetic (grouped by system family for editing); the table
   sorts itself by the primary column at render time. */

var ATM_HARD_ROWS = [
  // --- Oracle (paper Table 4, Hard column — one row per answer model, harness "-") ---
  { type: 'Oracle', harness: '-', model: 'Qwen3-VL-2B-Instruct', qs: 34.10, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Qwen3-VL-8B-Instruct', qs: 40.14, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Gemini 2.5 Flash',     qs: 55.60, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Gemini 2.5 Pro',       qs: 64.30, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Claude Sonnet 4.5',    qs: 61.90, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Claude Opus 4.5',      qs: 62.70, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'GPT-5',                qs: 66.05, recall: null, total_tokens: null },
  // GPT-5.2 / GPT-5.4 / GPT-5 all raw oracle, 31q hard, reasoning=medium (ATMBench repo) — added 2026-06-06
  { type: 'Oracle', harness: '-', model: 'GPT-5.2',              qs: 50.41, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'GPT-5.4',              qs: 65.19, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'GPT-5.5',              qs: 71.49, recall: null, total_tokens: null },
  // Gemini 3.x raw oracle, 31q hard — added 2026-06-06
  { type: 'Oracle', harness: '-', model: 'Gemini 3 Flash',       qs: 60.10, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Gemini 3 Pro',         qs: 52.10, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Gemini 3.1 Pro',       qs: 55.40, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Gemini 3.1 Flash Lite', qs: 45.70, recall: null, total_tokens: null },
  // open-weight answerer oracle, 31q hard — RAW for multimodal, SGM for text-only MiMo V2.5 Pro — added 2026-06-06
  { type: 'Oracle', harness: '-', model: 'MiniMax M3',           qs: 61.80, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'MiMo V2.5',            qs: 52.10, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'MiMo V2.5 Pro',        qs: 32.70, recall: null, total_tokens: null },
  { type: 'Oracle', harness: '-', model: 'Qwen3.6-27B',          qs: 62.30, recall: null, total_tokens: null },

  // --- Agent (project README; no recall reported by the harness) ---
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5 (medium)',   qs: 51.37, recall: null, total_tokens: 3.18,  cost_usd:  5.84, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5 (high)',     qs: 53.36, recall: null, total_tokens: 3.54,  cost_usd:  7.29, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5 (xhigh)',    qs: 58.37, recall: null, total_tokens: 6.09,  cost_usd: 12.33, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5 (max)',      qs: 55.96, recall: null, total_tokens: 8.87,  cost_usd: 17.22, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Fable 5 (low)',     qs: 46.77, recall: null, total_tokens: 1.95,  cost_usd:  7.93, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Fable 5 (medium)',  qs: 51.69, recall: null, total_tokens: 2.24,  cost_usd: 10.13, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Fable 5 (high)',    qs: 52.55, recall: null, total_tokens: 2.55,  cost_usd: 11.95, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Fable 5 (xhigh)',   qs: 56.42, recall: null, total_tokens: 2.90,  cost_usd: 15.06, link: 'https://github.com/anthropics/claude-code' },
  //     Claude Fable 5.1, added 2026-09-06. Beats Fable 5 at every tier and its
  //     weakest rung outscores Fable 5's best. HIGH AND XHIGH BOTH SCORE 61.02
  //     and that is a real plateau, not a duplicated run: the two disagree on 19
  //     of 31 predictions and on 4 per-question scores, and the partial credit
  //     happens to cancel. xhigh costs 1.85x high for it.
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Fable 5.1 (low)',     qs: 57.26, recall: null, total_tokens: 1.59,  cost_usd:  7.50, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Fable 5.1 (medium)',  qs: 57.46, recall: null, total_tokens: 2.00,  cost_usd:  9.15, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Fable 5.1 (high)',    qs: 61.02, recall: null, total_tokens: 2.91,  cost_usd: 14.70, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Fable 5.1 (xhigh)',   qs: 61.02, recall: null, total_tokens: 4.14,  cost_usd: 27.21, link: 'https://github.com/anthropics/claude-code' },
  //     Claude Opus 5.5 and Sonnet 5.5 low/medium/high added 2026-10-07 (run
  //     2026-10-06). Opus 5.5 xhigh/max, Sonnet 5.5 xhigh and the Haiku 5.5
  //     ladder added 2026-10-10 (run 2026-10-09/10). Every tier listed is 31/31.
  //     Opus 5.5 high beats Opus 5 high by 4.3 points at 60% of its cost; xhigh
  //     dips 1.2 points and max is its best at 4.7x the cost of high. Sonnet 5.5
  //     dips at high, then xhigh jumps 15.3 points to 58.73 at $4.24, above Opus
  //     5.5 high. Haiku 5.5 zigzags the same way and ends at 42.30 for $0.40.
  //     Costs are tokdash's 5-minute cache-write rate, like every other Claude
  //     Code row here; Claude Code writes 1-hour cache, so true list price is
  //     1.3-1.4x (Opus 5.5 high $6.10, not $4.39). Every Claude row shares that
  //     understatement.
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5.5 (low)',      qs: 49.99, recall: null, total_tokens: 1.04,  cost_usd:  1.85, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5.5 (medium)',   qs: 49.96, recall: null, total_tokens: 1.76,  cost_usd:  3.27, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5.5 (high)',     qs: 57.63, recall: null, total_tokens: 2.54,  cost_usd:  4.39, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5.5 (xhigh)',    qs: 56.42, recall: null, total_tokens: 5.05,  cost_usd:  7.57, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 5.5 (max)',      qs: 59.14, recall: null, total_tokens: 15.11, cost_usd: 20.65, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Sonnet 5.5 (low)',    qs: 36.39, recall: null, total_tokens: 1.38,  cost_usd:  1.29, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Sonnet 5.5 (medium)', qs: 48.51, recall: null, total_tokens: 1.74,  cost_usd:  1.48, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Sonnet 5.5 (high)',   qs: 43.44, recall: null, total_tokens: 3.22,  cost_usd:  2.37, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Sonnet 5.5 (xhigh)',  qs: 58.73, recall: null, total_tokens: 5.52,  cost_usd:  4.24, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Haiku 5.5 (low)',     qs: 27.14, recall: null, total_tokens: 2.15,  cost_usd:  0.12, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Haiku 5.5 (medium)',  qs: 38.06, recall: null, total_tokens: 2.85,  cost_usd:  0.15, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Haiku 5.5 (high)',    qs: 30.28, recall: null, total_tokens: 5.47,  cost_usd:  0.23, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Haiku 5.5 (xhigh)',   qs: 42.30, recall: null, total_tokens: 9.01,  cost_usd:  0.40, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 4.7 (max)',     qs: 46.60, recall: null, total_tokens: 6.93,  cost_usd:  9.58, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 4.8',           qs: 41.63, recall: null, total_tokens: 4.42,  cost_usd:  7.49, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 4.7 (xhigh)',   qs: 39.50, recall: null, total_tokens: 5.03,  cost_usd:  7.70, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 4.6',           qs: 33.80, recall: null, total_tokens: 4.93,  cost_usd:  8.01, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Claude Opus 4.7 (w/o SGM)', qs: 23.10, recall: null, total_tokens: 16.95, cost_usd: 19.84, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Sol (low)',          qs: 41.68, recall: null, total_tokens: 5.06,  cost_usd:  9.53, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Sol (medium)',       qs: 58.76, recall: null, total_tokens: 7.52,  cost_usd: 12.52, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Sol (high)',         qs: 51.54, recall: null, total_tokens: 10.19, cost_usd: 14.79, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Sol (xhigh)',        qs: 43.98, recall: null, total_tokens: 11.49, cost_usd: 17.79, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Sol (max)',          qs: 48.30, recall: null, total_tokens: 17.60, cost_usd: 23.90, link: 'https://github.com/openai/codex' },
  //     The Sol rows above stay at the $5/$30 standard rate they were published
  //     at. Tokdash has since listed a temporary promotional $4/$20 (from
  //     2026-08-21), which would show them about 22% lower; it is not applied.
  //     GPT-6.1 Sol and GPT-6 Astra, added 2026-10-07, all six tiers 31/31,
  //     priced at their standard rates ($2/$10/$0.10 and $10/$50/$1 per M in /
  //     out / cache-read). 6.1 Sol rises with effort, unlike 5.6 Sol, and its
  //     high tier ties Opus 5.5 high (57.38 vs 57.63) at three quarters of the
  //     cost. Astra is dominated by it: its best tier, medium, costs 4x Sol high
  //     and scores 8 points lower.
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-6.1 Sol (low)',          qs: 42.10, recall: null, total_tokens: 3.83,  cost_usd:  2.48, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-6.1 Sol (medium)',       qs: 43.51, recall: null, total_tokens: 4.73,  cost_usd:  2.96, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-6.1 Sol (high)',         qs: 57.38, recall: null, total_tokens: 5.68,  cost_usd:  3.30, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-6 Astra (low)',          qs: 44.61, recall: null, total_tokens: 3.59,  cost_usd: 13.32, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-6 Astra (medium)',       qs: 49.33, recall: null, total_tokens: 3.80,  cost_usd: 13.52, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-6 Astra (high)',         qs: 44.67, recall: null, total_tokens: 4.61,  cost_usd: 16.66, link: 'https://github.com/openai/codex' },
  // Luna/Terra costs re-computed at OpenAI's reduced rates (Tokdash v2.0.11, verified
  // 2026-07-31). Tokens and QS are unchanged from the original submission.
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Luna (low)',         qs: 31.57, recall: null, total_tokens: 7.02,  cost_usd:  0.45, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Luna (medium)',      qs: 34.92, recall: null, total_tokens: 8.34,  cost_usd:  0.53, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Luna (high)',        qs: 41.70, recall: null, total_tokens: 13.96, cost_usd:  0.78, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Luna (xhigh)',       qs: 42.39, recall: null, total_tokens: 18.82, cost_usd:  1.01, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Luna (max)',         qs: 28.25, recall: null, total_tokens: 28.82, cost_usd:  1.44, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Terra (low)',        qs: 43.46, recall: null, total_tokens: 6.16,  cost_usd:  4.08, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Terra (medium)',     qs: 28.22, recall: null, total_tokens: 6.71,  cost_usd:  4.32, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Terra (high)',       qs: 38.61, recall: null, total_tokens: 7.83,  cost_usd:  5.01, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Terra (xhigh)',      qs: 40.95, recall: null, total_tokens: 9.36,  cost_usd:  5.96, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.6 Terra (max)',        qs: 44.47, recall: null, total_tokens: 17.21, cost_usd:  9.92, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.5 (xhigh)',     qs: 48.08, recall: null, total_tokens: 22.89, cost_usd: 39.74, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.5 (medium)',    qs: 41.40, recall: null, total_tokens: 16.14, cost_usd: 27.17, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.2',             qs: 39.70, recall: null, total_tokens: 15.46, cost_usd: null,  link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.4',             qs: 29.60, recall: null, total_tokens: 14.29, cost_usd:  9.33, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'GPT-5.2 (w/o SGM)',   qs: 16.30, recall: null, total_tokens: 22.23, cost_usd:  9.22, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Kimi Code',   model: 'Kimi K3-256k (low)',         qs: 48.48, recall: null, total_tokens: 5.39,  cost_usd:  3.68, link: 'https://github.com/MoonshotAI/kimi-code' },
  { type: 'Agent',  harness: 'Kimi Code',   model: 'Kimi K3-256k (high)',        qs: 52.53, recall: null, total_tokens: 7.94,  cost_usd:  5.54, link: 'https://github.com/MoonshotAI/kimi-code' },
  { type: 'Agent',  harness: 'Kimi Code',   model: 'Kimi K3-256k (max)',         qs: 48.47, recall: null, total_tokens: 7.97,  cost_usd:  5.83, link: 'https://github.com/MoonshotAI/kimi-code' },
  { type: 'Agent',  harness: 'Kimi Code',   model: 'Kimi K3 (max)',              qs: 51.35, recall: null, total_tokens: 6.34,  cost_usd:  4.90, link: 'https://github.com/MoonshotAI/kimi-code' },
  { type: 'Agent',  harness: 'Kimi Code',   model: 'Kimi K2.7',                  qs: 49.10, recall: null, total_tokens: 14.12, cost_usd:  3.53, link: 'https://github.com/MoonshotAI/kimi-code' },
  { type: 'Agent',  harness: 'Pi',          model: 'GLM-5.1',             qs: 38.80, recall: null, total_tokens: 8.17,  cost_usd:  4.33, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'Kimi K2.5',           qs: 37.80, recall: null, total_tokens: 9.92,  cost_usd:  2.67, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'MiMo V2.5',           qs: 36.10, recall: null, total_tokens: 18.23, cost_usd:  2.06, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'MiMo V2.5 (w/o SGM)', qs: 18.60, recall: null, total_tokens: 60.46, cost_usd:  5.74, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'MiniMax M3',                qs: 43.23, recall: null, total_tokens: 15.60, cost_usd:  3.39, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'Qwen3.6-27B',               qs: 38.53, recall: null, total_tokens: 7.15,  cost_usd:  2.45, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'Qwen3.6-27B (w/o SGM)',     qs: 16.59, recall: null, total_tokens: 20.84, cost_usd:  6.29, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'MiMo V2.5 Pro',             qs: 31.95, recall: null, total_tokens: 14.57, cost_usd:  4.98, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'MiMo V2.5 Pro (w/o SGM)',   qs: 14.63, recall: null, total_tokens: 49.95, cost_usd: 13.97, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'GLM-5',               qs: 27.00, recall: null, total_tokens: 16.89, cost_usd: 14.92, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Qwen3.5-397B-A17B',   qs: 24.50, recall: null, total_tokens: 12.06, cost_usd:  4.93, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Kimi K2.5',           qs: 30.30, recall: null, total_tokens: 8.46,  cost_usd:  1.81, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Kimi K2.5 (w/o SGM)', qs:  6.50, recall: null, total_tokens: 21.40, cost_usd:  6.40, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'MiniMax M2.5',        qs: 22.90, recall: null, total_tokens: 14.5,  cost_usd:  4.43, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'MiniMax M2.7',        qs: 27.80, recall: null, total_tokens: 13.48, cost_usd:  1.36, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'MiniMax M3',                 qs: 47.31, recall: null, total_tokens: 16.30, cost_usd:  2.83, link: 'https://github.com/sst/opencode' },
  // --- MiniMax M3 on the other two harnesses, added 2026-08-12. One MiniMax
  //     coding plan; Codex and Claude Code hit api.minimaxi.com directly while
  //     Pi and OpenCode use their own built-in providers, so the route differs
  //     even though the plan and the weights do not. Codex's effort is what was
  //     sent, not what was served: the endpoint accepts a `reasoning` block,
  //     returns 200 for bogus values and reports reasoning_tokens 0.
  //     Both answered 30 of 31 and score over 31 as the board's convention
  //     requires, so both are floors. Claude Code's 19.67 is a real model x
  //     harness interaction, not a broken integration — every answer is present
  //     and non-empty; it spent 142K tokens a question against 503K-1.05M for
  //     the other three and answered "Unknown" where they found the record.
  { type: 'Agent',  harness: 'Codex',       model: 'MiniMax M3 (medium)',        qs: 40.01, recall: null, total_tokens: 32.54, cost_usd:  4.34, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Claude Code', model: 'MiniMax M3',                 qs: 19.67, recall: null, total_tokens:  4.41, cost_usd:  1.53, link: 'https://github.com/anthropics/claude-code' },
  // DeepSeek API row.
  { type: 'Agent',  harness: 'OpenCode',    model: 'DeepSeek V4 Flash (0731)',   qs: 38.28, recall: null, total_tokens: 12.54, cost_usd:  0.26, link: 'https://github.com/sst/opencode' },
  // --- DeepSeek's own metered API, same weights as the OpenCode row above —
  //     added 2026-08-06/07. Codex goes over the Responses API (which DeepSeek
  //     shipped shortly before), Claude Code the Anthropic-compatible path, Pi
  //     the OpenAI-compatible one. Separate endpoints and serving stacks, so
  //     these are distinct runs rather than repeats.
  //     All four ran at DeepSeek's server default reasoning effort.
  //     They span 4.6 QS points while tokens span 7x: the harness barely moves
  //     the score and dominates the bill — Codex spends 1.29M tokens a question
  //     against Pi's 185K to buy +4.6.
  //     Costs are list-price recomputations from the token counters, not the
  //     figure Claude Code reports for itself — see the Volcano Engine note.
  //     Claude Code answered 27 of 31 and still scores over 31, as the board's
  //     convention requires, so 39.57 is a floor and not an estimate.
  { type: 'Agent',  harness: 'Codex',       model: 'DeepSeek V4 Flash (0731)',   qs: 41.53, recall: null, total_tokens: 39.87, cost_usd:  0.46, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Claude Code', model: 'DeepSeek V4 Flash (0731)',   qs: 39.57, recall: null, total_tokens:  7.89, cost_usd:  0.18, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Pi',          model: 'DeepSeek V4 Flash (0731)',   qs: 36.94, recall: null, total_tokens:  5.74, cost_usd:  0.13, link: 'https://github.com/earendil-works/pi' },
  // --- DeepSeek V4 Pro (0813), same four harnesses on the same first-party
  //     endpoint — added 2026-08-13. Dated like the Flash rows because
  //     `deepseek-v4-pro` is a moving alias; this is the 0813 checkpoint.
  //     Pi, Claude Code and OpenCode send no reasoning effort and get the
  //     server default; Codex sends `high`, which measures inside the same
  //     band as that default (only `max` separates, ~4.2x reasoning tokens),
  //     so the four are effort-matched.
  //     Same shape as the Flash group, wider: 10.1 QS points while tokens span
  //     7x. Pi wins on a third of Codex's bill and a sixth of its tokens —
  //     Codex spends 1.59M tokens a question against Pi's 258K and still lands
  //     0.6 points behind.
  //     Costs are list-price recomputations from the token counters at
  //     DeepSeek's official rates ($0.435/M in, $0.87/M out, $0.003625/M cache
  //     read), NOT the figure Claude Code reports for itself — see the Volcano
  //     Engine note. The OpenRouter listing for these weights prices cache
  //     reads 12x higher and is deliberately not used.
  //     Claude Code answered 30 of 31 and still scores over 31, as the board's
  //     convention requires, so 43.06 is a floor and not an estimate.
  { type: 'Agent',  harness: 'Pi',          model: 'DeepSeek V4 Pro (0813)',     qs: 45.92, recall: null, total_tokens:  8.01, cost_usd:  0.44, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Codex',       model: 'DeepSeek V4 Pro (0813)',     qs: 45.32, recall: null, total_tokens: 49.35, cost_usd:  1.12, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Claude Code', model: 'DeepSeek V4 Pro (0813)',     qs: 43.06, recall: null, total_tokens:  6.82, cost_usd:  0.61, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'DeepSeek V4 Pro (0813)',     qs: 35.84, recall: null, total_tokens: 12.59, cost_usd:  0.74, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenClaw 🦞', model: 'Kimi K2.5',           qs: 25.40, recall: null, total_tokens: 9.63,  cost_usd:  2.37 },

  // --- Volcano Engine coding plan, four harnesses across three models
  //     (SGM) — added 2026-08-06, Codex GLM-5.2 2026-08-07,
  //     Codex Kimi K2.7 and Doubao 2026-08-12.
  //     Cross-harness reading: Codex leads GLM-5.2, Claude Code leads the rest.
  //     Codex sends no reasoning effort on Kimi K2.7 Code — that endpoint 400s
  //     on the `reasoning` parameter at any value, so there is no tier to sweep.
  //     GLM-5.2 is the widest harness spread on the board for one model
  //     (23.4 to 49.4) — the same weights on the same endpoint.
  //     Omitted deliberately: OpenCode GLM-5.2 (8 of 30 answers were truncation
  //     artefacts, not answers) and Pi LongCat (23 of 31 died on an exhausted
  //     account, leaving 8 real answers).
  //     Three runs are short of 31 questions and score over 31 regardless, as
  //     the board's convention requires: Doubao is 29/31 on Claude Code and
  //     30/31 on OpenCode, LongCat 30/31. Their scores are floors, not
  //     estimates.
  //     Costs are list-price recomputations from the token counters, as every
  //     other row is. NOT the figure each runner reports for itself: Claude Code
  //     prices its own runs at Anthropic rates because the endpoint is
  //     Anthropic-compatible, which overstates these three roughly 4x
  //     ($12.52 rather than $3.29 for GLM-5.2).
  { type: 'Agent',  harness: 'Codex',       model: 'GLM-5.2',               qs: 49.43, recall: null, total_tokens:  9.62, cost_usd:  5.25, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'Kimi K2.7 Code',        qs: 35.79, recall: null, total_tokens: 18.44, cost_usd:  4.57, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'Doubao Seed 2.1 Turbo', qs: 32.99, recall: null, total_tokens:  4.40, cost_usd:  0.99, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Claude Code', model: 'GLM-5.2',               qs: 47.69, recall: null, total_tokens:  4.96, cost_usd:  3.29, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Kimi K2.7 Code',        qs: 47.04, recall: null, total_tokens: 10.66, cost_usd:  3.00, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Doubao Seed 2.1 Turbo', qs: 46.22, recall: null, total_tokens:  9.29, cost_usd:  1.63, link: 'https://github.com/anthropics/claude-code' },
  { type: 'Agent',  harness: 'Pi',          model: 'GLM-5.2',               qs: 45.08, recall: null, total_tokens:  5.04, cost_usd:  3.02, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'Kimi K2.7 Code',        qs: 39.22, recall: null, total_tokens: 17.09, cost_usd:  4.44, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'Doubao Seed 2.1 Turbo', qs: 36.83, recall: null, total_tokens:  4.91, cost_usd:  0.97, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Kimi K2.7 Code',        qs: 37.78, recall: null, total_tokens: 32.88, cost_usd:  6.81, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Doubao Seed 2.1 Turbo', qs: 37.69, recall: null, total_tokens:  9.77, cost_usd:  1.69, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'LongCat 2.0',           qs: 28.22, recall: null, total_tokens: 31.17, cost_usd:  0.72, link: 'https://github.com/sst/opencode' },

  // --- Antigravity (Google's `agy` CLI, run under Harbor), SGM
  //     — added 2026-08-06. Effort is baked into the model id, so each
  //     row is its own model string rather than a tier suffix on one ladder.
  //     The 3.5 Flash ladder completed 2026-08-10 when `low` finished; all
  //     three tiers are 31/31.
  //     Note these cost an order of magnitude more than the Volcano rows above:
  //     the Antigravity path re-reads a large cached context every turn, which
  //     shows up as 20-120M total tokens per 31-question run.
  //     THE 3.5 FLASH LADDER IS BACKWARDS IN COST. Score falls monotonically
  //     from high to low, but low costs twice what high does and medium costs
  //     most of all. Cache reads carry the bill — 79.9M of low's 93.8M tokens
  //     against 44.2M of high's 49.5M — so the cheaper reasoning tier plans
  //     retrieval worse and re-reads the same context more often. Generation is
  //     never the expense: output is 0.66M tokens on low.
  //     `low`'s 31 trials come from two attempts (11 on 2026-08-04 at $1.59/q,
  //     20 re-run on 2026-08-10 at $1.02/q after the first attempt lost 19
  //     trials to quota exhaustion). Each trial is counted once, so the total is
  //     a real 31-trial figure, but it blends two runs at different unit costs.
  //     GEMINI 3.7 FLASH, added 2026-08-23. The first Antigravity ladder that
  //     is monotonic in BOTH score and cost — 3.5 runs backwards in cost and
  //     3.6's score peaks at medium, so this one is the only clean read of what
  //     effort buys. All three tiers answered 31/31. `high` at 62.92 is the
  //     best agent result on this board, ahead of Codex + GPT-5.6 Sol (58.76).
  //     The gain is almost entirely open-ended recall (38.5 -> 53.8 -> 69.2)
  //     while list_recall peaks at medium (79.5) and gives back 8.6 points at
  //     high — spending more thought helps the questions with no fixed answer
  //     and hurts the ones with an exact list.
  //     Priced from tokdash's gemini-3.7-flash ($0.75/$3.75/$0.075 per M in /
  //     out / cache-read), half of 3.6 Flash. That is a real generational cut,
  //     not a snapshot mismatch: tokdash carries 3.5, 3.6 and 3.7 on one basis,
  //     so the three Flash ladders stay comparable without re-pricing anything.
  //     Do not mix in the live OpenRouter listing, which is uniformly half of
  //     tokdash across the family.
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.7 Flash (high)',   qs: 62.92, recall: null, total_tokens:  74.00, cost_usd: 13.58, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.7 Flash (medium)', qs: 59.80, recall: null, total_tokens:  51.02, cost_usd: 10.21, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.5 Flash (high)',   qs: 55.84, recall: null, total_tokens:  49.53, cost_usd: 19.09, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.5 Flash (medium)', qs: 54.43, recall: null, total_tokens: 121.96, cost_usd: 50.18, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.5 Flash (low)',    qs: 50.37, recall: null, total_tokens:  93.77, cost_usd: 37.82, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.6 Flash (medium)', qs: 48.15, recall: null, total_tokens:  54.30, cost_usd: 19.96, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.7 Flash (low)',    qs: 45.18, recall: null, total_tokens:  36.11, cost_usd:  7.70, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.6 Flash (high)',   qs: 44.73, recall: null, total_tokens:  56.57, cost_usd: 21.02, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.1 Pro (high)',     qs: 43.65, recall: null, total_tokens:  54.73, cost_usd: 28.14, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.6 Flash (low)',    qs: 42.77, recall: null, total_tokens:  27.44, cost_usd: 13.59, link: 'https://antigravity.google' },
  { type: 'Agent',  harness: 'Antigravity', model: 'Gemini 3.1 Pro (low)',      qs: 40.26, recall: null, total_tokens:  21.29, cost_usd: 13.41, link: 'https://antigravity.google' },

  // --- Self-hosted Qwen3.8-27B-FP8 (vLLM on the HPC box), all four harnesses ---
  //     SGM, 31 questions, run tag atm-hard-20260307.
  //     REPLACED 2026-08-23 with the MTP-off rerun. The earlier set (47.70 /
  //     43.62 / 42.57 / 39.63) was measured with multi-token prediction on and
  //     with OpenCode at 29/31 and Codex at 28/31; those two were floors. Every
  //     row below answered 31/31, so this is the first clean four-harness set
  //     for these weights. Do not mix the two — the whole series moved at once.
  //     The rerun did NOT establish an MTP effect. Pi gained 2.20 and Claude
  //     Code lost 7.16, opposite signs on the only two harnesses that answered
  //     all 31 both times; at ~3.2 points per question that is two questions
  //     either way, which one run cannot separate from noise.
  //     COST IS A PROXY, NOT A BILL. The endpoint is self-hosted and unmetered,
  //     so nothing was charged; these figures price the measured tokens against
  //     the AkashML hosted listing for the same weights ($0.45 / $3.20 / $0.05
  //     per M in / out / cache-read, supplied 2026-08-18), so the rows can share
  //     the cost axis with metered runs. data.json keeps the `unmetered_endpoint`
  //     flag on all four. Qwen3.6-27B on the same box is still unpriced upstream
  //     while carrying costs here — reconcile the two together, not separately.
  //     Codex spends 29.3M tokens to Claude Code's 5.1M — 5.8x — and lands 8.6
  //     points ahead of it. The bill barely follows: $3.15 against $2.25,
  //     because a flat per-token rate with no cache discount to chase makes
  //     token count and cost nearly the same axis.
  //     REASONING EFFORT: only Pi was swept, so only Pi carries tier suffixes.
  //     The four unsuffixed rows are all the same configuration — this server
  //     accepts `low`, `medium` and its own default, and the default IS xhigh,
  //     reached by omitting the parameter rather than sending it (pi rewrites
  //     `xhigh` to `high` on the wire and the server rejects `high` with a 400).
  //     So an unsuffixed row here means xhigh, not "unspecified".
  { type: 'Agent',  harness: 'Pi',          model: 'Qwen3.8-27B',               qs: 49.90, recall: null, total_tokens: 10.92, cost_usd:  1.89, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Qwen3.8-27B',               qs: 47.49, recall: null, total_tokens: 10.28, cost_usd:  1.73, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'Codex',       model: 'Qwen3.8-27B',               qs: 43.97, recall: null, total_tokens: 29.29, cost_usd:  3.15, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Qwen3.8-27B',               qs: 35.41, recall: null, total_tokens:  5.05, cost_usd:  2.25, link: 'https://github.com/anthropics/claude-code' },
  //     Pi's two lower effort tiers. `medium` is CHEAPER than `low` ($0.83 vs
  //     $1.18) and 4.3 points better, so low is dominated outright — the low
  //     tier rambles, spending 7.02M tokens to medium's 4.45M and still losing.
  //     low answered 30/31 (it never returned 30ad0a48, the question that also
  //     defeated every harness here until Codex recovered it on 2026-08-21), so
  //     26.60 is a floor over the full 31-question denominator, not an estimate.
  { type: 'Agent',  harness: 'Pi',          model: 'Qwen3.8-27B (medium)',      qs: 30.94, recall: null, total_tokens:  4.45, cost_usd:  0.83, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'Qwen3.8-27B (low)',         qs: 26.60, recall: null, total_tokens:  7.02, cost_usd:  1.18, link: 'https://github.com/earendil-works/pi' },

  // --- Self-hosted Qwen3.8-Flash-Next (same vLLM box, weights swapped) ---
  //     Added 2026-09-06. SGM, 31 questions, all four
  //     harnesses, every cell 31/31. Same unmetered endpoint as the 27B above,
  //     so COST IS AGAIN A PROXY: measured tokens priced against the hosted
  //     qwen3.8-flash listing, which is the same model under its vendor name.
  //     EVERY TIER IS SUFFIXED HERE, unlike the 27B block. xhigh is the
  //     server's default, so an unsuffixed row would mean xhigh rather than
  //     "unspecified" — the 27B says so in prose and it is easy to misread.
  //     Three harnesses were swept across effort; Claude Code was not, and
  //     CANNOT be. Its CLI emits byte-identical /v1/messages bodies at every
  //     --effort, and this endpoint drops reasoning_effort on that route anyway
  //     (200 for a value /v1/chat/completions rejects with 400). Its single row
  //     runs at the server default, which is what the (xhigh) suffix records.
  //     THE LADDER IS NOT MONOTONE and the shape repeats across harnesses:
  //     medium scores below low on Codex and OpenCode, and output tokens go
  //     low ~ medium < xhigh on all three. Read medium as buying little over
  //     low on this deployment; the real step is at xhigh.
  { type: 'Agent',  harness: 'Pi',          model: 'Qwen3.8-Flash-Next (low)',    qs: 41.84, recall: null, total_tokens:  4.20, cost_usd: 0.67, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'Qwen3.8-Flash-Next (medium)', qs: 44.99, recall: null, total_tokens:  5.29, cost_usd: 0.82, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'Pi',          model: 'Qwen3.8-Flash-Next (xhigh)',  qs: 51.61, recall: null, total_tokens: 12.15, cost_usd: 1.89, link: 'https://github.com/earendil-works/pi' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Qwen3.8-Flash-Next (low)',    qs: 44.31, recall: null, total_tokens:  5.60, cost_usd: 0.88, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Qwen3.8-Flash-Next (medium)', qs: 40.88, recall: null, total_tokens:  6.05, cost_usd: 0.95, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'OpenCode',    model: 'Qwen3.8-Flash-Next (xhigh)',  qs: 51.70, recall: null, total_tokens:  9.03, cost_usd: 1.40, link: 'https://github.com/sst/opencode' },
  { type: 'Agent',  harness: 'Codex',       model: 'Qwen3.8-Flash-Next (low)',    qs: 50.04, recall: null, total_tokens: 12.47, cost_usd: 0.50, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'Qwen3.8-Flash-Next (medium)', qs: 48.97, recall: null, total_tokens: 12.34, cost_usd: 0.51, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Codex',       model: 'Qwen3.8-Flash-Next (xhigh)',  qs: 48.87, recall: null, total_tokens: 15.11, cost_usd: 0.59, link: 'https://github.com/openai/codex' },
  { type: 'Agent',  harness: 'Claude Code', model: 'Qwen3.8-Flash-Next (xhigh)',  qs: 36.47, recall: null, total_tokens:  7.55, cost_usd: 1.19, link: 'https://github.com/anthropics/claude-code' },

  // --- Memory (one row per system; values from latest project README) ---
  { type: 'Memory', harness: 'A-Mem',     model: 'Qwen3-VL-8B-Instruct', qs:  9.90, recall: 31.70, total_tokens: null, link: 'https://github.com/WujiangXu/A-mem' },
  { type: 'Memory', harness: 'Mem0',      model: 'Qwen3-VL-8B-Instruct', qs:  9.20, recall: 23.70, total_tokens: null, link: 'https://github.com/mem0ai/mem0' },
  { type: 'Memory', harness: 'MemoryOS',  model: 'Qwen3-VL-8B-Instruct', qs: 13.70, recall: 32.70, total_tokens: null, link: 'https://github.com/BAI-LAB/MemoryOS' },
  { type: 'Memory', harness: 'MemPalace', model: 'Qwen3-VL-8B-Instruct', qs:  9.70, recall: 28.30, total_tokens: null, link: 'https://github.com/MemPalace/mempalace' },
  { type: 'Memory', harness: 'SimpleMem', model: 'Qwen3-VL-8B-Instruct', qs:  3.20, recall:  7.00, total_tokens: null, link: 'https://github.com/aiming-lab/SimpleMem' },
  // Rolling-Memory (zhao): single uninterrupted Hard31 runs on fixed 2B SGM (0 LLM calls at index & retrieval; DeepSeek V4.1 Flash 0-64 smart adaptive delivery QS 39.46304328182886%, 1.006764M server-logged system tokens, $0.040793 at DeepSeek official cache-hit/miss rates [$0.028/$0.28/$0.42 per 1M, off-peak $0.020397; uncached ceiling $0.285841]; Qwen3-VL-8B-Instruct homogeneous answer row with retrieval cap 10 + adaptive 1-10 delivery, not the official K=10 baseline, QS 16.62826420890937%, 0.206849M llama.cpp server system tokens [204,571 prompt-eval + 2,278 generated], $0.038053 at official Qwen list rates [$0.18/$0.54 per 1M] / $0.00 local; R@10 52.43%).
  { type: 'Memory', harness: 'Rolling-Memory', model: 'DeepSeek V4.1 Flash',  qs: 39.46, recall: 52.43, total_tokens: 1.006764, cost_usd: 0.040793, link: 'https://github.com/rocareer/rolling-memory', notes: { qs: '\u00a4', total_tokens: '\u00a4', cost_usd: '\u00a4' } },
  { type: 'Memory', harness: 'Rolling-Memory', model: 'Qwen3-VL-8B-Instruct', qs: 16.63, recall: 52.43, total_tokens: 0.206849, cost_usd: 0.038053, link: 'https://github.com/rocareer/rolling-memory', notes: { qs: '\u00a4', total_tokens: '\u00a4', cost_usd: '\u00a4' } },

  // Memexa v2: full Hard31 rescored result (exact QS 63.56886840757808%).
  { type: 'Memory', harness: 'Memexa v2', model: 'DeepSeek V4.1', qs: 63.57, recall: 63.05, total_tokens: 30.157385, cost_usd: 8.077242108, link: 'https://github.com/labazhou2024/memexa', notes: { model: '\u25c7' } },

  // --- Memexa (community PR) + same-LLM (DeepSeek-V4-flash) re-runs of baselines ---
  { type: 'Memory', harness: 'Memexa',    model: 'DeepSeek-V4-flash (mem+ans) · Qwen3.6-27B captions', qs: 47.85, recall: 44.67, total_tokens: 34.30, cost_usd: 3.84, link: 'https://github.com/labazhou2024/memexa', notes: { qs: '*' } },
  { type: 'Memory', harness: 'A-Mem',     model: 'DeepSeek-V4-flash (mem+ans)', qs: 16.71, recall: 38.52, total_tokens: null, link: 'https://github.com/WujiangXu/A-mem', notes: { qs: '*' } },
  { type: 'Memory', harness: 'MemPalace', model: 'DeepSeek-V4-flash (mem+ans)', qs: 13.64, recall: 28.87, total_tokens: null, link: 'https://github.com/MemPalace/mempalace', notes: { qs: '*' } },

  // --- RAG (one row per system) ---
  { type: 'RAG', harness: 'HippoRAG2', model: 'Qwen3-VL-8B-Instruct', qs:  9.40, recall: 31.90, total_tokens: null, link: 'https://github.com/OSU-NLP-Group/HippoRAG' },
  { type: 'RAG', harness: 'ATM-RAG',   model: 'Qwen3-VL-8B-Instruct', qs: 13.80, recall: 30.40, total_tokens: null, link: 'https://github.com/JingbiaoMei/ATM-Bench' },
  { type: 'RAG', harness: 'HippoRAG2', model: 'DeepSeek-V4-flash (mem+ans)', qs: 12.27, recall: 32.16, total_tokens: null, link: 'https://github.com/OSU-NLP-Group/HippoRAG', notes: { qs: '*' } },
  { type: 'Memory', harness: 'Graphon V1', model: 'GPT-6.1 Terra', qs: 65.61, recall: 66.57, total_tokens: null, link: 'https://graphon.ai', notes: { model: '\u2021' } },
  { type: 'Memory', harness: 'duorou-memory', model: 'GPT-6.1 Terra', qs: 45.04, recall: 80.76, total_tokens: null, link: 'https://github.com/Qiuxiangxiang/duorou-memory', notes: { model: '\u204e' } },
  // Omega Memory (research harness): unreleased branch cfa91460 (PRs #1000/#1005/#1011) + Claude Opus 5.6 (high), self-reported (exact Hard QS 61.1828%, 6.33M tokens, $16.38 at 5-min cache-write list-price equivalent incl. vision; recall omitted as logged 30.01% counts first 10 agent-seen IDs).
  { type: 'Memory', harness: 'Omega Memory (research harness)', model: 'Claude Opus 5.6 (high)', qs: 61.18, recall: null, total_tokens: 6.33, cost_usd: 16.38, link: 'https://github.com/nik13/20261228_omega-memory_atm-bench-wave1a', notes: { qs: '\u25b3', total_tokens: '\u25b3', cost_usd: '\u25b3' } }
];
