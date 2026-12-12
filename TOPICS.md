# GitHub repository settings

Suggested settings for the repository page. They are not applied automatically: set them under
"About" (the gear icon) on GitHub, or with `gh repo edit`.

## Description (one line, at most 350 characters)

Runnable examples for 8sheets, an Excel-compatible JavaScript spreadsheet: open, edit and save .xlsx in the browser (vanilla JS, React, Vue, Angular) and in Node. 591 functions, PivotTables, charts. Example code MIT.

## Website

https://8sheets.com/docs/developers/

## Topics

GitHub allows up to 20 topics, lowercase, with hyphens.

```
spreadsheet
javascript-spreadsheet
excel
xlsx
spreadsheet-component
excel-formulas
pivot-table
data-grid
react-spreadsheet
vue-spreadsheet
angular-spreadsheet
nodejs
typescript
web-worker
canvas
spreadjs-alternative
handsontable-alternative
examples
vite
offline-first
```

## Command (if the repository is published as jaroslawkaczmarski/8sheets-examples)

```sh
gh repo edit jaroslawkaczmarski/8sheets-examples \
  --description "Runnable examples for 8sheets, an Excel-compatible JavaScript spreadsheet: open, edit and save .xlsx in the browser (vanilla JS, React, Vue, Angular) and in Node. 591 functions, PivotTables, charts. Example code MIT." \
  --homepage "https://8sheets.com/docs/developers/" \
  --add-topic spreadsheet,javascript-spreadsheet,excel,xlsx,spreadsheet-component,excel-formulas,pivot-table,data-grid,react-spreadsheet,vue-spreadsheet,angular-spreadsheet,nodejs,typescript,web-worker,canvas,spreadjs-alternative,handsontable-alternative,examples,vite,offline-first
```
