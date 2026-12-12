import { Component, ViewChild, signal } from '@angular/core';
import { SheetComponent, SheetEventPayload, SheetOptions, SheetsWorkbook } from '@8sheets/angular';

@Component({
  selector: 'app-root',
  imports: [SheetComponent],
  template: `
    <header>
      <label>Open .xlsx <input id="open" type="file" accept=".xlsx,.xlsm,.xltx,.xls,.xlsb,.csv,.tsv,.txt" [disabled]="!ready()" (change)="open($event)" /></label>
      <button id="save" type="button" [disabled]="!ready()" (click)="save()">Save .xlsx</button>
      <span id="status">{{ status() }}</span>
    </header>
    <!-- The workbook fills the component, which needs a height. -->
    <eight-sheet
      id="sheet"
      [options]="options"
      (ready)="fill($event)"
      (cellsChanged)="changed($event)"
      (sheetError)="failed($event)"
    />
  `,
  styles: `
    :host { display: flex; flex-direction: column; height: 100%; }
    header { display: flex; gap: 12px; align-items: center; padding: 8px 12px; border-bottom: 1px solid #ddd; }
    #sheet { display: block; flex: 1; min-height: 400px; }
  `,
})
export class App {
  // The component has workbook, openFile(file) and saveXlsx(sink?); both methods throw before ready.
  @ViewChild(SheetComponent) sheet!: SheetComponent;

  // Passed to mountWorkbook. Pass a new object to change options: only changed keys go to wb.setOptions.
  readonly options: SheetOptions = { chrome: 'light', fileName: 'orders' };
  readonly status = signal('Loading 8sheets…');
  readonly ready = signal(false);
  private fileName = 'orders.xlsx';

  fill(wb: SheetsWorkbook) {
    const s = wb.activeSheet;
    s.range('A1').values = [['Item', 'Qty', 'Price', 'Total'], ['Pens', 4, 1.2], ['Paper', 2, 5.5]];
    s.range('D2:D3').formulas = '=B2*C2';
    s.range('A4').values = 'Sum';
    s.range('D4').formulas = '=SUM(D2:D3)';
    s.range('A1:D1').style = { bold: true };
    (window as unknown as { wb: SheetsWorkbook }).wb = wb; // for experimenting in the browser console
    this.ready.set(true);
    this.status.set('8sheets ready. Edit the cells, open a file or save.');
  }

  changed(e: SheetEventPayload) {
    this.status.set(`${e['count']} cells changed`);
  }

  failed(err: unknown) {
    this.status.set(`Error: ${err instanceof Error ? err.message : String(err)}`);
  }

  async open(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    this.status.set(`Opening ${file.name}…`);
    try {
      await this.sheet.openFile(file); // read in a Web Worker; rejects if it can't be opened
      this.fileName = file.name.replace(/\.[^.]+$/, '') + '.xlsx';
      this.status.set(`Opened ${file.name}.`);
    } catch (err) {
      this.status.set(`Could not open ${file.name}: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      input.value = '';
    }
  }

  async save() {
    const blob = (await this.sheet.saveXlsx()) as Blob; // without a sink it returns a Blob
    const url = URL.createObjectURL(blob);
    Object.assign(document.createElement('a'), { href: url, download: this.fileName }).click();
    URL.revokeObjectURL(url);
    this.status.set(`Saved ${this.fileName} (${blob.size.toLocaleString()} bytes).`);
  }
}
