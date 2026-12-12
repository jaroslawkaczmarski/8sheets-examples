import { useRef, useState } from 'react';
import { Sheet } from '@8sheets/react';

// Passed to mountWorkbook. Kept outside the component, though <Sheet> compares it by value anyway.
const options = { chrome: 'light', fileName: 'orders' };

const XLSX_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

export function App() {
  const sheet = useRef(null); // SheetRef: { workbook, openFile(file, { name }), saveXlsx(sink) }
  const [status, setStatus] = useState('Loading 8sheets…');
  const [ready, setReady] = useState(false);
  const [fileName, setFileName] = useState('orders.xlsx');

  function fill(wb) {
    const s = wb.activeSheet;
    s.range('A1').values = [['Item', 'Qty', 'Price', 'Total'], ['Pens', 4, 1.2], ['Paper', 2, 5.5]];
    s.range('D2:D3').formulas = '=B2*C2';
    s.range('A4').values = 'Sum';
    s.range('D4').formulas = '=SUM(D2:D3)';
    s.range('A1:D1').style = { bold: true };
    window.wb = wb; // for experimenting in the browser console
    setReady(true);
    setStatus('8sheets ready. Edit the cells, open a file or save.');
  }

  async function open(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    setStatus(`Opening ${file.name}…`);
    try {
      await sheet.current.openFile(file); // read in a Web Worker; rejects if it can't be opened
      setFileName(file.name.replace(/\.[^.]+$/, '') + '.xlsx');
      setStatus(`Opened ${file.name}.`);
    } catch (err) {
      setStatus(`Could not open ${file.name}: ${err.message}`);
    } finally {
      input.value = '';
    }
  }

  async function save() {
    const parts = [];
    await sheet.current.saveXlsx({ write: async (bytes) => { parts.push(bytes.slice()); } });
    const blob = new Blob(parts, { type: XLSX_TYPE });
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement('a'), { href: url, download: fileName }).click();
    URL.revokeObjectURL(url);
    setStatus(`Saved ${fileName} (${blob.size.toLocaleString()} bytes).`);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <header style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 12px', borderBottom: '1px solid #ddd' }}>
        <label>
          Open .xlsx <input id="open" type="file" accept=".xlsx,.xlsm,.xltx,.xls,.xlsb,.csv,.tsv,.txt" onChange={open} disabled={!ready} />
        </label>
        <button id="save" type="button" onClick={save} disabled={!ready}>Save .xlsx</button>
        <span id="status">{status}</span>
      </header>
      {/* The workbook fills its container, which needs a height. */}
      <div id="sheet" style={{ flex: 1, minHeight: 400 }}>
        <Sheet
          ref={sheet}
          options={options}
          onReady={fill}
          onCellsChanged={(e) => setStatus(`${e.count} cells changed`)}
          onError={(err) => setStatus(`Error: ${err.message}`)}
        />
      </div>
    </div>
  );
}
