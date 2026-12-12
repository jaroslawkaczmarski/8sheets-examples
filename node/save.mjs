// Write a workbook to an .xlsx file. saveXlsx streams the file out in chunks through a sink
// (any object with an async write(bytes)), so a large workbook is never built in memory first.
import { createWriteStream } from 'node:fs';
import { once } from 'node:events';

export async function saveToFile(wb, path) {
  const file = createWriteStream(path);
  await wb.saveXlsx({
    async write(bytes) {
      if (!file.write(Buffer.from(bytes))) await once(file, 'drain'); // respect backpressure
    },
  });
  file.end();
  await once(file, 'finish');
}
