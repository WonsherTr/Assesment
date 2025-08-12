// server/seeders/load_invoices.js
import fs from 'fs';
import csv from 'csv-parser';
import { pool } from '../connection.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataPath = path.join(__dirname, '..', 'data', '03-invoices.csv');

const parseNull = (v) => (v && String(v).trim() !== '' ? v : null);

export async function loadInvoicesToDataBase() {
  return new Promise((resolve, reject) => {
    let total = 0, inserted = 0, skipped = 0;

    fs.createReadStream(dataPath)
      .pipe(csv())
      .on('data', async (row) => {
        total++;

        const invoice_num     = parseNull(row.invoice_num ?? row.invoice_number);
        const id_transaction  = parseNull(row.id_transaction ?? row.txn_id);
        const period_time     = parseNull(row.period_time ?? row.billing_period); // YYYY-MM
        const payed_amount    = Number(row.payed_amount ?? row.paid_amount ?? 0);
        const invoiced_amount = Number(row.invoiced_amount ?? row.billed_amount ?? 0);
        const platform        = parseNull(row.platform); // Nequi | Daviplata

        if (!invoice_num || !id_transaction) { skipped++; return; }

        try {
          await pool.execute(
            `INSERT INTO invoices (invoice_num, id_transaction, period_time, payed_amount, invoiced_amount, platform)
            VALUES (?,?,?,?,?,?)`,
            [invoice_num, id_transaction, period_time, payed_amount, invoiced_amount, platform]
          );
          inserted++;
        } catch (e) {
          // Duplicados o FKs ausentes (si no existe transacción)
          if (e.code === 'ER_DUP_ENTRY' || e.code === 'ER_NO_REFERENCED_ROW_2') {
            skipped++;
          } else {
            throw e;
          }
        }
      })
      .on('end', () => {
        console.log(`Invoices -> total:${total} inserted:${inserted} skipped:${skipped}`);
        resolve();
      })
      .on('error', reject);
  });
}
