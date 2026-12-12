// Open an .xlsx, change cells and formulas, recalculate and save: node update.mjs <in.xlsx> <out.xlsx>
// Needs Node 20.16, 22.3 or newer. No browser, no Excel, no native modules.
import { openAsBlob } from 'node:fs';
import { createWorkbook } from '@8sheets/core';
import { saveToFile } from './save.mjs';

const [input = 'orders.xlsx', output = 'orders-updated.xlsx'] = process.argv.slice(2);

const wb = createWorkbook();
// openAsBlob reads the file as needed; the file is parsed in a worker thread.
// openFile rejects if the file can't be opened.
await wb.openFile(await openAsBlob(input), { name: input });

const sheet = wb.sheet(0);
console.log(`Opened ${input}: sheets ${wb.sheets.map((s) => s.name).join(', ')}`);
console.log('Before:', sheet.range('A1:D5').values);

// Change values: more pens, a new price for paper.
sheet.range('B2').values = 10;
sheet.range('C3').values = 4.75;

// Change formulas: a VAT line under the sum, and a grand total.
sheet.range('A6:A7').values = [['VAT 23%'], ['Grand total']];
sheet.range('D6').formulas = '=ROUND(D5*0.23,2)';
sheet.range('D7').formulas = '=D5+D6';
sheet.range('A7:D7').style = { bold: true };

await wb.whenCalculated(); // every formula is current now
console.log('After:', sheet.range('A1:D7').values);
console.log('Formulas in D:', sheet.range('D2:D7').formulas.map((row) => row[0]));

await saveToFile(wb, output);
wb.destroy(); // ends the worker thread
console.log(`Wrote ${output}`);
