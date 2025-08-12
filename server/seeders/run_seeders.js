import { loadClientsToDataBase } from './load_clients.js';
import { loadTransactionsToDataBase } from './load_transactions.js';
import { loadInvoicesToDataBase } from './load_invoices.js';
import { pool } from '../connection.js';

(async () => {
console.log('Loading information to DataBase...');
try {
    console.time('seed:clients');   await loadClientsToDataBase();       console.timeEnd('seed:clients');
    console.time('seed:tx');        await loadTransactionsToDataBase();  console.timeEnd('seed:tx');
    console.time('seed:invoices');  await loadInvoicesToDataBase();      console.timeEnd('seed:invoices');

    console.log('✅ Data loaded successfully');
    process.exit(0);
} catch (error) {
    console.error('❌ Unexpected error:', error.message);
    process.exit(1);
} finally {
    try { await pool.end(); } catch {}
}
})();