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

## 2026-12-04: Q3 mean-price rank changes

- **Asked:**
  ```
  Read AGENTS.md and docs/data_description_sheet.md first. Check the latest version of the website on the main branch.

  Now I want to add Q3. Please keep Q1 and Q2 unchanged.

  Q3: Rank the cities by mean sale price twice, first using all rows and then using only sales between $10,000 and $5,000,000, including both limits. Which cities change rank, and by how many positions? Rank 1 is the highest mean sale price.

  Here is what I want:

  - Calculate the mean sale price for all 18 cities before and after applying the price rule.
  - Group by city and state, and keep sales with repeated street addresses.
  - Rank the cities from highest to lowest mean sale price. Use the original values before rounding and check for ties.
  - Explain which cities change rank, their old and new ranks, and how many positions they move up or down.
  - Use a slope chart to show the ranking changes. Put the rankings using all rows on the left and the rankings using valid prices on the right.
  - Show all 18 cities. Use different colors for cities that move up, move down, or stay the same.
  - Add a chart title, rank labels, and a legend. Make sure the city names are easy to read and do not overlap.
  - When users hover over a city, show its mean prices, ranks, and ranking change.
  - Add a table with the mean prices, ranks, and ranking changes for all cities.
  - Explain the difference between the two price rules.
  - Double-check all the numbers and rankings using both CSV and SQLite.

  Q3 should always use the full dataset under these rules and should not change when users change the website filters.

  Please keep the same style as Q1 and Q2. Make sure the website works on both desktop and mobile without horizontal scrolling.

  Do not change the original dataset files. Update AGENT_LOG.md with what you did and how you checked the results.

  Use localhost (127.0.0.1) only for browser testing. Do not commit directly to main or merge automatically.

  Only work on Q3 for now. We will do Q4 later.
  ```
- **Agent produced:** Added an independent Q3 section that computes both mean-price rankings from the full CSV, with city/state grouping, repeated addresses retained, exact cross-product comparisons of unrounded means, tie checks, a responsive 18-city slope chart, movement colors and legend, per-city hover/focus details, and a complete mean/rank/change table. The valid-price rule is inclusive from $10,000 through $5,000,000; Q3 does not depend on Q1 or future filters. Q1 and Q2 markup and calculations were left unchanged.
- **Checked or changed:** Confirmed `origin/main` was the website version at `d2447f5bd6ac4a8a5f6aff3a6225e8798a027ee8` before editing. CSV and SQLite aggregate sums and row counts matched exactly for all 18 city/state groups under both rules (35,442 total rows; 35,371 valid-price rows; 71 excluded); exact rank comparisons found no ties. The first browser hover test hit the rank-label text instead of a city mark; made rank labels non-interactive and added a wider transparent line hit area, then verified hovering a city label and line exposes the city's values. Browser checks at 1920px, 390px, and 320px found no horizontal overflow; all 18 chart lines and table rows rendered, Q1 and Q2 results remained the same, and the browser console had no errors. `git diff --check` and `node --check` passed. No dataset files were changed.

  | City, state | Mean, all rows | Rank | Mean, valid prices | Rank | Change |
  |---|---:|---:|---:|---:|---|
  | Davis, CA | $976,896.14 | 1 | $976,896.14 | 1 | No change |
  | Pittsboro, NC | $954,456.85 | 2 | $954,456.85 | 2 | No change |
  | Chapel Hill, NC | $837,117.08 | 3 | $823,824.21 | 3 | No change |
  | Charlottesville, VA | $795,161.45 | 4 | $759,055.10 | 4 | No change |
  | Middleton, WI | $709,295.40 | 5 | $709,295.40 | 5 | No change |
  | Ann Arbor, MI | $656,991.99 | 6 | $653,387.56 | 6 | No change |
  | Carrboro, NC | $612,494.66 | 7 | $621,410.15 | 7 | No change |
  | Newberry, FL | $497,059.61 | 8 | $497,059.61 | 8 | No change |
  | Athens, GA | $491,376.90 | 9 | $455,638.72 | 11 | Down 2 |
  | Madison, WI | $477,144.44 | 10 | $477,144.44 | 9 | Up 1 |
  | State College, PA | $473,504.15 | 11 | $474,550.16 | 10 | Up 1 |
  | Savoy, IL | $420,053.16 | 12 | $420,053.16 | 12 | No change |
  | West Lafayette, IN | $416,652.09 | 13 | $416,652.09 | 13 | No change |
  | Gainesville, FL | $403,359.09 | 14 | $394,709.42 | 14 | No change |
  | Iowa City, IA | $389,733.99 | 15 | $389,733.99 | 15 | No change |
  | Lafayette, IN | $282,796.66 | 16 | $283,162.25 | 16 | No change |
  | Champaign, IL | $277,275.70 | 17 | $277,393.76 | 17 | No change |
  | Urbana, IL | $246,548.81 | 18 | $246,548.81 | 18 | No change |

## 2026-12-04: Q4 campus-area median price changes

- **Asked:**
  ```
  Read AGENTS.md and docs/data_description_sheet.md first. Check the latest version of the website on the main branch.

  Implement Q4 only. Keep Q1, Q2, and Q3 unchanged.

  Q4: For each campus area, what was the percent change in median sale price from 2024 to 2025? Which campus area had the largest increase, and which campus areas had a decrease?

  Requirements:

  - Only include sales with a sale_price from $10,000 to $5,000,000, including both limits.
  - Group by university, not by city. There should be 11 campus areas.
  - Use sale_date to get the year.
  - Keep repeated street addresses.
  - Calculate the median sale price for 2024 and 2025 for each campus area.
  - Calculate the percentage change using (2025 median - 2024 median) / 2024 median × 100.
  - Use the original values for calculations and ranking. Only round the final displayed results.
  - Write a clear answer with exact numbers. Identify the campus area with the largest increase and all campus areas with a decrease. Report all ties if there are any.
  - Use a horizontal diverging bar chart to show the percentage change for all 11 campus areas. Sort from the largest increase to the largest decrease.
  - Positive values should go to the right of zero, and negative values should go to the left.
  - Highlight the largest increase in blue and show decreases in red. Use a muted color for the other results.
  - Show percentage labels, a chart title, axis labels, and a legend.
  - Add tooltips showing the campus area, median sale prices in both years, and the percentage change.
  - Add a simple table showing the 2024 median, 2025 median, and percentage change for each campus area.
  - Check the results independently using both CSV and SQLite.
  - Q4 should not change when visitors use website filters.
  - Keep the design consistent with Q1 to Q3. Make sure it works on desktop and mobile without horizontal scrolling.
  - Do not change the original dataset files.
  - Update AGENT_LOG.md.
  - Only use localhost (127.0.0.1) for browser testing.
  - Do not commit directly to main or merge automatically.

  Only work on Q4. Do not start Q5 yet.
  ```
- **Agent produced:** Added an independent Q4 section that uses sale dates and the inclusive valid-price range to calculate 2024/2025 medians by university, preserving repeated-address sales and ignoring any website filters. It reports the largest increase and all decreases, with a responsive diverging chart, exact two-decimal percentage labels, hover/focus tooltips, a legend, and a median/change table. Q1–Q3 calculations and answers were not changed.
- **Checked or changed:** The checkout matched the latest `origin/main` commit (`6aad326`). Independently computed campus-year medians and counts from CSV (Python) and SQLite (window-ranked SQL); all 22 medians and counts matched across 11 campus areas. The largest increase is University of Illinois Urbana-Champaign (+7.55%); the decreases are University of California, Davis (-1.67%) and The University of North Carolina at Chapel Hill (-4.63%); no ties. Browser checks at 1920px, 390px, and 320px verified 11 sorted chart and table rows, the zero-axis bar directions, tooltips, and no Q4 horizontal overflow; the console had no errors. Final diff review caught an accidental removal of Q3's rank-loop index parameter; I restored it and confirmed all Q1–Q3 answers were unchanged after reloading. Original dataset files were not edited.

  | Campus area | 2024 median | 2025 median | Change |
  |---|---:|---:|---:|
  | University of Illinois Urbana-Champaign | $245,000.00 | $263,500.00 | +7.55% |
  | University of Virginia | $614,923.00 | $650,000.00 | +5.70% |
  | University of Wisconsin-Madison | $430,000.00 | $450,000.00 | +4.65% |
  | The Pennsylvania State University | $425,000.00 | $439,000.00 | +3.29% |
  | The University of Iowa | $345,000.00 | $355,000.00 | +2.90% |
  | University of Michigan | $571,000.00 | $585,000.00 | +2.45% |
  | Purdue University | $301,000.00 | $307,000.00 | +1.99% |
  | University of Florida | $355,000.00 | $360,000.00 | +1.41% |
  | University of Georgia | $370,950.00 | $374,950.00 | +1.08% |
  | University of California, Davis | $900,000.00 | $885,000.00 | -1.67% |
  | The University of North Carolina at Chapel Hill | $745,000.00 | $710,500.00 | -4.63% |

  ## 2026-12-04: Q5 campus-area median days on market

  - **Asked:**
    ```
    Read AGENTS.md and docs/data_description_sheet.md first. Check the latest version of the website on the main branch.

    Implement Q5 only. Keep Q1 to Q4 unchanged.

    Q5: For each campus area, what is the median days on market? Which campus area is the slowest (highest median), and which is the fastest (lowest median)?

    Requirements:

    - Only include sales with a sale_price from $10,000 to $5,000,000, including both limits.
    - Group by university, not by city. There should be 11 campus areas.
    - Calculate days on market as contract_date minus list_date, in days.
    - Only use rows that have both dates. Do not treat missing dates as 0.
    - Keep repeated street addresses.
    - Calculate the median days on market and the number of sales used for each campus area.
    - Identify the fastest and slowest campus areas with exact numbers. Report all ties if there are any.
    - Write a clear answer to Q5.
    - Use a horizontal lollipop chart to show the median days on market for all 11 campus areas.
    - Sort the campus areas from the lowest to the highest median.
    - Highlight the fastest campus area in green and the slowest in red. Use a muted color for the other campus areas.
    - Show the median days next to each point. Include a chart title, axis labels, and a legend.
    - Add tooltips showing the campus area, median days on market, and number of sales used.
    - Add a simple table showing the results for all 11 campus areas.
    - Check the results independently using both CSV and SQLite.
    - Q5 should not change when visitors use website filters.
    - Keep the design consistent with Q1 to Q4. Make sure it works on desktop and mobile without horizontal scrolling.
    - Do not change the original dataset files.
    - Update AGENT_LOG.md.
    - Only use localhost (127.0.0.1) for browser testing.
    - Do not commit directly to main or merge automatically.

    Only work on Q5. Do not start Q6 yet.
    ```
  - **Agent produced:** Added an independent Q5 calculation using valid-price sales with both listing and contract dates, grouped by university without address deduplication. Added the exact fastest/slowest answer, an ascending horizontal lollipop chart with tie/slowest colors, accessible point tooltips, and a responsive table showing each median and sale count. Q1–Q4 calculations and answers remain unchanged.
  - **Checked or changed:** The checkout matched latest `origin/main` (`7f0a7ba`) and work was done on `copilot/q5-days-on-market`. Independent CSV/Python and SQLite/window-function calculations agreed for all 11 groups. Browser checks against localhost verified all 11 chart/table rows, exact answers, unchanged Q1–Q4 answers, and no horizontal overflow at 1920px, 390px, or 320px; the console had no errors. An initial chart-axis scale produced awkward fractional tick labels; I caught that in the mobile browser check and adjusted the scale to show clean 0, 10, 20, 30, and 40 day ticks. JavaScript syntax and `git diff --check` passed; dataset files were unchanged.

    | Campus area | Median days | Sales used |
    |---|---:|---:|
    | University of Illinois Urbana-Champaign | 7 | 2,868 |
    | University of Michigan | 7 | 2,448 |
    | University of Virginia | 7 | 2,049 |
    | University of Wisconsin-Madison | 7 | 4,628 |
    | The Pennsylvania State University | 8 | 908 |
    | Purdue University | 10 | 3,896 |
    | The University of North Carolina at Chapel Hill | 10 | 2,408 |
    | University of California, Davis | 11 | 792 |
    | The University of Iowa | 23.5 | 1,248 |
    | University of Florida | 25 | 4,505 |
    | University of Georgia | 27 | 2,278 |

## 2026-12-04: Q6 campus-area annual property tax burden

- **Asked:**
  ```
  Read AGENTS.md and docs/data_description_sheet.md first. Check the latest version of the website on the main branch.

  Implement Q6 only. Keep Q1 to Q5 unchanged.

  Q6: For each campus area, what is the total annual property tax as a percent of the total sale price? Which campus area has the highest tax burden, and which has the lowest?

  Requirements:

  - Only use sales with a sale_price from $10,000 to $5,000,000, including both limits.
  - Only include rows where tax_annual_amount is greater than 0 and less than 10% of the sale_price.
  - Group by university, not by city. There should be 11 campus areas.
  - Keep repeated street addresses.
  - For each campus area, add up tax_annual_amount and sale_price using the same qualifying rows.
  - Calculate the tax burden as total annual property tax divided by total sale price, multiplied by 100.
  - Do not calculate the average of individual property tax percentages.
  - Use unrounded values for calculations and ranking. Only round the final displayed results.
  - Write a clear answer with exact numbers. Identify the campus areas with the highest and lowest tax burden. Report all ties if there are any.
  - Use a horizontal Cleveland dot plot to show the tax burden for all 11 campus areas. Sort from highest to lowest.
  - Highlight the highest tax burden in blue and the lowest in green. Use a muted color for the other campus areas.
  - Include percentage labels, a chart title, an axis label, and a legend.
  - Add tooltips showing the campus area, total annual property tax, total sale price, tax burden percentage, and number of sales used.
  - Add a simple table showing these results for all campus areas.
  - Check the results independently using both CSV and SQLite.
  - Q6 should not change when visitors use website filters.
  - Keep the design consistent with Q1 to Q5. Make sure it works on desktop and mobile without horizontal scrolling.
  - Do not change the original dataset files.
  - Update AGENT_LOG.md.
  - Only use localhost (127.0.0.1) for browser testing.
  - Do not commit directly to main or merge automatically.

  Only work on Q6. Do not start Q7 yet.
  ```
- **Agent produced:** Added an independent Q6 section after Q5 with the exact inclusion rules, university-level totals, unrounded-ratio ranking and tie detection, highest/lowest answer, responsive horizontal Cleveland dot plot, tooltips, axis, legend, and table. Q1–Q5 code and markup and all dataset files were left unchanged.
- **Checked or changed:** The checkout matched the latest `main` commit (`59b6040`) before edits; changes are on `copilot/q6-property-tax-burden`. Independent Python `Decimal` aggregation from CSV and SQLite SQL matched all 11 groups exactly, including counts and both sums (34,683 qualifying sales). The initial browser check showed unnecessary `.0` on whole-dollar tax totals; corrected the formatter to retain a decimal only where the summed source values require it. Browser checks at 1920px, 390px, and 320px verified 11 sorted chart points and table rows, blue/green/muted colors, complete tooltips, unchanged Q1–Q5 answers and row counts, and no document or Q6 table horizontal overflow. The browser console had no errors; JavaScript syntax and `git diff --check` passed.

  | Campus area | Annual property tax | Sale price total | Tax burden | Sales used |
  |---|---:|---:|---:|---:|
  | University of Illinois Urbana-Champaign | $19,456,633 | $1,008,225,786 | 1.93% | 3,636 |
  | University of Michigan | $29,238,330 | $1,930,761,583 | 1.51% | 2,966 |
  | University of Wisconsin-Madison | $40,307,653 | $2,810,010,038 | 1.43% | 5,582 |
  | The University of Iowa | $10,136,022 | $743,991,690 | 1.36% | 1,908 |
  | University of Florida | $26,482,946 | $2,194,169,195 | 1.21% | 5,506 |
  | University of California, Davis | $10,084,922 | $901,766,620 | 1.12% | 925 |
  | The Pennsylvania State University | $6,795,791 | $632,902,325 | 1.07% | 1,335 |
  | University of Georgia | $10,514,026 | $1,271,822,826 | 0.83% | 2,789 |
  | The University of North Carolina at Chapel Hill | $18,572,061 | $2,380,212,954 | 0.78% | 2,921 |
  | University of Virginia | $15,771,539 | $2,054,803,788 | 0.77% | 2,710 |
  | Purdue University | $8,969,536 | $1,423,523,850 | 0.63% | 4,405 |

## 2026-12-04: Q7 city medians by exact bedroom count

- **Asked:** Implement Q7 only: compare city median sale prices and sale counts for exactly the selected number of bedrooms, with the inclusive $10,000–$5,000,000 price rule, and leave Q1–Q6 unchanged.
- **Agent produced:** Added an independent Q7 section with dataset-derived bedroom options (3 is the default), a lowest-price answer with tie handling, ascending horizontal bar chart with green lowest median, dollar axis and tooltips, and a table containing all 18 cities. Cities without qualifying sales show 0 and N/A; a no-sales selection shows a clear message without an empty chart.
- **Checked or changed:** Started from latest `origin/main` (`340736a`) on `copilot/q7-city-median-by-bedroom`. Independent Python calculations from the CSV and window-ranked SQL from SQLite agreed on city counts and medians for all 19 available bedroom counts and all 18 city/state pairs. No bedroom count has a natural no-match case or a lowest-price tie. Browser checks confirmed default 3 bedrooms (Champaign, IL: $215,000; 1,106 sales), selection changes for 1, 12, and 34 bedrooms, and synthetic tie/no-match cases. The synthetic tie also confirmed that both $10,000 and $5,000,000 are included and fractional medians display cents. The synthetic no-match case showed the message and all 18 rows as 0/N/A. Q1–Q6 answer text stayed unchanged; at 1920px, 390px, and 320px there was no horizontal overflow. Browser console had no errors or warnings; JavaScript syntax and `git diff --check` passed. Dataset files were not changed.

  | Bedrooms | Qualifying sales | Lowest city | Median | Sales in city |
  |---:|---:|---|---:|---:|
  | 1 | 200 | Urbana, IL | $82,500 | 5 |
  | 2 | 3,101 | Urbana, IL | $135,500 | 152 |
  | 3 | 17,028 | Champaign, IL | $215,000 | 1,106 |
  | 4 | 11,211 | Urbana, IL | $270,000 | 263 |
  | 5 | 3,244 | Urbana, IL | $405,000 | 57 |
  | 6 | 486 | Urbana, IL | $310,000 | 11 |
  | 7 | 63 | Urbana, IL | $325,000 | 3 |
  | 8 | 17 | Urbana, IL | $297,000 | 1 |
  | 9 | 7 | Urbana, IL | $357,000 | 1 |
  | 10 | 2 | Ann Arbor, MI | $1,200,000 | 1 |
  | 11 | 1 | Madison, WI | $2,050,000 | 1 |
  | 12 | 4 | Madison, WI | $779,150 | 2 |
  | 13 | 1 | Madison, WI | $822,500 | 1 |
  | 14 | 1 | Madison, WI | $825,000 | 1 |
  | 15 | 1 | Ann Arbor, MI | $2,500,000 | 1 |
  | 16 | 1 | Lafayette, IN | $260,000 | 1 |
  | 30 | 1 | Ann Arbor, MI | $470,000 | 1 |
  | 31 | 1 | State College, PA | $3,500,000 | 1 |
  | 34 | 1 | Davis, CA | $1,072,000 | 1 |

## 2026-12-05: Q8 city days on market by sale-price range

- **Asked:** "Read AGENTS.md and docs/data_description_sheet.md first. Check the latest version of the website on the main branch. Implement Q8 only. Keep Q1 to Q7 unchanged."
- **Agent produced:** Added two inclusive sale-price controls (default $100,000–$500,000), independently filters Q8 to the original inclusive $10,000–$5,000,000 rule, and groups dated sales by city and state without deduplicating addresses. Q8 reports every city's median days on market and sale count, all shortest-median ties, a responsive ascending bar chart, and an 18-city table; invalid and empty ranges clear prior results, and no-match ranges show N/A and 0.
- **Checked or changed:** Started from latest `origin/main` (`fa3c6a7`) on `copilot/q8-city-days-on-market`. Independent CSV/Python and SQLite/window-function calculations agreed on medians and counts for all 18 cities for the default and alternative ranges, the full-range clamp, the $5,000,000 endpoint, and the no-match range. Default: 17,724 dated sales; Champaign, IL and Madison, WI tie at 6 days. For $200,000–$300,000, 4,742 sales produce a 5-day tie among Champaign, Savoy, and West Lafayette. The $5,000,000 endpoint yields one Charlottesville sale at 268 days; a $0–$9,000,000 input clamps to the original price limits and yields 28,028 dated sales. A synthetic browser dataset verified exact inclusion at both $10,000 and $5,000,000; the actual dataset has no dated sales at exactly $10,000. Browser checks covered alternative/tie ranges, no matches, reversed/empty/fractional inputs, and confirmed Q1–Q7 answers remain unchanged. At 1920px, 390px, and 320px there was no horizontal overflow; all 18 table rows, chart ordering, tie highlights, axis labels, legend, and tooltips were checked. An initial one-sale status had plural wording; corrected it and rechecked the upper-endpoint result. Browser console had no errors or warnings; JavaScript syntax and `git diff --check` passed. No dataset files were changed.

## 2026-12-05: Q9 monthly sales by city and year

- **Asked:**
  ```
  Read AGENTS.md and docs/data_description_sheet.md first. Check the latest version of the website on the main branch.

  Implement Q9 only. Keep Q1 to Q8 unchanged.

  Q9: For a selected city and year, how many sales were recorded in each month, January to December? Use all rows with a sale date. Identify the month with the most sales.

  Requirements:

  - Use all rows with a valid sale_date. Do not apply the $10,000 to $5,000,000 price rule.
  - Group cities by city and state.
  - Keep repeated street addresses.
  - Use sale_date to get the year and month.
  - Add two dropdown menus for visitors to select a city and a year.
  - Include all 18 cities and all years available in the dataset.
  - Use Champaign, IL and 2025 as the default settings if available.
  - Count the number of sales for each month from January to December.
  - Show all 12 months in calendar order, including months with zero sales.
  - Show a written answer with the month that has the most sales and its sales count. Report all ties if there are any.
  - Use a vertical bar chart to show monthly sales.
  - Highlight the month with the most sales in blue and use a muted color for the other months. Highlight all tied months if there are ties.
  - Add a chart title, axis labels, sales count labels, and a legend.
  - Add tooltips showing the selected city, year, month, and number of sales.
  - Add a simple table showing all 12 months and their sales counts.
  - Update the answer, chart, table, and total sales when the visitor changes the city or year.
  - If there are no sales for the selected city and year, show a clear message and display zero sales for all 12 months. Do not report a winning month.
  - Check the results independently using both CSV and SQLite for all available city and year combinations.
  - Test different city and year selections, zero-sale months, ties, and no-sale cases.
  - Make sure the Q9 filters do not affect Q1 to Q8.
  - Keep the design consistent with the previous questions. Make sure it works on desktop and mobile without horizontal scrolling.
  - Do not change the original dataset files.
  - Update AGENT_LOG.md.
  - Only use localhost (127.0.0.1) for browser testing.
  - Do not commit directly to main or merge automatically.

  Only work on Q9. Do not start Q10 yet.
  ```
- **Agent produced:** Added Q9 after Q8 with independent city/year dropdowns (18 cities and years 2023–2026), defaulting to Champaign, IL and 2025. It counts every row with a valid sale date without a price rule or address deduplication, and updates the total, tied-month answer, vertical chart with tooltips/labels/legend, and 12-month table. Zero-sales selections show an explicit no-winner message and twelve zero counts.
- **Checked or changed:** Confirmed the latest `origin/main` was `a5ce285` and worked on `copilot/q9-monthly-sales`. Independent Python/CSV and SQLite monthly vectors matched for all 72 city/year combinations: 18 cities × 4 years. Both methods found 35,436 dated sales, including 71 dated rows outside the existing Q1 price range; default Champaign, IL 2025 has 717 sales, with June highest at 86. Carrboro, NC 2025 ties May, August, September, and October at 10 sales each; Champaign, IL 2023 has zero January and February sales. Browser checks verified the defaults, alternate city/year selections, tie highlighting, zero-month counts, and a synthetic no-sales selection; all twelve months and totals updated correctly. Q1–Q8 answers remained unchanged. At 1920px, 390px, and 320px there was no horizontal overflow. Browser console was clean; JavaScript syntax and `git diff --check` passed. Only `index.html` and this log were changed; dataset files were untouched, and no commit or merge was made.

## 2026-12-05: Q9 chart month layout

- **Asked:** "I checked Q9 on the live website. The answers, dropdowns, and tables look correct, but there is a problem with the bar chart. January to June and July to December are shown in two separate rows, and the bars for the last six months are compressed. Please fix the Q9 chart only. Show all 12 months in one row, with the same y-axis scale and zero baseline, month labels below each bar, counts above, blue leaders and gray other months, tooltips, and working dropdowns. Keep Q9 calculations, answers, and table unchanged; keep Q1–Q8 unchanged; verify the actual chart appearance on localhost at desktop and mobile widths; update this log; do not modify datasets, commit to main, merge, or start Q10."
- **Agent produced:** Fixed the chart layout by placing each bar and its month label in a single month column. The twelve equal columns share one plot row and the existing common y-axis and baseline; all Q9 calculations, text, table, and controls are untouched.
- **Checked or changed:** Confirmed the merged Q9 release was on current `main` (`c2e7ce4`) and created `copilot/q9-chart-layout` from it. Inspected before-and-after browser screenshots served only from `127.0.0.1`: the original showed two rows, while the corrected chart shows January–December in one row at 1440px, 390px, and 320px. Desktop and mobile screenshots confirmed aligned month labels, a shared zero baseline and scale, counts above bars, and blue highlights; the Carrboro, NC 2025 tie case visibly highlighted May, August, September, and October. Browser checks confirmed the total, answer, and 12 table rows remain correct, city selection still updates the chart, tooltips remain available, and the document has no horizontal overflow. Q1–Q8 answer text remained unchanged. No dataset files were changed.

## 2026-12-06: Q10 campus-area distance to campus

- **Asked:**
  ```
  Read AGENTS.md and docs/data_description_sheet.md first. Check the latest version of the website on origin/main, including the corrected Q9 chart layout, and review AGENT_LOG.md before making any changes.

  Implement Q10 only.

  **Question:**

  For a selected campus area, maximum budget, and minimum number of bedrooms, what is the median distance to campus (miles_to_campus), and how many sales meet the conditions?

  **Calculation requirements:**

  - Group and filter campus areas using the university field, not city or state.
  - Apply the original valid-price rule: sale_price from $10,000 to $5,000,000, inclusive.
  - Include only sales with sale_price less than or equal to the selected maximum budget.
  - Include only homes with bedrooms greater than or equal to the selected minimum number of bedrooms, not exactly equal.
  - The original $5,000,000 upper limit must still apply even if the user enters a higher budget.
  - Use miles_to_campus directly from the dataset. Do not calculate a new geographic distance.
  - Follow the data description sheet for missing or invalid distance and bedroom values. Do not invent additional exclusion rules.
  - Calculate the median distance to campus using qualifying sales with valid distance values.
  - Report the number of sales meeting the selected conditions. If some qualifying sales have missing distance values, distinguish the total matching sales from the number of sales used to calculate the median.
  - Retain repeated street addresses. Do not deduplicate sales.
  - Use the full dataset without applying any unrelated filters from Q1–Q9.
  - Calculate using unrounded values and round only for display.

  **Interactive controls:**

  - Campus area dropdown containing all 11 university campus areas, derived from the dataset.
  - Maximum budget numeric input.
  - Minimum number of bedrooms selector with appropriate options derived from the dataset.
  - Default campus area: University of Illinois Urbana-Champaign.
  - Default maximum budget: $300,000.
  - Default minimum bedrooms: 3.
  - Clearly label the bedroom condition as "at least" the selected number.
  - Automatically update the written answer, summary values, chart, and results table whenever any selection changes.
  - Handle invalid inputs, empty inputs, no matching sales, and missing distance values gracefully.
  - When no sales qualify, display 0 matching sales and N/A for the median distance. Do not report a median of zero unless zero is the actual calculated median.

  **Visualization:**

  - Create a responsive histogram showing the distribution of miles_to_campus among qualifying sales with valid distance values.
  - Use muted gray-blue bars consistent with the existing website.
  - Highlight the median distance with a blue vertical reference line and a clear numeric label.
  - Use meaningful, non-overlapping distance bins that cover all qualifying distance values without dropping observations.
  - Label the x-axis "Distance to campus (miles)" and the y-axis "Number of sales."
  - Include tooltips showing the distance interval and number of sales in each bin.
  - Ensure histogram counts sum to the number of sales used for the median calculation.
  - Display the median distance and total matching sales prominently above the chart.
  - Include a compact results table summarizing the selected campus area, maximum budget, minimum bedrooms, median distance, total matching sales, and sales used for the median if different.
  - Provide a clear empty-chart state when no valid distances are available.
  - Keep the visual style consistent with Q1–Q9.

  **Validation requirements:**

  - Independently calculate and compare Q10 results using the original CSV and SQLite datasets.
  - Report the verified median distance and matching sales count for the default settings.
  - Test multiple campus areas, budgets, and minimum-bedroom selections.
  - Test inclusive price boundaries, budgets above $5,000,000, and the minimum-bedroom condition.
  - Test missing values, invalid inputs, zero-distance values, single-sale results, and no-match results where applicable.
  - Verify that the written answer, chart, histogram counts, median reference line, and table update consistently.
  - Visually inspect actual browser screenshots at desktop, 390px, and 320px widths. Do not rely only on DOM checks or the absence of horizontal overflow.
  - Verify that chart bars, axis labels, and the median reference line are correctly positioned and readable.
  - Check JavaScript syntax and browser console errors.
  - Confirm that Q1–Q9 remain unchanged, including the corrected Q9 monthly chart.

  **Repository requirements:**

  - Create or use a separate Q10 feature branch based on the latest origin/main.
  - Add Q10 after Q9 and before the existing data-source footer.
  - Keep all Q1–Q9 calculations, answers, charts, tables, controls, and layouts unchanged.
  - Do not redesign or refactor unrelated parts of the website.
  - Do not change the original dataset files.
  - Update AGENT_LOG.md with the request, implementation, independent calculations, and validation results.
  - Only use localhost (127.0.0.1) for browser testing.
  - Do not commit directly to main or merge automatically.
  - Leave the changes available for review before creating a pull request.

  Only work on Q10. Do not start Part 2 Insights or make any other website changes yet.
  ```
- **Agent produced:** Started from latest `origin/main` (`2240703`, the merge containing the corrected Q9 chart) on `copilot/q10-campus-distance`. Added Q10 after Q9 and before the data-source footer, with campus and bedroom options derived from all 35,442 CSV rows, a $300,000 default budget, inclusive valid-price filtering, an at-least bedroom comparison, and direct `miles_to_campus` medians. Added a responsive 1-mile-bin histogram with accessible interval/count tooltips and median reference, live answer/summary/table, and distinct total-match versus median-sample counts when distances are missing. Changes are additive to Q10; no dataset files were edited.
- **Checked or changed:** Independent Python/CSV and SQLite/window-median calculations agreed. The default is **1,913 matching sales and a 2.7-mile median**; all 1,913 distances are valid in the source dataset. Additional matching CSV/SQLite results: Purdue, $500,000, at least 4 bedrooms = 1,196 sales / 4.0 miles; Florida, $1,000,000, at least 2 = 5,460 / 4.4 miles; Virginia, $5,000,000, at least 6 = 80 / 3.6 miles; Florida at the $10,000 budget boundary with at least 3 = 2 / 4.8 miles. Virginia's $5,000,000 result is 80 versus 79 if the exact-ceiling sale is excluded; a $9,000,000 budget returns the same 80 as $5,000,000. For Purdue at $500,000, at least 3 bedrooms yields 3,742 sales, compared with 2,546 for exactly 3 and 1,196 for at least 4. The dataset has no missing/invalid bedroom or distance values, so browser-only synthetic rows tested a missing distance, zero-distance median, single-sale result, repeated address, and empty/no-match/invalid controls; totals, median inputs, bins, written answer, and table stayed consistent. A first synthetic single-sale run exposed singular grammar and an invalid-input recovery state that retained error styling; both were fixed and retested.

  Browser screenshots served only from `127.0.0.1` were visually inspected at 1440px, 390px, and 320px. The mobile screenshots exposed clipped controls/table caption on the first pass; Q10's mobile controls, caption, and campus text sizing were adjusted, then rechecked. The charts show readable axis labels and bars, with the median reference line correctly positioned, including a synthetic zero-distance case. Q10 histogram bin counts sum to the number of valid distances used for the median. Q1–Q9 answer text stayed unchanged; the corrected Q9 chart still shows all 12 months in one row at 320px. No horizontal overflow or browser console errors were found. `node --check` and `git diff --check` passed; the only pre-existing line changed in `index.html` adds Q10 to the responsive chart padding selector. No commit or merge was made.

## 2026-12-06: Part 2 — Insights

- **Asked:** Implement Part 2 — Insights only, after Q10 and before the data-source footer. Add the data-quality comparison and supplied coding-agent reflection, keep Q1–Q10 and the dataset files unchanged, verify CSV and SQLite results independently, test only on localhost, and update this log.
- **Agent produced:** Added an Insights section with a dynamically calculated before-and-after table using all valid numeric sale prices before the inclusive $10,000–$5,000,000 rule and no other filters or deduplication. Missing or nonnumeric prices are excluded from both groups and counted in the explanation. Added the supplied P2 reflection without wording changes. The work is on `copilot/part-2-insights`, based on `origin/main` commit `fb787f4`.
- **Checked or changed:** The data description sheet confirms the implausible-price problem and recommends stating and consistently applying a rule. Independent Python/CSV and SQLite calculations agree: before the rule, 35,442 sales, mean $509,380.43, median $410,000, minimum $0, maximum $81,510,000; after the rule, 35,371 sales, mean $500,972.19, median $410,000, minimum $10,000, maximum $5,000,000. The rule excludes 71 sales; there are no missing or nonnumeric sale prices. Mean change is -1.6507% (displayed as -1.7%); median change is 0.0%. P1 is 187 words and P2 is 223 words. Browser checks against `127.0.0.1` at 1920px, 390px, and 320px confirmed all five comparison rows fit without horizontal page overflow; all Q1–Q10 answers loaded, and the Q9 chart retained 12 month labels at 320px. No browser console errors or warnings. `node --check` and `git diff --check` passed. Only `index.html` and this log changed; no dataset files were edited, and no commit or merge was made.

## 2026-12-06: Part 3 — Stage A: Interactive Dashboard

- **Asked:** Add an interactive market dashboard before Q1 with shared filters, dynamic KPIs, a city sales chart, distance controls, shareable URL state, feature filters, reset and copy-link actions. Keep Q1–Q10 and Insights independent and unchanged, verify CSV and SQLite calculations, test only on localhost, capture desktop/mobile previews, and update this log. Do not start Stage B.
- **Agent produced:** Added the responsive “Interactive Market Explorer” to `index.html` on `copilot/part-3a-dashboard`, based on latest `origin/main` commit `97cc117`. City/state, year, exact bedroom count, price, distance, garage, basement, and fireplace options are populated from the CSV. A shared dashboard filter state feeds independently sampled KPI medians and a matching-sales-by-city bar chart; no libraries or dataset changes were made. URL parameters preserve unrelated query values and anchors; invalid parameters fall back to valid defaults. Reset and Copy Link actions are included.
- **Calculation rules:** Dashboard sale prices use the existing $10,000–$5,000,000 inclusive rule plus inclusive user-selected limits. Sales count includes every row matching the filters and does not require dates or other KPI values. Median days on market uses contract date minus list date only when both dates are valid. Median distance uses `miles_to_campus`; zero is valid. Each median uses its own available values, and no median is shown when its sample is empty. Bedroom selection is an exact count. Feature values `1`, `0`, and blank map to Yes, No, and Unknown, respectively; active filters combine with AND. Distance limits are inclusive, use 0.1-mile increments as recorded, and derive their bounds from valid dataset distances. The default uses the full observed range (0.2–15.1 miles) and retains missing distances; narrowing that range excludes sales with missing distances. Repeated addresses are retained.
- **Verified results:** Python/CSV and SQLite SQL agree on the default: **35,371 sales, $410,000 median sale price, 11 median days on market, and 3.4 median miles to campus**. They also agree on a combined case (Ann Arbor, MI; 2024; exactly 3 bedrooms; garage Yes; basement Unknown; fireplace No): **74 sales, $432,000 median price, 7 median days, and 2.35 median miles**. Inclusive boundary cases agree: exactly $10,000 returns 4 sales; exactly $5,000,000 returns 2; exactly 0.2 miles returns 11; exactly 15.1 miles returns 1. Feature-filter counts for Yes/No/Unknown/Any also agree: garage 25,435/9,936/0/35,371; basement 15,269/5,923/14,179/35,371; fireplace 17,631/7,762/9,978/35,371. The source has no missing distances or zero distances; browser-only synthetic rows verified zero-distance inclusion, missing-distance inclusion at the default range and exclusion when narrowed, and blank-as-Unknown behavior.
- **Checked or changed:** Browser-tested on `127.0.0.1` at 1440px, 768px, 390px, and 320px; screenshots were visually inspected, and the page had no horizontal overflow at any width. Slider keyboard adjustment updated its paired number input and URL; number-input changes updated the slider. Tests covered price/distance boundaries, feature categories, combined AND filters, invalid and out-of-order ranges, unsupported distance precision, no matches, URL restoration and invalid URL values, hash preservation, Reset Filters, and Copy Link. Q1–Q10 answer text and Insights values remained unchanged after applying dashboard filters. Browser console reported 0 errors and 0 warnings; inline JavaScript syntax and `git diff --check` passed. Only `index.html` and this log changed; dataset files, Q1–Q10 logic, and Insights logic were not modified. No commit, push, pull request, or merge was made.

## 2026-12-06: Part 3 — Stage B: Map, City Comparison, and Summary

- **Asked:** Continue Stage B after the interrupted GitHub Copilot session. Review the uploaded `Stage_B_Recovery.zip`, carefully reconcile its `index.html` reference with current `main`, add an 18-city interactive map, a two-city comparison using the four dashboard KPIs (default Champaign and Urbana), and a sortable city summary. Keep the existing filters, URL sharing, Reset Filters, Q1–Q10, Insights, and original datasets unchanged. Use local map resources where verifiable; compare CSV and SQLite calculations; browser-test only on localhost; show screenshots; do not commit, push, open a pull request, merge, or start Stage C/design rounds.
- **Transition and recovery:** The archive was integrity-checked and extracted only under the task work directory. It contained a reference fragment, not an applicable patch: added/deleted markers and hunk boundaries were absent, and the text interleaved existing lines, additions, duplicates, and escaped table content. I compared it to `origin/main` (`9572e86`) and recovered the coherent Stage B styles, markup, marker, comparison, and table logic in small additions to the existing Stage A dashboard. I did not replace the current page with the fragment or claim access to the unavailable Copilot workspace/branch. The work is on `codex/part-3b-map-comparison-table`.
- **Assets and licenses:** The ZIP passed `unzip -t`. Its Leaflet JavaScript matches Leaflet 1.9.4 byte-for-byte (SHA-256 `db49d009c841f5ca34a888c96511ae936fd9f5533e90d8b2c4d57596f4e5641a`). I verified the Leaflet 1.9.4 npm tarball against the registry's SHA-512 integrity metadata, then used its CSS (computed SRI `sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=`), marker/control images, and BSD-2-Clause license. The copied CSS reference did not match that integrity value and was not used. The supplied state-boundary JSON also differed from the published `us-atlas` package and its provenance was unverified, so I used the `us-atlas` 3.0.1 state file after verifying its npm tarball integrity metadata; its ISC license is included. All map assets are local, with attribution on the map and the original licenses retained in `vendor/`.
- **Implemented:** Each of the 18 city markers uses the median of recorded latitude values and the median of recorded longitude values for that city/state. Selecting a marker updates the existing city filter; the map selection follows the filter. Comparison selectors default to Champaign, IL and Urbana, IL and share the other dashboard filters while ignoring the single-city filter. Both comparison choices are included in URL state and Copy Link, restored on reload, and reset with the dashboard. The sortable city table reports city/state, median sale price, matching sales, median days on market, and median distance to campus; missing medians sort last. A visual review found and fixed a narrow mobile caption layout.
- **Calculation checks:** Independent Python calculations from CSV and SQLite median aggregates agree on all 18 coordinate pairs and on each default city summary. Under the existing inclusive $10,000–$5,000,000 sale-price rule, the dashboard has 35,371 matching sales. Default comparison values: Champaign, IL — 2,285 sales, $240,000 median price, 7 median days on market, 3.0 median miles; Urbana, IL — 1,131 sales, $229,900 median price, 8 median days, 2.2 median miles. For a second shared-filter case (2025; exactly 3 bedrooms; $100,000–$300,000), CSV and SQLite agree on 1,754 sales overall; Urbana has 138 sales, $200,000 median price, 7 days, and 2.45 miles, while Davis has no matching sales.
- **Browser validation:** Chromium checks used only `127.0.0.1`. The default rendered 18 map marker elements and 18 city summary rows. Checks covered marker → city filter/KPI/chart/table/URL synchronization, comparison changes, URL restoration, Copy Link, Reset Filters (including marker deselection and the default comparison cities), count/city/price sorting, and the combined-filter KPI result. At 1440px, 390px, and 320px, the page had no horizontal overflow; the mobile table caption uses the full table width. Browser console showed no errors and the page made no requests outside localhost. Inline JavaScript and Leaflet syntax checks and `git diff --check` passed. Desktop and mobile screenshots were captured and visually inspected. Q1–Q10, Insights, and source dataset files were not edited. No commit, push, pull request, or merge was made.

## 2026-12-06: Part 3 — Stage C: Themes, Data and Methods, responsive review

- **Asked:** "Complete Part 3 Stage C using the latest main branch, including the merged Stage B changes from PR #15." The request also asked for a persistent light/dark toggle, a verified Data and Methods section, a Q1–Q10 chart-type check, responsive checks across desktop/tablet/mobile and both themes, focused functional validation, and this log update; it prohibited commits, pushes, pull requests, or merges.
- **Agent produced:** Updated `index.html` on the workspace branch based on latest `origin/main` commit `3cb9a87` (merge of PR #15). Added a light-default theme toggle with localStorage persistence and shared color variables for text, surfaces, controls, charts, map boundaries, markers, tooltips, and map controls. Theme changes only update the root theme attribute and map colors; they do not rerender the dashboard or touch filters, comparison choices, sorting, or URL state. Added a Data and Methods section citing the repository documentation and describing the price range and rationale, record counts, days-on-market and campus-distance calculations, missing values, repeated addresses, median-coordinate city markers, and dashboard/comparison filter behavior. No original dataset files or local map assets/licenses were changed.
- **Checked or changed:** CSV and SQLite independently agree: 35,442 total rows, 35,371 sales in the inclusive $10,000–$5,000,000 range, and 71 outside it. They also agree on 6,180 missing list dates, 6,528 missing contract dates, no missing `miles_to_campus`, 14,226 missing basement values, 10,007 missing fireplace values, no missing garage values, and 66 records at 16 repeated street addresses. The documentation confirms the March 2026 collection, price anomalies, field meanings, and full citation. Inspected the existing calculation and filter code for days on market, direct recorded miles, median latitude/longitude markers, AND-combined dashboard filters, and the city-comparison exception for the single-city filter.

  Browser sweeps on `127.0.0.1` at 1440px, 768px, 390px, and 320px in both light and dark themes found no horizontal page overflow. Visually inspected 320px dark-mode screenshots of the dashboard, map, Q1, and Data and Methods; labels and controls remained readable and the map controls and markers were visible. Checked all ten question figures: Q1 horizontal bar, Q2 dumbbell, Q3 slope, Q4–Q8 existing charts, Q9 vertical bar, and Q10 histogram. The three distinct chart types required by the project are already present, so no question charts were changed.

  Browser interaction checks in both themes verified that selected city, year, bedroom, feature, comparison city, URL parameters, and sort selection survive theme changes; clicking a map marker updates the city; sorting works; Copy Link reports success; and Reset Filters restores filter defaults without changing the theme. Reload restored the saved theme. Browser console/page errors: none. Inline JavaScript syntax and `git diff --check` passed. Only `index.html` and this log changed. No commit, push, pull request, or merge was made.

## 2026-12-06: Stage C mobile table caption follow-up

- **Asked:** "Fix the remaining mobile responsive layout issues found during my testing on an actual iPhone." The human test report identified the "2024 and 2025 median prices by campus area" table caption as squeezed to a narrow column, and requested checking other tables, light/dark readability, 390px and 320px visual tests, and an update to this log. No commit, push, PR, or merge was requested.
- **Agent produced:** Added a mobile-only full-width block caption rule for the responsive Q3–Q8 card tables in `index.html`. The shared narrow sizing affected the median-price campus-area table and the other Q3–Q8 tables. The rule leaves desktop styles and regular table captions unchanged. Calculations, data, controls, and dashboard structure are unchanged.
- **Checked or changed:** Reproduced the narrow Q3–Q8 captions in Chromium on `127.0.0.1`; measured the Q4 caption at only 84px in a 356px table at 390px viewport, and 84px in a 286px table at 320px. Verified the fix in light and dark themes at both 390px and 320px: all table captions now span their full table width, including the responsive Q3–Q8 tables; regular Q1, Q9, and Insights captions retain their full-width display, and Q10 and dashboard summary captions remain full width. Visually inspected the affected Q4 table at both viewport widths and both themes: its caption wraps naturally across the card, campus names and values remain legible, and row cards remain laid out correctly. No horizontal overflow or browser console/page errors. No calculations, data, or other features changed. No commit, push, PR, or merge was made.

## 2026-12-06: GitHub Pages artifact lookup/deployment failure

- **Asked:** "Investigate the GitHub Pages deployment failure after merging PR #17." The request identified Actions run `47619565858`, asked to review the Pages workflow, official Pages deployment docs, and `actions/deploy-pages#451`, consider split jobs and action versions, make only reliability-related workflow changes, update this log, and not commit, push, open a PR, or merge.
- **Agent produced:** On a new branch based on latest `origin/main` (`8935e0b`, PR #17 merge), restructured `.github/workflows/pages.yml` into a `build` job that checks out/configures/packages the site and a separate `deploy` job with `needs: build`. Scoped `pages: write` and `id-token: write` to the deploy job while preserving `contents: read`; preserved the Pages `github-pages` environment, dynamic page URL, push-to-main/workflow-dispatch triggers, concurrency, and root artifact path. Updated `configure-pages` v5→v6, `upload-pages-artifact` v4→v5, and `deploy-pages` v4→v5. Reviewed checkout too: v7.0.1 is available, but checkout v6 emitted no Node 20 warning and does not affect artifact lookup, so it was left unchanged.
- **Root cause evidence:** The run's artifact API shows the `github-pages` artifact exists and is unexpired. In attempt 1, upload finalized artifact `15974198906`; `deploy-pages` found it and created a Pages deployment, but the deployment status poll returned `Deployment failed, try again later.` In attempt 2, upload finalized artifact `15974388368`, but the deploy action's lookup about 0.4 seconds later returned `Found 0 artifact(s)` and `No artifacts named "github-pages" were found`. The workflow log and artifact API therefore rule out an absent upload, mismatched artifact name, or missing required deploy permission. This is consistent with the intermittent artifact-visibility race documented in [actions/deploy-pages issue #451](https://github.com/actions/deploy-pages/issues/451); the issue describes successful artifact finalization followed immediately by an empty lookup in the same job and recommends moving upload to an earlier job. It also notes re-running can be unreliable because repeated uploads may create duplicate artifacts.
- **Version review:** The run warned that `configure-pages@v5`, `deploy-pages@v4`, and the transitive `upload-artifact` action were targeting deprecated Node 20 and were being forced onto Node 24. GitHub's current releases are configure-pages v6, upload-pages-artifact v5 (which uses upload-artifact v7), and deploy-pages v5; these current Pages actions target Node 24. These version updates remove the observed runtime warning but do not by themselves fix issue #451; the separate-job dependency addresses the race mitigation. The current [GitHub Pages custom workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) specifies the `pages: write` and `id-token: write` deploy permissions, deployment environment, and `needs` dependency for separate build/deploy jobs.
- **Validation:** Parsed the workflow as YAML and checked that `deploy.needs` references `build`, both upload and deploy use the standard `github-pages` artifact name, the root path and existing Pages URL expression remain, and required permissions are present. `git diff --check` passed. Did not push or run a new GitHub Actions deployment; end-to-end reliability remains to be confirmed by the next push to `main`.

## 2026-12-06: Part 4 Design Round 1 — repository correction and reapplication

- **Asked:** "There is a critical issue with the repository version used for Design Round 1."
- **Repository correction:** The earlier Round 1 report used checkout `work` at original `HEAD` `9572e86a3b9cb45273de804756d2966876b180de`. Its `origin` URL was the correct GitHub repository, but the local `origin/main` tracking ref was stale at the same commit because the workspace had not fetched PR #18. My earlier statement that the latest main lacked a map/assets was incorrect. I fetched `origin main`; GitHub advanced `origin/main` to `9653da70c00b994f134b69a44c90eb9424d636bd`, the PR #18 merge. That verified tree contains the existing Leaflet implementation, `vendor/leaflet/` JavaScript, CSS, images and license, `vendor/us-atlas/states-10m.json` and license, the Stage B city comparison and sortable summary, Q3–Q8 mobile caption fixes, and the updated Pages artifact/deploy workflow.
- **Preservation and reapplication:** Before changing branches, I copied the uncommitted Round 1 `index.html` and `AGENT_LOG.md` to `/tmp/round1-preserved-index.html` and `/tmp/round1-preserved-agent-log.md`, saved `git diff --binary` as `/tmp/round1-preserved.patch`, and stashed the working tree as `Preserve Design Round 1 before latest-main reconciliation`. I created local branch `work-round1-latest` directly from verified `origin/main` `9653da7` and reapplied the layout changes around the fetched Stage B/C markup. The Leaflet map, geographic state boundaries, map assets and licenses, comparison calculations, sortable table, theme code, URL state, Q1–Q10 logic, Insights, caption fixes and workflow were retained.
- **Agent produced:** Added the 1280px page width, sticky navigation with mobile disclosure menu, verified fixed-statistics hero, Back to Top link, collapsible Q1–Q10 sections, responsive Controls/Results layout, mobile filter disclosure with current filter/comparison summary, and placement of existing City A/B controls below filters and above Reset/Copy Link. The original Leaflet map now sits beside controls at desktop sizes; the existing sales chart and two-city results sit side by side where space allows. The existing sortable city summary remains below. The existing theme toggle and persistence code are moved into the sticky navigation without changing their storage key or map-theme behavior. New layout uses the existing palette and honors reduced-motion preferences. No chart types, calculations, results, original data, vendor assets or deploy logic were changed.
- **Checked or changed:** Confirmed the fixed hero statistics against the CSV: 18 cities, 35,371 sales within the inclusive $10,000–$5,000,000 rule, and a $410,000 median. Focused Chromium tests on `127.0.0.1` verified the Leaflet map and 18 accessible city markers rendered over the local state boundaries; marker selection updates the city filter and highlights the marker; default comparison remains Champaign, IL vs. Urbana, IL; comparison values render; price sorting works; filters and comparison selections survive URL reload; Reset Filters restores defaults; Copy Link succeeds; theme persistence survives reload; mobile navigation opens Q sections; Q sections can collapse; Back to Top appears; all Q1–Q10 answers and Insights load; Q9 retains 12 months; and Q3–Q8 captions remain present. Initial mobile load collapses the filter panel and shows its current filter summary.

  Responsive checks in light and dark modes at 1440px, 768px, 390px, and 320px found no horizontal overflow. Desktop controls/map and chart/comparison are side by side; tablet/mobile stack those groups; KPIs use four columns at wider sizes and a 2×2 grid on mobile. Screenshots were visually reviewed at desktop and mobile widths. The first browser assertion queried Leaflet’s marker pane and timed out; inspection showed these markers render as SVG circles in Leaflet’s overlay pane, so I corrected the selector and reran the checks successfully. Browser console/page errors and failed requests: none. `node --check`, HTML nesting/duplicate-ID checks, and `git diff --check` passed. `git diff` confirms the Pages workflow and all `vendor/leaflet` and `vendor/us-atlas` assets are unchanged. Final working changes are only `index.html` and `AGENT_LOG.md`; no commit, push, PR, or merge was made.

## 2026-12-06: Part 4 Design Round 2 — final K1 palette

- **Asked:** "Finalize Design Round 2 using the latest approved K1 palette in both light and dark modes.

  - Keep the exact colors from the latest approved preview, including the refined champagne color for non-highlighted bars in light mode.
  - Keep dark mode unchanged.
  - Remove the temporary Design Preview selector and all unused palette variants.
  - Remove temporary preview instructions and unnecessary preview-specific code.
  - Clean up and rename preview-specific CSS and JavaScript files as appropriate.
  - Preserve Manrope, Inter, their licenses, and the current visual styling.
  - Preserve all Round 1 layouts and existing website functionality.

  Verify the latest remote main before finalizing. Check both themes at 1440px, 768px, 390px, and 320px. Confirm font loading, chart readability, map interactions, filters, URL state, theme persistence, and no horizontal overflow or browser console errors.

  Update AGENT_LOG.md with the palette exploration, human feedback, design iterations, final color choice, and validation results.

  Report the final changes and any remaining limitations.

  Do not commit, push, create a PR, merge, or deploy yet. Do not start Design Round 3."
- **Agent produced:** Fetched and verified latest `origin/main` at `8cc5a3ab2ffb379d3189de5107312a9ad8236024` (Round 1 merge), then based the uncommitted finalization on that tree. Applied K1 as the site palette, renamed the final rules into `design-system.css`, retained local variable Manrope and Inter font assets and their Open Font License texts, and left all Round 1 calculations, dataset files, map and Leaflet assets, and existing page behavior in place. The temporary preview selector/runtime and alternative palette definitions are not part of the final tree. No preview instructions, preview JavaScript, generated ZIP, screenshot, or temporary backup file is included.
- **Palette exploration and human feedback:** The Round 2 preview offered the K (Warm Stone & Bronze) direction alongside alternate palette options. The user selected K overall and asked for K1 to have stronger chart/selected-state contrast; K2 tested a muted rust route (`#A0523F` light, `#D8917D` dark), but feedback found its two red-like accents too similar in charts and preferred K1. The K1 light non-highlighted bar was refined from muted stone `#827C72`, to darker gold `#9C7B47`, then pale gold `#E2CC91`. The user said the pale yellow remained too saturated and approved the final neutral champagne `#DCCDB3`, requesting that existing red decrease bars and dark bronze highlights remain. Final approval specified light mode only and left dark mode unchanged.
- **Final color choice:** Light surfaces are background `#F2F0EC`, card `#FCFAF7`, ink `#292825`, muted text `#6C685F`, bronze UI accent `#8C6944`, wash `#E9E1D4`, and line `#DDD8CE`. Light chart emphasis/selected state is dark bronze `#6F4F2D`; supporting positive bars and their corresponding legend are champagne `#DCCDB3`; neutral chart elements use `#827C72`; decreases retain red `#BD4B3B`. Dark surfaces remain background `#191917`, card `#282825`, ink `#F1EDE5`, muted text `#B8B2A6`, bronze UI accent `#D2AB79`, wash `#40372C`, and line `#403F37`. Dark chart emphasis/selected state remains champagne gold `#E4C58F`; non-highlighted bars remain muted stone `#888278`; decreases retain `#A9574A`.
- **Checked or changed:** Responsive Chromium checks in both themes at 1440px, 768px, 390px and 320px found no horizontal overflow; all 18 map markers and charts loaded at every size. Both local font faces loaded. Computed chart colors confirmed K1 light highlighted bars/legend `#6F4F2D`, non-highlighted bars and supporting legend `#DCCDB3`, and decrease bars `#BD4B3B`; dark computed colors remained `#E4C58F`, `#888278`, and `#A9574A` respectively. A first color probe mistakenly selected the first bar (which is the highlighted bar) when checking the non-highlighted color; selecting `.bar-row:not(.is-highest) .bar-fill` confirmed the implementation uses the requested champagne. A palette rule also initially reset the refined emphasis tokens to the general accent; the mismatch in computed colors exposed it, so the reset was removed and both theme values were retested. Map marker selection updated the city filter and URL; city and year filters updated URL state, city state restored on reload, and reset worked. Theme switching preserved URL parameters and persisted across reloads. No browser console errors, page errors, or failed requests. `node --check` and `git diff --check` passed. No commit, push, PR, merge, or deployment was made. Remaining limitation: final visual validation used local headless Chromium; no separate physical device/browser was used.

## 2026-12-06: Part 4 Design Round 3 — Chart, Layout and Mobile Polish

- **Human feedback and base:** Desktop analysis looked left-heavy below the balanced Market Explorer. On an iPhone, nearby Q2 markers crowded together and Q3 city names appeared stretched. Fetched `origin main` from `IantheW/campustown-home-sales-site` and verified `76f7a780f1faf3b1611d18d7fa9c307a2050d2df` (PR #20) as the base for `codex/design-round-3`. The base includes Parts 1–3, Round 1 layout and navigation, Round 2 K1 styles and licensed Manrope and Inter files, local Leaflet assets and boundaries, Q3–Q8 mobile captions, and the split Pages workflow.
- **Layout and charts:** Centered the Q1–Q10 sections and disclosure headers in a 1,100px column, with narrower prose and full-width figures and tables. Centered Insights and Data and Methods in a 900px column. Anchor offsets now follow the measured sticky header height. Close Q2 points use separate vertical positions with one connecting line, while each marker keeps its price position. Removed Q3 SVG glyph stretching, gave the city labels their own column, and kept the movement colors on the lines, endpoints, and legend. Used existing K1 emphasis colors for Q1, Q7, Q8 and Q9, matched the legends to their marks, and gave the twelve Q9 month labels extra room at 320px. Chart tooltips share a readable surface and support mouse, keyboard, touch and Escape dismissal.
- **Explorer and states:** Desktop City Summary retains its sortable table, accessible header buttons and aria-sort states, with SVG chevrons. Mobile has a sort selector, direction button and denser city cards. Clicks or taps on overlapping Leaflet markers show nearby cities at their existing coordinates. Marker keyboard selection directly selects a city. Loading, no-match, and failed-load messages use shared styling. Zero sales and unavailable medians remain distinct, and Reset Filters remains available for empty results.
- **Validation:** Visually reviewed localhost Chromium captures at 1440px, 768px, 390px and 320px in both themes. At 1440px the 1,100px analysis column had matching 170px margins. Checked all charts, Q3 label bounds and spacing, Q2 point positions, Q3–Q8 mobile captions, and all twelve Q9 month labels and counts. Checked tooltip hover, focus, tap and dismissal, desktop and mobile sorting, missing medians sorting last in both directions, reset to 18 cities, all 18 map cities by keyboard, nearby Champaign/Urbana/Savoy choices by mouse and touch, Leaflet zoom, KPI and filter updates, Unknown feature states, comparison, distance slider/number synchronization, Copy Link and URL reload, sticky navigation, collapsing questions, Back to Top, both local font faces, theme persistence, delayed and failed CSV loads, and empty dashboard, comparison, Q8 and Q10 results. The normal browser runs had no horizontal overflow, console errors, or failed local requests.
- **Calculation and repository checks:** All ten default displayed answers matched the verified base. Independent CSV calculations reproduced 35,371 qualifying sales, a $410,000 median price, 11 median days on market, and 3.4 median campus miles. Q10 independently reproduced 1,913 matching sales and a 2.7-mile median. Inline and Leaflet JavaScript syntax checks and `git diff --check` passed. The changed files are `index.html`, `design-system.css`, and this log. Dataset files, workflows, analysis calculations, content, and local assets were preserved. Browser checks used Chromium and touch emulation. A physical iPhone or Safari was outside this validation. No commit, push, pull request, merge, or deployment was performed.

## 2026-12-06: Desktop layout follow-up visual verification

- **PR state and branch:** Checked PR #21 with GitHub. It had merged into main as merge commit afbb42a, so this follow-up starts from that updated main on codex/design-round-3-desktop-verify.
- **Visual review:** Ran the website from localhost in Chromium at 1440px, then checked responsive geometry at 768px and 390px. At 1440px, the Market Explorer map measures 678×544px, compared with 552×416px on the merged PR #21 version. The ratios are 1.23× wider and 1.31× taller. For each of Q1–Q10, the question content and chart measure 1,100px. Every question table also measures 1,100px. Q1 and Q3–Q10 chart and table containers share that centered width and x=170px alignment. Insights and Data and Methods each measure 1,100px and center at x=170px. No horizontal page overflow, browser console errors, or page errors appeared.
- **Q2 alignment:** Checked all 18 rows. Every mean marker, median marker and connecting line shares the row's horizontal centerline. Their x-coordinates still match the existing mean and median percentages on the price scale. No values or ordering changed. Desktop rules flatten close marker pairs while mobile retains the existing close-point spacing behavior.
- **Mobile:** At 390px, the map remains 316×416px and the existing stacked layout remains in effect. The Q2 points that meet the close-spacing threshold retain the existing vertical offset on mobile; the desktop-only line alignment does not apply. Desktop rules start above 64rem and the Q2 close-point behavior branches on the same desktop threshold.

## 2026-12-06: Round 3 targeted corrections after PR #22

- **PR state and base:** Checked PR #22; it was merged on 2026-12-06. Fetched the latest `origin/main` at `f7bc2ae` and created `codex/round3-targeted-corrections` from that commit. No GitHub review comments were consulted.
- **Changes:** Restored the pre-PR #22 desktop Market Explorer split (`1.05fr / 0.95fr`) and map dimensions (26rem height, 18rem minimum). Kept the 18 city coordinate data and marker selection behavior intact, while tightening the all-city fitBounds, padding, and maximum zoom so the continental U.S. fills more of the existing desktop map. For desktop Q1–Q10, widened the nested prose, answers, method/status callouts, and Q2 explanations to the same 1,100px section width as charts and tables. Widened Insights and Data and Methods prose to their centered 1,100px section width. Mobile width rules were not changed. Q2 now derives a rounded $100,000-step axis from all displayed means and medians (observed bounds $200,000–$1,000,000), gives the plot more of each chart row, uses smaller markers, and keeps marker centers and connecting lines on each row's horizontal centerline at every viewport. Values, calculation functions, sort order, ranking, and tooltip content were preserved.
- **Actual visual validation:** Ran the website locally in Chromium and reviewed the rendered map, chart rows, prose, captions, tables, Insights, and Data and Methods at 1440px, 390px, and 320px in light and dark themes. At 1440px, the restored map container measures 552×416px and displays all 18 city markers; the continental U.S. footprint is visibly larger within the panel. At all three widths, Q1–Q10 section prose, answer, chart and table containers use matching widths (1,100px at desktop; available content widths of 358px at 390px and 304px at 320px). Insights and Data and Methods paragraphs span their centered 1,100px desktop sections. Q2 renders 18 ordered city rows at each size; each row's two marker centers and connector share one horizontal centerline. On mobile, the existing stacked layout remains, with price positions based on the same data and tighter rounded axis. No horizontal page overflow, console errors, or page errors appeared in any of the six viewport/theme combinations. `git diff --check` passed. No data files, K1 palette tokens, fonts, calculations, or other functionality were changed. The corrections were committed and pushed on the dedicated branch; no merge, deployment, or Part 5 work was started.

## 2026-12-07: Round 3 mobile and map follow-up

- **Base and changes:** PR #23 was merged. Fetched latest `origin/main` (`448908f`) and created `codex/round3-mobile-corrections` from it. Added a stacking context to the Market Explorer map panel so Leaflet panes stay inside the section's stacking layer while scrolling. The mobile map now uses bounds from the 18 existing city median coordinates with modest padding and an 18rem map height; desktop bounds and map size remain unchanged. Mobile Q2 uses rounded $10,000 axis bounds; desktop keeps the existing $100,000 step. Updated Q3 mobile slope city labels to explicit Inter/ink styling and set Q7/Q8 winner fills, values, and legends directly to the existing K1 data accent.
- **Actual browser review:** Ran the site locally in Chromium at 1440px, 390px, and 320px in light and dark themes. Visually reviewed the map, Q2 dumbbell, Q3 labels, Q7/Q8 highlights, and the map while scrolling. The 1440px map remained 552×416px. Mobile map height is 288px; all 18 city marker controls rendered and remain in the map area. The sticky navigation painted above the map when it crossed the map section; the map did not bleed beyond its panel. Mobile Q2 labels show $220,000, $600,000, and $980,000, and its full rounded bounds include the observed mean and median values; the desktop axis remains $200,000–$1,000,000. Q2 row markers and connectors retain a shared horizontal centerline. Q3 mobile city labels share 11.5px Inter, 600 weight, and theme ink. Q7/Q8 fill, value and legend colors resolve to the approved data-accent token in both themes. No horizontal overflow, console errors, or page errors appeared in the six viewport/theme combinations. No sale values, ranking, coordinates, calculations, copy, fonts, or general K1 palette tokens were changed.

## 2026-12-07: Final chart and mobile readability improvements

- **Human feedback and base:** The user requested final refinements after desktop and iPhone testing. They asked to keep the desktop map panel and filter column at their current sizes while increasing the all-city continental U.S. footprint to about 80–85%; replace Q2's mean/median dumbbell with a ranked percentage-gap lollipop; add matching axes to Q5 and Q6; and replace the mobile Back to Top text button with a compact, accessible SVG control. The user asked to preserve all other data, calculations, answers, and functionality and explicitly leave Q10 unchanged. Fetched and verified latest `origin/main` at `9ae187ed6624840df4444a04dc72d829da8ebfd9` (PR #24 merged) before editing; work is on `codex/final-chart-mobile-readability`.
- **Design changes:** Kept the map panel at its prior 552×416px desktop size and retained the filter layout. Adjusted desktop-only map zoom after the all-city bounds fit; the continental U.S. now occupies about 84.1% of the available map width, with all 18 city markers visible. Existing mobile bounds, map dimensions, clipping containment, and marker coordinates remain in place. Replaced Q2's dumbbell with a ranked horizontal lollipop chart using the existing mean-to-median percentage gap and ranking. Its axis starts at 0%, ends at the rounded 40% bound, and appears above and below the list. All 18 cities display their gap; the largest is emphasized with the K1 data accent, and other marks use muted colors. Accessible focus and pointer/touch tooltip interactions expose mean, median, and gap. Added matching top and bottom axes to Q5 and Q6 without changing their chart types, ranges, rankings, or tooltip data; added subtle reference gridlines. On mobile only, Back to Top displays a 48×48px circular SVG up-arrow with the existing accessible label; desktop retains its text button. Q10 and all other sections remain unchanged. No dataset, calculation, answer, methodology, font, or palette token was changed.
- **Actual browser validation:** Ran the local site in Chromium at 1440px, 390px, and 320px in both light and dark themes, captured and visually inspected the map and Q2/Q5/Q6 charts, and checked scrolling through the map. The desktop map measured 552×416px; its continental boundary footprint was 84.1% of map width, and all 18 markers rendered. The mobile map stayed at its existing 288px height and retained its prior layout. The map remained contained within its panel while scrolling, with the sticky navigation painted above it. Q2 showed 18 cities in the existing ranking order with all percentage values; both axes matched at 0%, 10%, 20%, 30%, and 40% at every tested size and theme. Q5 had matching 0–40 axes and Q6 matching 0–2% axes; both retained all 11 rows and showed the reference gridlines. Q2/Q5/Q6 tooltips were verified on desktop hover and on mobile touch, including Q2 mean, median, and gap. The mobile Back to Top button was 48×48px and a tap returned the page to scroll position 0 at both 390px and 320px in both themes; the desktop text button retained its prior dimensions. No horizontal overflow, browser console errors, or page errors appeared in the six viewport/theme combinations. `git diff --check` passed. Local Chromium with touch emulation was used; physical iPhone Safari was not available for this run.

## 2026-12-07: Part 4 Design Round 4 — Visual hierarchy and content refinement

- **Asked:** "Part 4 — Design Round 4: Visual Hierarchy and Content Refinement

Improve the overall visual hierarchy and reduce unnecessary text based on feedback from human testing. The site should feel like a finished professional analytics product rather than a written assignment.

Fetch and verify the latest origin/main before starting.

[Full request: preserve hero metrics and K1 design, refine Q1–Q10 hierarchy and methods, shorten Explorer copy, preserve Insights P1/P2 and Data and Methods, validate answers/interactions/responsive modes, and update this log. Do not commit, push, create a PR, merge, or start Part 5.]"
- **Base and design decisions:** Fetched `origin/main` at `2f6bb6ea4031e97dce91ecda11406226f3f4043a` (PR #25 merge) before editing; `work` was reset to that verified commit. Retained the K1 palette, Manrope/Inter, chart-specific fills, original question wording and calculations, KPI values, and both Insights analyses. The hero is now centered with the requested title and a shorter market-analysis subtitle. A deep bronze panel and contrasting champagne KPI cards have coordinated light/dark treatments. Q1–Q10 summaries now carry short topic labels and descriptive subtitles while preserving their Q labels; all ten answers have a distinct visible answer card. Calculation explanations move to closed-by-default disclosure notes, with answers and chart data remaining immediately visible. Explorer copy was tightened while keeping necessary price/filter rules and controls. P1 and P2 content, P1 table, full citation and Data and Methods text remain intact; P1/P2 headings receive clearer hierarchy.
- **Validation:** Chromium on localhost loaded all ten answers and complete Q1 (18 rows), Q4–Q6 (11 rows each), Q7–Q9 (18/18/12 rows), and Q10 (one selected summary) tables. Confirmed all question accordions default open and methodology disclosures default closed. Updated Q7 to 4 bedrooms (Urbana, IL, $270,000, 263 sales); Q8 to $200,000–$300,000 (three-way 5-day tie: Champaign, Savoy, West Lafayette); Q9 to Carrboro, NC, 2025 (four-way 10-sale tie and 12 calendar-month rows); Q10 budget to $500,000 (2,930 matches; 2.9-mile median). Answers reflected the updated inputs. Q1–Q6 and Insights default results remained visible and correct. Desktop hero screenshot at the available 1180px browser viewport showed a one-line title, centered copy and contrasting cards, with no horizontal document overflow. JavaScript syntax and `git diff --check` passed.
- **Validation limitation / issue caught:** The available CUA preview has a fixed 1180px browser viewport and does not expose viewport/device emulation, so I could not truthfully complete the requested 1440px, 768px, 390px, and 320px screenshots or the full two-theme matrix. I corrected a title breakpoint after review so wrapping is enabled on smaller screens; the four-width visual review should be completed when a resizable preview is available. Also caught and corrected a failed pipe-based `node --check` invocation by extracting the inline script to a temp file and rerunning the syntax check successfully. No dataset, calculation, chart type, axis, legend, tooltip, question answer, P1/P2 analysis, or Data and Methods content was removed. No commit, push, PR, merge, or Part 5 work was performed.

## 2026-12-07: Round 4 headless responsive validation and prompt restoration

- **Asked:** "Complete the missing responsive validation using headless Chromium or Playwright, as in the previous design rounds, instead of the fixed-width browser preview.

Test at 1440px, 768px, 390px, and 320px in both light and dark modes.

Focus on:

- Hero title, alignment, colors, and KPI cards.
- Q1–Q10 headings and answer cards.
- Collapsible methodology notes.
- Mobile readability, text wrapping, spacing, and contrast.
- Preservation of existing charts, tables, and interactions.

Fix any issues introduced by Round 4. Preserve all data, calculations, required answers, and existing functionality.

Update AGENT_LOG.md with the actual test results. Report any remaining testing limitations.

Do not commit, push, create a PR, or start Part 5 yet."
- **Method:** Used Playwright with headless Chromium 156.0.8078.79 against the local HTTP site. Tested viewport widths 1440, 768, 390, and 320 at 1000px height in light and dark modes (eight total combinations); also captured mobile screenshots and checked computed layout dimensions, rendered answers/table rows, browser console, and page errors.
- **Round 4 correction:** The content reduction had removed several original question prompts even though prompts must be preserved. Restored a compact original question prompt above each Q1–Q10 answer card. Questions remain open by default; calculation notes remain closed by default. Restored prompts do not alter results or chart code. P1 and P2 body copy remains unchanged and within the 150–300 word requirement: P1 is 198 words and P2 is 223 words. Q2's explanation remains two sentences.
- **Responsive results:** At all eight widths/themes, the document and body widths matched the viewport exactly (no horizontal overflow). The desktop hero title occupied one line at 1440px; it fit without clipping at 768px and wrapped naturally at 390px and 320px. Hero title, overview, and KPI row were centered. Light-mode hero/KPI colors were bronze `#6F4F2D` and champagne `#F5EBDD`; dark-mode colors were bronze `#392B20` and warm KPI cards `#514235`. Calculated text contrast ratios were at least 5.11:1 for the reviewed hero and KPI labels and 6.11:1 for hero descriptive text in light mode; dark-mode hero/labels ranged from 5.11:1 to 11.68:1. The narrow-width screenshots showed wrapped text and separate KPI cards without clipping. All ten descriptive headings, prompts, answer cards, and nonempty answers rendered. All ten question disclosures were open and all calculation notes were closed on initial load. All eight browser runs had zero console errors and zero page errors.
- **Content and functionality checks:** Default chart/table results remained complete: Q1 18 rows; Q2/Q3 charts each showed 18 cities; Q4–Q6 11 rows each; Q7 and Q8 18 rows each; Q9 12 months; and Q10 one selected summary. Switched Q7 to 4 bedrooms (Urbana, IL, $270,000), Q8 to $200,000–$300,000 (three cities tied at 5 days), Q9 to Carrboro, NC in 2025 (four months tied at 10 sales), and Q10 maximum budget to $500,000 (2,930 matches; 2.9-mile median); answers and charts/tables updated. Opened and closed a methodology note and mobile navigation menu. Existing dashboard sort controls and chart tooltips remained present; the map reported all 18 cities. No calculation or dataset files changed. `node --check` and `git diff --check` passed.
- **Limitations:** None for the requested browser viewport/theme matrix. Validation used headless Chromium rather than physical iOS Safari or Android Chrome.

## 2026-12-07: Round 4 highlight color-system follow-up

- **Human feedback and scope:** The user requested one consistent Q1–Q10 highlight system based on the approved K1 palette, with Slate Blue as the secondary accent. Highest/fastest/largest results use primary bronze or champagne gold; lowest/slowest/smallest use Slate Blue; actual decreases and rank drops use red; other chart marks use muted K1 supporting colors. Q3 keeps its green upward-movement and red downward-movement semantics. The existing K1 surfaces, typography, hero, layouts, chart types, content, datasets, calculations, and behavior remain in place. The original Round 4 PR (#26) had merged, so this work is based on the latest `origin/main` and is intended for a separate follow-up PR.
- **Color decisions and changes:** Light chart tokens are primary `#6F4F2D`, secondary `#55758A`, negative `#BD4B3B`, and supporting fill `#DCCDB3`. Dark tokens are primary `#E4C58F`, secondary `#8BAFC4`, negative `#A9574A`, and supporting fill `#888278`. Applied the role colors to Q1–Q10 chart marks, values, and legends; tied marks use the same role color. Q5 fastest/slowest and Q6 highest/lowest no longer use green/red to encode extremes. Q7 lowest now uses Slate Blue; Q8 shortest, Q9 leaders, and Q10's median reference remain primary. Decreases and Q3 rank drops use the negative token; negative text sits on the red token with white text for contrast. Answer cards and existing custom chart tooltips emphasize their exact results using the same role colors. Q3 SVG movement marks now take theme colors from CSS, so both the lines and endpoints update when the theme toggles. Textual content and answer text remain the same; markup only wraps existing text for emphasis.
- **Responsive and visual validation:** Used headless Playwright with system Chromium (`/usr/bin/chromium`) at 1440px, 768px, 390px, and 320px in light and dark modes (eight viewport/theme combinations). No horizontal overflow, console errors, page errors, or failed requests occurred. All ten answers were populated; question sections began expanded and method notes collapsed. Existing chart and table rows remained present: Q1 18; Q2/Q3 18 cities; Q4–Q6 11 each; Q7/Q8 18 each; Q9 12 months; Q10 one selected summary. Local Manrope and Inter loaded. Computed chart colors matched the requested values in both themes, including Q1/Q2/Q4/Q5/Q6/Q8/Q9/Q10 primary marks, Q5/Q6/Q7 secondary marks, Q4 decreases, and champagne/warm-gray supporting bars. The default Q4 decrease answer/table text was white on the red fill. Checked text contrast against the answer-card surface: light primary 7.12:1, light secondary 4.69:1, light white-on-red 4.96:1; dark primary 8.93:1, dark secondary 6.35:1, dark white-on-red 5.06:1. Q3 movement lines, endpoints, and legend switched from light to dark values correctly when toggling themes.
- **Dynamic and tie validation:** With the site's real dataset, Q7 at 4 bedrooms returned Urbana, IL at $270,000; Q8 at $200,000–$300,000 returned the three-way 5-day tie (Champaign, Savoy, West Lafayette); Q9 for Carrboro, NC in 2025 returned the four-way 10-sale tie (May, August, September, October); and Q10 at a $500,000 budget returned 2,930 matches and a 2.9-mile median. All reported Q8/Q9 tied marks shared the primary highlight; their exact figures were colored in both answer cards and available tooltips. Q7's real 4-bedroom result was not tied, so a temporary test-only CSV response set all 3-bedroom prices to $300,000 except Champaign and Urbana at $100,000; the dynamic Q7 answer and both chart rows showed the tie in Slate Blue in both themes. The repository CSV and all other dataset files were not altered. Q10 reports a median for one selected campus area, rather than ranking multiple campuses or months.
- **Checks and limitations:** `git diff --check` and inline JavaScript syntax validation passed. Headless Chromium was used; no physical mobile device or Safari was tested. Dynamic Q7's tied case used an isolated browser response fixture; current dataset selections do not produce a Q7 tie. No P1/P2 text, dataset, calculation, chart type, or answer content was edited.

## 2026-12-07: Market Explorer layout reorganization

- **Human feedback and base:** The user requested a clearer Market Explorer sequence: full-width map, then shared filters and a two-city comparison side by side on desktop (stacked on mobile), followed by reset/share actions and results. They asked that the mobile filter remain collapsible, the map stay compact, single-city selection continue to be ignored by city comparisons, and all existing map, URL and filter behavior remain intact. Fetched the latest `origin/main` at `8b6cb75` (after PR #27 merged); work is on `codex/market-explorer-layout` as a follow-up.
- **Layout changes:** Moved the map into its own full-width row beneath the filter/data note. The map now uses the available width with a 24–34rem responsive desktop height; at mobile widths it stays 15rem tall. Positioned Explorer Filters and Compare two cities beneath it in equal desktop columns and a single mobile column. City A and City B sit directly below the comparison title and before the comparison results. Reset Filters and Copy Link follow both panels; KPIs, Matching sales by city, and City Summary follow the actions. Kept the filter disclosure collapsed on mobile and open at tablet/desktop widths. Renamed the bedroom label to “Number of bedrooms” while retaining exact-count matching. Added the short comparison note “Uses shared filters and ignores the single-city selection.” Updated the desktop override in `design-system.css` so it honors the new two-column controls and full-width map sizes.
- **Preserved behavior:** The comparison still applies shared filters with `city: "all"`; comparison selectors/results, single-city filtering, exact-bedroom matching, map selection and nearby-city chooser, reset behavior, URL serialization, and Copy Link are unchanged. No data, calculations, charts, tables, palette tokens, question content, or Insights P1/P2 content were edited.
- **Responsive validation:** Headless Chromium checks at 1440px, 768px, 390px, and 320px in light and dark themes rendered all 18 map city controls with no browser/page errors or horizontal page overflow. The map measured 1231×544px at 1440px, 687×384px at 768px, 309×240px at 390px, and 255×240px at 320px. Desktop panels were side by side; panels stacked at 768px and below. The filter panel remained open at 768px and wider, and collapsed at 390px and 320px. At every size all 18 marker controls remained within the map viewport. The map container clips its contents, and the map's offsets relative to its frame remained unchanged while scrolling, including when crossing the sticky navigation. No horizontal overflow was observed.
- **Interaction validation and checks:** Verified that selecting Davis, CA for the single-city filter leaves the Champaign/Urbana comparison results unchanged, the URL updates with the selected city, Copy Link copies the shareable URL, Reset Filters restores the all-city state, and keyboard activation of the Davis map control selects Davis. The bedroom control retains exact-count semantics. `git diff --check` and inline JavaScript syntax validation passed. A first test script queried a nonexistent KPI element ID after completing reset; this was a test-selector mistake, not a page error, and the reset action itself completed. No commit, push, merge, or Part 5 work has started. Physical mobile hardware and Safari were not part of this validation.

## 2026-12-07: Questions menu and mobile map refinement

- **Human feedback and base:** The user requested a desktop Questions dropdown containing all ten short section titles, with links that expand collapsed questions before scrolling; a slightly wider mobile map view that includes the full contiguous United States and 18 city markers after refresh/reset; and a muted slate-blue map background with warm land colors. PR #28 had merged, so I fetched the latest `origin/main` at `74abc88` and based this follow-up on that commit (`codex/questions-nav-map-polish`).
- **Navigation:** Replaced the single Questions anchor in desktop navigation with a labeled dropdown containing Q1–Q10 and each question's short title. The menu uses a high sticky-nav stacking layer and overlays page content. Selecting a link opens the matching question disclosure, closes the menu, moves keyboard focus to that question summary, and follows the existing hash/scroll behavior. The mobile navigation remains unchanged.
- **Map design and view:** Water now uses `#DCE6EB` in light mode and `#263740` in dark mode. Land uses warm neutral `#E9E1D4` / `#514B40` and state boundaries use `#827C72` / `#B8B2A6`; the K1 city marker and selected-marker colors are unchanged. Mobile initial bounds now cover the contiguous U.S. with 4px screen padding, replacing the prior city-only fit and conditional half-step zoom-in. Desktop bounds, padding, zoom behavior, and current map container sizes are unchanged.
- **Validation:** Headless Chromium checks at 1440px, 768px, 390px, and 320px in both themes rendered 18 city marker controls without horizontal overflow or page errors. Desktop map dimensions remained 1231×544px at 1440px and 687×384px at 768px; mobile dimensions remain 309×240px at 390px and 255×240px at 320px. All 48 contiguous-state boundary paths and all 18 markers fit within the map at 390px and 320px. The 320px view leaves 11px from the outer land bounds to each horizontal edge; at 390px those margins are 38px. Both mobile themes retained the same fit after Davis, CA marker selection, Reset Filters, and page refresh. Davis selection updated URL state; reset restored `city=all`. The map colors computed to the requested values in both themes.
- **Navigation and scroll validation:** At 1440px and 768px, the dropdown listed all ten questions and overlaid content beneath it, including the map when the page was scrolled. Each link from Q1 through Q10 opened a deliberately collapsed section, navigated to the corresponding hash, closed the menu, focused the target summary, and scrolled it below the sticky header. Existing filter query parameters remained intact when navigating to a question. The mobile navigation menu still opens with its existing four links. At 1440px and 390px in both themes, scrolling the map frame under the sticky header kept the map inside its frame and the header painted above the map. Switching themes while the map was loaded updated its background, land and state-boundary colors correctly. No console or page errors were observed. `git diff --check` and inline JavaScript syntax validation passed. Testing used headless Chromium; physical mobile devices and Safari were not tested.

## 2026-12-07: Mobile Questions submenu

- **Feedback and scope:** The user asked to extend the Questions dropdown to mobile, rename the current mobile “Q1–Q10” menu link to “Questions”, preserve URL filters, and keep the selected question visible below the sticky navigation. This is an update to the existing open PR #29 (`codex/questions-nav-map-polish`); no new PR is being created.
- **Changes:** Added a collapsible Questions submenu to the mobile Menu with the same Q1–Q10 descriptive titles as desktop. Selecting a question closes both menu disclosures, updates only the URL hash while retaining query parameters, opens a collapsed question, focuses its summary, and scrolls it below the sticky navigation. The submenu uses existing K1 surface, ink, wash, border, and accent tokens in both themes. On screens at or below 22rem, the expanded mobile menu is positioned within 8px of each viewport edge and can scroll internally. This adjustment followed a 320px check that revealed the menu anchored offscreen when the header wrapped; after the correction the whole menu fit within the viewport.
- **Validation:** Headless Chromium checks at 390px and 320px in light and dark themes confirmed the label is “Questions”, the submenu starts collapsed and contains ten links, and the expanded menu stays within the viewport without page-level horizontal overflow. Selecting Q7 while the dashboard city filter was Davis, CA closed both menus, expanded and focused Q7, scrolled its heading to 90px with the sticky header bottom at 65px, and retained `city=Davis|CA` in the URL. All four browser runs had zero console or page errors. Existing desktop navigation, map, map colors/fit, and other page interactions were not changed. `git diff --check` and inline JavaScript syntax validation passed.

## 2026-12-07: Part 5 — Repository and Submission

- **Asked:** "Start Part 5 — Repository and Submission. Fetch and verify the latest origin/main before making changes. Update the existing README.md based on the original template and the completed website. Remove the template sections and placeholders; document the site, live URL, analytical questions, interactive features, analysis rules and exceptions, tools, design rounds, repository structure, and local setup; preserve the dataset citation; remove 'Who did what'. Verify repository visibility, About URL, commit history, design rounds, and leftover template text or temporary preview files on main. Do not delete branches or files without approval. Do not modify website/data/calculations/styles/functionality. Update this log and report issues. Do not commit, push, create a PR, or merge."
- **Agent produced:** Fetched `origin/main` and verified commit `467af0f575a7d046bf6342dcb4f254dfeba33f71`. The existing `work` checkout was clean but diverged and behind main, so created a separate local worktree at that exact main commit on `codex/part-5-repository-submission`. Replaced the template README with concise project documentation and added this entry. No other repository files were edited.
- **Checked or changed:** Verified the repository is public and named `IantheW/campustown-home-sales-site`. The README live URL matches its GitHub Pages repository URL. Checked the main-branch tree, `index.html`, data description, deployment workflow, README template, and recent main history. The tree has the expected source, local vendor assets/licenses, and documentation; it contains no tracked preview, screenshot, temporary, or test artifacts. Verified all four design-round commits and their stated scope against the log/history. Confirmed the README removes “Start here,” “Who did what,” all `your-username`/`your-repo-name` examples, and claims that analyses are absent. Tried to verify the About URL and public live-site response, but GitHub repository metadata did not expose the About URL and network access to the Pages URL was blocked (HTTP 403 from the environment proxy); the documented URL is inferred from the verified owner/repository Pages address. No commit, push, PR, merge, file deletion, or site/data/style/calculation/functionality change was made.

## 2026-12-07: Correct Q6 tax threshold in README

- **Asked:** "Fix the Q6 property tax rule in README.md. The assignment requires valid sale prices and annual property tax greater than 0 and strictly less than 10% of the sale price, not less than the full sale price. Verify that the existing Q6 calculation and the site's Data and Methods use the correct rule. Report any discrepancies before changing the website. Also verify the other README data rules against the existing implementation. Keep the rest of the README unchanged. Update AGENT_LOG.md. Do not commit, push, create a PR, or merge yet."
- **Agent produced:** Corrected only the Q6 clause in README to say valid-price sales require annual tax greater than $0 and strictly less than 10% of sale price. No website change was necessary.
- **Checked or changed:** Confirmed Q6 first enforces the inclusive $10,000–$5,000,000 price range. `parseTaxTenths` represents tax in tenths of a dollar, so `taxTenths > 0n && taxTenths < BigInt(price)` is equivalent to positive tax strictly below 10% of whole-dollar sale price. The Q6 calculation disclosure explicitly says “less than 10% of the sale price”; the general Data and Methods section describes the common price rule and delegates details to question-specific methods, so it does not conflict. Compared README Q2/Q3, Q4, Q5, Q8, Q9, Q10, missing-value, repeated-address, and recorded-distance statements against implementation and Data and Methods: no discrepancies found. The sole discrepancy was the README's “below the sale price” wording. `git diff --check` passed. Only README and this log are modified; no site/data/style/calculation/functionality change, commit, push, PR, or merge was made.
