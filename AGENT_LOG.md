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

## 2026-12-04: Q2 mean-to-median gaps

- **Asked:**
  ```
  Read AGENTS.md and docs/data_description_sheet.md first. Review the latest version of the website on the main branch.

  Implement Q2 only, keeping the existing Q1 unchanged.

  **Q2:** Using all rows (no price rule), which city's mean sale price is furthest above its median, as a percent of the median?

  **Requirements:**

  - Use all rows without applying the $10,000–$5,000,000 price filter.
  - Group by city and state.
  - Calculate the mean, median, and percentage gap for all 18 cities.
  - Calculate the percentage gap as (mean - median) / median × 100.
  - Identify the city with the largest percentage gap and report all ties, if any.
  - Provide a written answer with the exact mean sale price, median sale price, and percentage gap for the winning city.
  - Explain in one or two sentences what causes the largest gap, supported by actual data.
  - Create a horizontal dumbbell chart comparing mean and median sale prices for all 18 cities.
  - Connect the two values for each city and sort cities by percentage gap in descending order.
  - Display the percentage gap beside each city and highlight the city with the largest percentage gap using an accent color. Keep the remaining cities in quieter colors.
  - Include a clear chart title, legend, dollar-formatted axis labels, and tooltips showing the mean, median, and percentage gap.
  - Display sale prices rounded to whole dollars and percentage gaps to one decimal place. Use unrounded values for calculations, rankings, and identifying ties.
  - Q2 must always use the full dataset and must not be affected by any future interactive filters.
  - Verify the results independently using both CSV and SQLite. Report the calculated results for all 18 cities in your final response so I can review them.
  - Keep the design consistent with Q1 and ensure the page works on desktop and mobile without horizontal scrolling, overlapping labels, or cut-off content.
  - Do not remove rows because they share the same street address.
  - Do not modify any original dataset files.
  - Update AGENT_LOG.md to document the work and verification results.
  - Use localhost (127.0.0.1) only for browser testing.
  - Do not commit directly to main or merge automatically.

  Implement Q2 only. Do not start Q3 or other features yet.
  ```
- **Agent produced:** Added an independent Q2 calculation over all 35,442 CSV rows, its winner and data-supported explanation, and a responsive 18-city dumbbell chart with exact-ratio ranking, tooltips, a dollar axis, and one-decimal gap labels. Q1 calculations and displayed values remain unchanged; its existing results table now fits narrow screens without horizontal scrolling.
- **Checked or changed:** Cross-checked all 18 groups against SQLite: counts, sums, and median inputs matched exactly, and SQL mean-gap values agreed with the independent CSV calculation within 1e-10. The first SQLite median query counted an odd group's middle value once instead of twice; the mismatch against CSV caught it, and the corrected query agrees for all groups. Both sources identify Athens, GA as the sole leader (mean $491,377; median $370,000; gap 32.8%); four Athens sales exceed $5 million, with a maximum of $81,510,000. Browser checks at 1920px, 390px, and 320px verified Q1's Davis result and 18 rows, all 18 Q2 rows, no horizontal overflow or off-screen content, and no console errors.

  | City, state | Mean | Median | Gap |
  |---|---:|---:|---:|
  | Athens, GA | $491,377 | $370,000 | 32.8% |
  | Charlottesville, VA | $795,161 | $615,000 | 29.3% |
  | Middleton, WI | $709,295 | $611,000 | 16.1% |
  | Champaign, IL | $277,276 | $240,000 | 15.5% |
  | Gainesville, FL | $403,359 | $350,000 | 15.2% |
  | Ann Arbor, MI | $656,992 | $571,000 | 15.1% |
  | Iowa City, IA | $389,734 | $342,000 | 14.0% |
  | Chapel Hill, NC | $837,117 | $735,000 | 13.9% |
  | Madison, WI | $477,144 | $421,000 | 13.3% |
  | Newberry, FL | $497,060 | $439,995 | 13.0% |
  | State College, PA | $473,504 | $430,000 | 10.1% |
  | Davis, CA | $976,896 | $889,000 | 9.9% |
  | West Lafayette, IN | $416,652 | $379,900 | 9.7% |
  | Pittsboro, NC | $954,457 | $876,986 | 8.8% |
  | Lafayette, IN | $282,797 | $260,000 | 8.8% |
  | Urbana, IL | $246,549 | $229,900 | 7.2% |
  | Savoy, IL | $420,053 | $402,700 | 4.3% |
  | Carrboro, NC | $612,495 | $601,250 | 1.9% |
