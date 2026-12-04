# Agent log

Add a dated entry each time you work with your AI coding agent, with the newest entry at the bottom. Each entry records what you asked the agent, what it produced, and what you checked or changed. Paste your key prompts in exactly as you typed them. Include at least one time the agent got something wrong, and how you caught it.

Copy this outline for each entry:

```markdown
## YYYY-MM-DD: What you worked on

- **Asked:** "Paste your prompt here."
- **Agent produced:** What it made or changed.
- **Checked or changed:** How you checked it, and what you fixed.
```

## 2026-11-06: City median sale price page

- **Asked:** "Read AGENTS.md and docs/data_description_sheet.md first. Then replace the placeholder index.html with a page that shows the median sale price for each city, computed from data/college_town_home_sales.csv. Leave out sales under $10,000 and state that rule on the page."
- **Agent produced:** Replaced the placeholder with a static HTML page that loads the CSV, excludes sales under $10,000, computes city medians in the browser, and displays the results in a table.
- **Checked or changed:** Verified the implementation uses the repository-relative CSV path and preserves the required price rule in the page text.

## 2026-12-03: Q1 city median sale prices

- **Asked:**
  > Read AGENTS.md and docs/data_description_sheet.md first. Review the existing website from Part 1.
  >
  > For this round, implement Q1 of the Final Project: Which city has the highest median sale price? Show the median sale price of every city.
  >
  > Requirements:
  > - Use only sales with a sale_price between $10,000 and $5,000,000, inclusive.
  > - Group by city and state together.
  > - Do not remove rows that share the same street address.
  > - Compute all results directly from the dataset.
  > - Report all tied cities, if any.
  > - Create a section labeled Q1 with a written answer that states the exact result.
  > - Add a horizontal bar chart showing every city's median sale price, sorted from highest to lowest.
  > - Highlight the city or cities with the highest median price using an accent color.
  > - Include clear chart labels and format prices as whole dollars.
  > - Keep Q1 independent of any future website filters.
  > - Verify the calculations independently and report the results for review.
  > - Do not modify any original dataset files.
  > - Update AGENT_LOG.md.
  >
  > Only implement Q1 in this round. Do not implement Q2–Q10 or other required features yet.
  >
  > Please use localhost (127.0.0.1) instead of 0.0.0.0 for browser testing. Continue implementing and validating Q1.
- **Agent produced:** Added the Q1 written result, responsive descending horizontal bar chart with the top city highlighted, and a complete median table. The browser continues to calculate from the CSV with the inclusive $10,000–$5,000,000 filter and city/state grouping; no address-based deduplication or future filter dependency was added.
- **Checked or changed:** The Part 1 implementation had no $5,000,000 upper bound; I caught that by reviewing its filter condition before the Q1 change. Independently computed medians from the CSV and the SQLite dataset with separate Python and SQL methods: 35,371 included sales, 71 excluded sales, 18 city/state groups, and Davis, CA leads at $889,000 with no tie. The two methods agreed on all 18 medians. Browser checks verified all 18 chart/table rows, descending order, and the highlighted winner. A 390px screenshot exposed an initial mobile grid issue that placed prices below bars; I corrected the grid areas and rechecked for overflow.
