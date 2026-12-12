<script setup>
import { ref } from 'vue';
import { Sheet, useSheet } from '@8sheets/vue';

// Passed to mountWorkbook. A change to it goes to wb.setOptions, without mounting again.
const options = { chrome: 'light', fileName: 'orders' };
const XLSX_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

// <Sheet ref="sheet" />: the template ref exposes workbook, whenReady(), openFile(file) and saveXlsx(sink).
const { sheet } = useSheet();
const status = ref('Loading 8sheets…');
const ready = ref(false);
let fileName = 'orders.xlsx';

function fill(wb) {
  const s = wb.activeSheet;
  s.range('A1').values = [['Item', 'Qty', 'Price', 'Total'], ['Pens', 4, 1.2], ['Paper', 2, 5.5]];
  s.range('D2:D3').formulas = '=B2*C2';
  s.range('A4').values = 'Sum';
  s.range('D4').formulas = '=SUM(D2:D3)';
  s.range('A1:D1').style = { bold: true };
  window.wb = wb; // for experimenting in the browser console
  ready.value = true;
  status.value = '8sheets ready. Edit the cells, open a file or save.';
}

async function open(event) {
  const input = event.target;
  const file = input.files[0];
  if (!file) return;
  status.value = `Opening ${file.name}…`;
  try {
    await sheet.value.openFile(file); // read in a Web Worker; rejects if it can't be opened
    fileName = file.name.replace(/\.[^.]+$/, '') + '.xlsx';
    status.value = `Opened ${file.name}.`;
  } catch (err) {
    status.value = `Could not open ${file.name}: ${err.message}`;
  } finally {
    input.value = '';
  }
}

async function save() {
  const parts = [];
  await sheet.value.saveXlsx({ write: async (bytes) => { parts.push(bytes.slice()); } });
  const blob = new Blob(parts, { type: XLSX_TYPE });
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement('a'), { href: url, download: fileName }).click();
  URL.revokeObjectURL(url);
  status.value = `Saved ${fileName} (${blob.size.toLocaleString()} bytes).`;
}
</script>

<template>
  <div class="page">
    <header>
      <label>Open .xlsx <input id="open" type="file" accept=".xlsx,.xlsm,.xltx,.xls,.xlsb,.csv,.tsv,.txt" :disabled="!ready" @change="open"></label>
      <button id="save" type="button" :disabled="!ready" @click="save">Save .xlsx</button>
      <span id="status">{{ status }}</span>
    </header>
    <!-- The workbook fills its container, which needs a height. -->
    <div id="sheet">
      <Sheet
        ref="sheet"
        :options="options"
        @ready="fill"
        @cells-changed="(e) => (status = `${e.count} cells changed`)"
        @error="(err) => (status = `Error: ${err.message}`)"
      />
    </div>
  </div>
</template>

<style>
.page { display: flex; flex-direction: column; height: 100%; }
header { display: flex; gap: 12px; align-items: center; padding: 8px 12px; border-bottom: 1px solid #ddd; }
#sheet { flex: 1; min-height: 400px; }
</style>
