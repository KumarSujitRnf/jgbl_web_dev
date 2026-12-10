import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';

const CSV_PATH = '/Users/JGBLU/Library/CloudStorage/GoogleDrive-christian@jaxonglobal.com/My Drive/JGBL Antigravity Lab/JaxonGlobal SaaS/LinkedIn Campaign/ghl_apex_operator_30day.csv';
const OUTPUT_CSV_PATH = '/Users/JGBLU/Library/CloudStorage/GoogleDrive-christian@jaxonglobal.com/My Drive/JGBL Antigravity Lab/JaxonGlobal SaaS/LinkedIn Campaign/ghl_apex_operator_30day_updated.csv';

function main() {
  const fileContent = fs.readFileSync(CSV_PATH, 'utf-8');
  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
  });

  const updatedRecords = records.map((record: any, index: number) => {
    // Each post corresponds to an index (0-28)
    const filename = `post_${index}_dalle.png`;
    // We'll use a placeholder that clearly indicates these need to be replaced with real URLs
    // Or we provide the local filename if the user's "native media" script uses it.
    record.imageUrls = `[UPLOAD_TO_GHL_AND_REPLACE]_${filename}`;
    return record;
  });

  const output = stringify(updatedRecords, { header: true });
  fs.writeFileSync(OUTPUT_CSV_PATH, output);
  console.log(`Updated CSV saved to ${OUTPUT_CSV_PATH}`);
}

main();
