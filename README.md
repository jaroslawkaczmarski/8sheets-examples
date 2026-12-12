# 8sheets examples: an Excel-compatible JavaScript spreadsheet in your app

8sheets is a JavaScript spreadsheet component that opens, edits and saves Excel (`.xlsx`) files in the browser, with no server. It has 591 functions, and the ones that come from Excel are checked against real Excel results. It has PivotTables, PivotCharts, slicers and Excel's chart types, including 3D, filled maps and the statistical charts. Files are read and written in a background thread (a Web Worker), streamed piece by piece, so the page never freezes while a large workbook loads; the largest workbook it is tested with has 1,000,000 rows by 20 columns, opened in 5.9 s in our benchmark. The same API runs in Node to build, fill and recalculate `.xlsx` files on a server. It is plain ES modules with no runtime dependencies, ships TypeScript declarations, and has components for React, Vue and Angular.

8sheets is commercial software with a source licence paid once per company: **999 USD** for internal tools used by your own staff, or **2,999 USD** for a product your customers use (SaaS / OEM). Each licence covers every developer and every deployment in the company and includes the full source code with the right to change it. There is no licence key and nothing in the code checks for one. The npm packages are free to install and evaluate. The app itself is free at **https://sheet.8sheets.com/**, with no account.

This repository holds small, runnable examples that use the published npm packages. The example code is MIT licensed; 8sheets itself is not (see [Licence](#licence)).

## Examples

| Folder | What it shows | Stack | Run |
| --- | --- | --- | --- |
| [`vanilla/`](vanilla/) | Open a local `.xlsx` file, edit it in the full spreadsheet UI, save it as `.xlsx` | One HTML file, an import map, no bundler | `npm install && npm start` |
| [`react/`](react/) | The same, with the `<Sheet>` component | React 19, Vite 8 | `npm install && npm run dev` |
| [`vue/`](vue/) | The same, with the `Sheet` component and `useSheet()` | Vue 3.5, Vite 8 | `npm install && npm run dev` |
| [`angular/`](angular/) | The same, with the `<eight-sheet>` standalone component | Angular 22, zoneless | `npm install && npm start` |
| [`node/`](node/) | Read an `.xlsx`, change cells and formulas, recalculate, write it back | Node, no browser | `npm install && npm run make-sample && npm start` |

Every example uses version 1.13.3 of the packages. Keep `@8sheets/core` and a framework component at the same version: they are released together.

## Quick start

Clone the repository, then run the example you want from its folder.

### Vanilla JavaScript, no bundler

```sh
cd vanilla
npm install
npm start            # http://127.0.0.1:8080/
```

`index.html` maps `@8sheets/core` to `node_modules/@8sheets/core/api/index.js` with an import map and calls `mountWorkbook()`. The **Open .xlsx** control passes the chosen file to `wb.openFile(file)`; **Save .xlsx** calls `wb.saveXlsx(sink)` and downloads the result. **File > Open**, **File > Save** and dropping a file on the grid work as well.

The package folder is served from the page's own origin on purpose: browsers start a Worker only from the page's origin, so loading 8sheets from a public CDN on another domain would break opening and saving files. `serve.mjs` is a dependency-free static server that sends `.js` as JavaScript (the Workers are ES modules) and the two headers that turn on `SharedArrayBuffer`; any static server that sends the right content type works.

### React (Vite)

```sh
cd react
npm install
npm run dev          # or: npm run build && npm run preview
```

`src/App.jsx` renders `<Sheet>` from `@8sheets/react`, fills a small table in `onReady`, and opens and saves files through the component's ref (`openFile`, `saveXlsx`). `vite.config.js` sets `worker: { format: 'es' }`, which is all Vite 8 needs.

### Vue (Vite)

```sh
cd vue
npm install
npm run dev          # or: npm run build && npm run preview
```

`src/App.vue` renders `Sheet` from `@8sheets/vue`, uses `useSheet()` for the template ref, and opens and saves files through it.

### Angular

```sh
cd angular
npm install
npm start            # ng serve, http://localhost:4200/
npm run build        # dist/browser
```

Angular 22 needs Node 22.22.3 or later (or 24.15 or later). The Angular CLI doesn't bundle the Worker and data files 8sheets loads, so `angular.json` copies `node_modules/@8sheets/core` into the build as `8sheets/`, and `<eight-sheet>` loads `8sheets/api/index.js` at run time, only on a page that shows a sheet. In Angular code, import only types from `@8sheets/core`.

### Node

```sh
cd node
npm install
npm run make-sample  # writes orders.xlsx
npm start            # reads orders.xlsx, writes orders-updated.xlsx
```

`make-sample.mjs` builds a small workbook with `createWorkbook()`. `update.mjs` opens it with `wb.openFile(await openAsBlob(path))`, changes values, adds formulas, waits for `wb.whenCalculated()`, prints the results and streams the file out with `wb.saveXlsx(sink)`. It runs with no browser, no Excel and no native modules, on Node 20.16, 22.3 or newer.

## Documentation

- [For developers](https://8sheets.com/docs/developers/): what the API offers, with a first workbook in each framework.
- [Installation](https://8sheets.com/docs/installation/): the packages, and the settings for Vite, webpack, Next.js, Nuxt, the Angular CLI and pages without a bundler.
- [React, Vue and Angular](https://8sheets.com/docs/frameworks/): props, events, refs, server rendering and cleanup.
- [Embedding](https://8sheets.com/docs/embedding/): `mountWorkbook()` options and which parts of the UI to show.
- [Loading and saving files](https://8sheets.com/docs/loading-and-saving/): `.xlsx`, `.xlsm`, `.xltx`, `.xlsb`, `.xls` and CSV in; `.xlsx`, PDF and JSON out.
- [Working with data](https://8sheets.com/docs/working-with-data/): ranges, values, formulas, styles and tables.
- [Workbooks in Node](https://8sheets.com/docs/node/): `createWorkbook()` on a server.
- [Function list](https://8sheets.com/docs/functions/) and [API reference](https://8sheets.com/docs/api/).
- Moving from another grid: [from SpreadJS](https://8sheets.com/docs/migrate-from-spreadjs/), [from Handsontable](https://8sheets.com/docs/migrate-from-handsontable/).

## Compared with other JavaScript spreadsheets

Comparison pages on 8sheets.com: [all comparisons](https://8sheets.com/vs/), [SpreadJS](https://8sheets.com/vs/spreadjs/), [Handsontable](https://8sheets.com/vs/handsontable/), [Univer](https://8sheets.com/vs/univer/), [Jspreadsheet](https://8sheets.com/vs/jspreadsheet/), [FortuneSheet](https://8sheets.com/vs/fortunesheet/), [Syncfusion](https://8sheets.com/vs/syncfusion/), [Kendo UI](https://8sheets.com/vs/kendo-ui/), [DHTMLX](https://8sheets.com/vs/dhtmlx/), and the [benchmark](https://8sheets.com/vs/benchmark/).

## Facts at a glance

- **Formulas:** 591 functions, including dynamic arrays (`FILTER`, `SORT`, `UNIQUE`, `SEQUENCE`), `XLOOKUP`, `LET`, `LAMBDA`, `GROUPBY` and `PIVOTBY`. Function names are translated into 19 languages.
- **Files:** opens `.xlsx`, `.xlsm`, `.xltx`, `.xltm`, `.xlsb`, `.xls`, `.csv`, `.tsv` and `.txt`; saves `.xlsx`, PDF and JSON. Parts of a file 8sheets doesn't use, such as VBA projects (kept, never run), Power Query and custom XML, are copied unchanged through a save.
- **Size:** a sheet is 1,048,576 rows by 16,384 columns, as in Excel. 1,000,000 rows by 20 columns opened in 5.9 s, and 100,000 rows with 300,000 formulas opened and recalculated in 0.9 s, in our benchmark. Cells are stored in typed arrays and the canvas grid draws only the visible cells.
- **Analysis and charts:** PivotTables, PivotCharts, slicers, timelines, tables, AutoFilter, conditional formatting, data validation, sparklines, and Excel's chart types.
- **Privacy:** files are opened, calculated and saved in the browser; there is no backend that receives them.
- **Interface:** English, French, German, Polish and Spanish; keyboard, screen reader and touch support.
- **Free app:** https://sheet.8sheets.com/ runs the same code you would license, with no sign-up.

## Licence

**The example code in this repository** is released under the [MIT License](LICENSE). Copy it into your own projects.

**8sheets itself is not open source.** The npm packages these examples install (`@8sheets/core`, `@8sheets/react`, `@8sheets/vue`, `@8sheets/angular`) are commercial software under the 8sheets npm Package Licence, in the `LICENSE.md` file of each package. In short:

- You may install the packages and use them **free of charge to evaluate 8sheets**: in development, in tests, in prototypes, and in demos that you do not offer to anyone as a product or service.
- **Any other use needs a paid licence** from [8sheets.com/pricing](https://8sheets.com/pricing/), including using the packages in an application, website, service or system that you deploy or make available to its users, even if those users are only your own employees.
- **Internal** (999 USD, once per company) covers a product used only inside your company; **SaaS / OEM** (2,999 USD, once per company) covers a product offered to people outside it. Each covers every developer and every deployment of the company, and comes with the full, readable source code under the [8sheets Source Licence](https://8sheets.com/licence/). Updates after the first 12 months are optional, at 99 or 299 USD a year.
- There is **no licence key**: nothing in the packages checks how you use them, and the licence terms are what hold.
- Without a licence you may not use the packages in production or for a customer, redistribute them, or de-minify them. That is also why this repository contains no copy of 8sheets: each example installs it from npm.

This summary is for convenience; the `LICENSE.md` in each package and the [8sheets Source Licence](https://8sheets.com/licence/) are the binding terms. Third-party data in the packages (icons, map data, dictionaries) is listed in the [third-party notices](https://8sheets.com/notices/). Questions: hi@8sheets.com.
