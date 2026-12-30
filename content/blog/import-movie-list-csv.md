---
title: "How to Import Your Movie List From a CSV or Spreadsheet"
seoTitle: "Import a Movie List CSV Into an App (Without Bad Matches)"
description: "How to import a movie list CSV into a collection app: the columns to keep, how to export from Excel or Sheets, and fixes for bad matches and lost zeros."
date: 2026-12-12
updated: 2026-12-30
author: Chetan Nagaraja
category: Guides
tags: [import movie list csv, movie collection spreadsheet, csv import, movie collection app, catalog dvd collection]
keyword: import movie list csv
cover: images/import-movie-list-csv.jpg
coverAlt: "Spreadsheet rows of movie titles turning into a grid of DVD, Blu-ray and 4K UHD covers"
summary: "Clean the sheet to one row per disc with a Title and Year on every row, export it as a CSV, import a small test batch, then check the matches. Here's the whole move, step by step."
faq:
  - q: "What columns should a movie list CSV have?"
    a: "At minimum, Title and Year on every row, because the year is what separates remakes and re-releases that share a title. Add Format (DVD, Blu-ray, 4K UHD) and, if you have them, Barcode and Edition. Keep one row per disc and put the column names in the first row."
  - q: "How do I turn an Excel or Google Sheets list into a CSV?"
    a: "In Google Sheets, use File, then Download, then Comma-separated values (.csv). In Excel, use File, then Save As and choose a CSV type. A CSV holds only one sheet, so put your whole collection on a single tab before you export."
  - q: "Why did my movie list import with wrong matches?"
    a: "Usually because rows have no year, titles are written as \"Matrix, The\", or several films share a name, like the three movies called Halloween (1978, 2007 and 2018). Add the year, write titles in their natural order and re-import the rows that matched badly."
  - q: "Why are the barcodes in my CSV wrong?"
    a: "Excel treats barcodes as numbers. It strips leading zeros and can show long numbers in scientific notation, which can then be saved into the CSV. Format the barcode column as Text before you paste or type barcodes, and check a few rows in a plain text editor before importing."
  - q: "Can I import a CSV into Movieshelf for free?"
    a: "No. Bulk CSV import (and export) is part of Movieshelf Pro, which costs $2.99 a month, $14.99 a year (new subscribers get a 3-day free trial on the yearly plan) or $44.99 once. Before you subscribe you can add 3 of your own titles by scanning barcodes or searching by title to try the app."
---

To import a movie list CSV into a collection app, first clean the spreadsheet so every row is one disc with at least a **Title** and a **Year**, then export it as a CSV file (File › Download › CSV in Google Sheets, Save As › CSV in Excel) and load it with the app's import option. Test with 20 or so rows first, check the matches, then import the rest.

That's the whole job in two sentences. The part most guides skip is *why* imports go wrong: missing years, "The" at the end of titles, barcodes mangled by Excel, and box sets squeezed into one row. Fix those before you export and the move takes an evening instead of a weekend of cleanup.

:::stats
- 1 | row per disc | not per film, not per box
- 2 | columns that do most of the matching | Title and Year
- 3 | films called Halloween | 1978, 2007 and 2018, which is why Year matters
:::

<div class="tldr">

**TL;DR**

1. Put your whole collection on **one tab**, one row per disc.
2. Keep **Title** and **Year** on every row; add Format, Barcode and Edition if you have them.
3. Write titles naturally ("The Matrix", not "Matrix, The") and fix barcodes stored as numbers.
4. Export as **CSV**, then open it in a text editor to check it.
5. Import a **test batch** first, review the matches, then import the rest.

</div>

## Why move a movie spreadsheet into an app at all?

A spreadsheet is a fine place to start. Plenty of collectors have kept one for a decade, and our [movie collection spreadsheet guide](/blog/movie-collection-spreadsheet/) still recommends one for small, stable collections. But a sheet starts to strain once the list is long and you shop in person.

:::cards
### Covers instead of rows
An app pulls in artwork, so you browse your shelf instead of scrolling a grid of text.
### Checking in the store
Searching a phone app in an aisle is quicker than pinching and zooming a spreadsheet.
### Scanning new discs
Once the backlog is in, new purchases go in by barcode instead of typing.
### No starting over
An import keeps years of work: titles, formats, notes and where you bought things.
:::

The point of importing is that you never retype what you already have. Done carelessly, though, an import fills your new catalog with wrong films and duplicates, and that's harder to clean than a spreadsheet.

## What columns should a movie list CSV have?

A CSV (comma-separated values) file is plain text: one row per line, with commas between the columns and the column names in the first row. [Wikipedia's CSV article](https://en.wikipedia.org/wiki/Comma-separated_values) covers the format in detail, but for a movie list you only need to get a few columns right.

| Column | Example | Why it matters |
|---|---|---|
| Title | The Thing | What the importer searches for. Write it the way it appears on the case. |
| Year | 1982 | Separates remakes and re-releases that share a title. The most useful column after Title. |
| Format | 4K UHD | Tells your DVD, Blu-ray and 4K copies apart. Use the same three spellings on every row. |
| Barcode | 12 or 13 digits | Identifies the exact release, if your sheet has it. Must be stored as text. |
| Edition | Steelbook | Standard, steelbook, collector's, boutique spine number. |
| Notes | Lent to Sam | Anything else you want to keep. |

If your sheet has twenty columns, you don't have to throw any away. But Title and Year are the ones that decide whether each row lands on the right film, so those two have to be complete.

:::tip The one-minute year fix
Sort the sheet by Year and scroll to the bottom. Every empty cell is a row the importer has to guess. *Dune* without a year could be the 1984 film or the 2021 one, and *The Thing* could be 1951, 1982 or 2011.
:::

{{app-cta}}

## How do you clean the spreadsheet before you export?

Most import problems are already in the sheet. These steps take an hour or two for a list of a few hundred discs, and they save far more time than that afterwards.

:::steps
### Put everything on one tab
A CSV file holds a single sheet. Microsoft's [guide to saving Excel workbooks as text](https://support.microsoft.com/en-us/excel/save-a-workbook-to-text-format-txt-or-csv) is explicit that CSV "saves only the active sheet", so a collection split across DVD, Blu-ray and 4K tabs needs to be merged first, with a Format column added.
### Make it one row per disc
If one row says "Back to the Future Trilogy", decide how you want the set stored. Either keep one row for the set and list the films in Notes, or give each film its own row with the same edition note. Our guide to [cataloging box sets](/blog/how-to-catalog-box-sets/) walks through both options.
### Write titles in natural order
Library-style titles like "Matrix, The" or "Godfather Part II, The" help sorting in a sheet but hurt matching. Turn them back into "The Matrix" and "The Godfather Part II". Most apps already ignore "The" and "A" when sorting.
### Standardize Format and other fixed values
"BD", "Bluray", "blu ray" and "Blu-ray" are four different values to a computer. Use find and replace to pick one spelling per format. Do the same for any column you'll filter by later.
### Remove totals, blank rows and merged cells
Summary rows ("Total: 412 discs"), section headings and merged cells all become junk entries. The sheet should be one header row followed by data rows, nothing else.
### Check for duplicates you didn't mean
Sort by Title, then Year. Two identical rows are either a real second copy or a typing mistake. Decide now, because removing them after import is slower.
:::

## How do you export a movie list as a CSV?

Each spreadsheet app has its own menu path. The result should be a `.csv` file you can open in any text editor.

| App | Where to find it | Watch out for |
|---|---|---|
| Google Sheets | File › Download › Comma-separated values (.csv) | Exports only the tab you're on |
| Excel | File › Save As › choose a CSV file type | Saves only the active sheet and strips all formatting |
| Apple Numbers | File › Export To › CSV | Each table can become its own file; keep one table |

:::warning Excel and barcodes
Excel treats a barcode as a number. Microsoft's support page on [leading zeros and large numbers](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers) confirms it "automatically removes leading zeros, and converts large numbers to scientific notation, like 1.23E+15." A UPC that starts with 0 loses a digit, and a 13-digit EAN can turn into something like 5.05E+12. Format the Barcode column as **Text** *before* you paste barcodes in, because formatting afterwards doesn't bring back zeros that are already gone.
:::

Once the file is saved, open it in a plain text editor (TextEdit in plain text mode, Notepad) and look at the first few lines. You should see the header row, then one disc per line. Titles that contain commas, like *Crouching Tiger, Hidden Dragon*, should be wrapped in double quotes. Accented titles such as *Amélie* should look right, not like a string of odd symbols; if they're garbled, re-export from Google Sheets, which saves CSV files as UTF-8 text.

## How do you import the CSV without bad matches?

Every importer has to turn each row of text into a specific film, which is where things can go wrong. A careful import looks like this.

### Start with a test batch
Copy the header row and 20 rows into a separate file, including your trickiest ones: a remake, a box set, a foreign title and something with a comma in its name. Import that first. If those 20 come through correctly, the rest probably will too.

### Check the results against the shelf
After the test import, spot-check the entries. Is *Halloween* the right year? Did the 4K copy come in as 4K? Fix the pattern in the sheet, not one entry at a time in the app, then import the rest.

### Import the full list once
Importing the same file twice usually means two copies of everything. Keep a note of which file you imported and when.

:::versus Messy row | Clean row
- Matrix, The
- (no year)
- BD
- 8.83929E+11
---
- The Matrix
- 1999
- Blu-ray
- Barcode stored as text, every digit kept
:::

{{phone:collection|From rows to a shelf of covers|With Movieshelf Pro, choose Bulk Import CSV from the Import menu to bring in the list you already have. After that, new discs go in by scanning up to 10 barcodes at a time.}}

In Movieshelf, bulk CSV import (and export, so your data is never locked in) is part of Pro, which costs $2.99 a month, $14.99 a year (new subscribers get a 3-day free trial on the yearly plan) or $44.99 once. You can add 3 of your own titles through search and barcode scanning to try the app before you move a big list over. Full details are on the [pricing section](/#pricing). Coming from another app? Our [CLZ Movies vs Movieshelf guide](/blog/clz-movies-vs-movieshelf/) walks through exporting a CLZ collection as a CSV before its subscription lapses.

## What should you do after the import?

The import is the start, not the finish. A few habits turn a pasted list into a catalog you'll actually trust.

:::checklist After-import routine
- Scroll the whole collection once and fix any covers that clearly don't belong.
- Search for three films you own twice (DVD and 4K, say) and confirm both copies are there.
- Add shelf locations for the shelf you browse most, so search tells you where a disc lives.
- Set up the custom fields you'll keep filling in, such as region or price paid.
- Stop editing the old spreadsheet. Keep it as a backup, but make the app the only list.
:::

That last point matters most. Two lists drift apart within weeks, and then neither can be trusted in a store. If you want the extra columns from your sheet to live on, our guide to [custom fields for movie collectors](/blog/custom-fields-movie-collection/) suggests which ones are worth carrying over and how to name their values.

:::pullquote
Fix the sheet before you import, not the catalog after.
:::

New discs can then go in by scanning the barcode the day they arrive, which also makes it far easier to [stop buying movies you already own](/blog/how-to-stop-buying-duplicate-movies/).

## Frequently asked questions

{{faq}}

:::takeaways
- Give every row a **Title** and a **Year**; the year is what separates remakes.
- Merge everything onto **one tab**, one row per disc, before exporting.
- Store barcodes as **text** so Excel can't strip zeros or switch to scientific notation.
- Import a **test batch** first, fix patterns in the sheet, then import the rest once.
- After the move, make the app your **only list**.
:::

## Move the list once, then keep it current

You've already done the hard part by keeping a list at all. An hour of cleanup turns that list into a catalog with covers, search and room to grow. From then on, new discs go in by barcode the day they come home, and the spreadsheet can retire as a backup.

{{app-cta-end}}
