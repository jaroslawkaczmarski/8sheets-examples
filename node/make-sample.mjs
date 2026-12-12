// Build a small .xlsx to work on: node make-sample.mjs [orders.xlsx]
// It opens in Excel, LibreOffice or https://sheet.8sheets.com/ like any other workbook.
import { createWorkbook } from '@8sheets/core';
import { saveToFile } from './save.mjs';

const out = process.argv[2] || 'orders.xlsx';

const wb = createWorkbook();
const sheet = wb.activeSheet;
sheet.name = 'Orders';
sheet.range('A1').values = [
  ['Item', 'Qty', 'Price', 'Total'],
  ['Pens', 4, 1.2, null],
  ['Paper', 2, 5.5, null],
  ['Stapler', 1, 12, null],
];
sheet.range('D2:D4').formulas = '=B2*C2'; // one formula, filled down with its references adjusted
sheet.range('A5').values = 'Sum';
sheet.range('D5').formulas = '=SUM(D2:D4)';
sheet.range('A1:D1').style = { bold: true };
sheet.range('C2:D5').style = { numFmt: '#,##0.00' };

await saveToFile(wb, out); // waits for calculation, so the file carries current values
wb.destroy();
console.log(`Wrote ${out}`);
