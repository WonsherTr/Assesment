import { api } from './services/api.js';

/* ------- NAV ------- */
const views = {
  clients: document.getElementById('view-clients'),
  transactions: document.getElementById('view-transactions'),
  invoices: document.getElementById('view-invoices'),
  reports: document.getElementById('view-reports'),
};
document.querySelectorAll('nav button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    const v = views[btn.dataset.view];
    if (v) { v.classList.add('active'); btn.classList.add('active'); }
  });
});

/* ===== CLIENTS ===== */
const clientsBody = document.querySelector('#clients-table tbody');
const clientForm = document.getElementById('client-form');
const clientMsg = document.getElementById('client-form-msg');

async function loadClients() {
  clientsBody.innerHTML = '<tr><td colspan="7">Loading...</td></tr>';
  try {
    const rows = await api.get('/clients'); // <-- ajusta si tu ruta es otra
    clientsBody.innerHTML = rows.map(c => `
      <tr>
        <td>${c.id}</td>
        <td>${c.full_name}</td>
        <td>${c.identification}</td>
        <td>${c.house_address ?? ''}</td>
        <td>${c.phone ?? ''}</td>
        <td>${c.email ?? ''}</td>
        <td><button class="btn-del-client" data-id="${c.id}">Delete</button></td>
      </tr>
    `).join('');
  } catch (e) {
    clientsBody.innerHTML = `<tr><td colspan="7">Error: ${e.message}</td></tr>`;
  }
}

clientForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  clientMsg.textContent = 'Saving...';
  const data = Object.fromEntries(new FormData(clientForm).entries());
  const payload = {
    full_name: data.full_name,
    identification: data.identification,
    house_address: data.house_address || null,
    phone: data.phone || null,
    email: data.email || null
  };
  try {
    await api.post('/clients', payload);
    clientForm.reset();
    clientMsg.textContent = 'Created!';
    await loadClients();
  } catch (e) {
    clientMsg.textContent = `Error: ${e.message}`;
  } finally {
    setTimeout(()=>clientMsg.textContent='', 2000);
  }
});

document.addEventListener('click', async (e) => {
  if (e.target.classList.contains('btn-del-client')) {
    const id = e.target.dataset.id;
    if (!confirm(`Delete client ${id}?`)) return;
    try { await api.del(`/clients/${id}`); await loadClients(); }
    catch (err) { alert(err.message); }
  }
});

/* ===== TRANSACTIONS ===== */
const txBody = document.querySelector('#tx-table tbody');
const txForm = document.getElementById('tx-form');
const txMsg = document.getElementById('tx-form-msg');

async function loadTransactions() {
  txBody.innerHTML = '<tr><td colspan="7">Loading...</td></tr>';
  try {
    const rows = await api.get('/transactions');
    txBody.innerHTML = rows.map(t => `
      <tr>
        <td>${t.id}</td>
        <td>${t.id_client}</td>
        <td>${t.amount}</td>
        <td>${t.trans_status}</td>
        <td>${t.trans_type}</td>
        <td>${t.date_time}</td>
        <td><button class="btn-del-tx" data-id="${t.id}">Delete</button></td>
      </tr>
    `).join('');
  } catch (e) {
    txBody.innerHTML = `<tr><td colspan="7">Error: ${e.message}</td></tr>`;
  }
}

txForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  txMsg.textContent = 'Saving...';
  const d = Object.fromEntries(new FormData(txForm).entries());
  // date_time del input datetime-local -> "YYYY-MM-DDTHH:mm" => MySQL "YYYY-MM-DD HH:mm:00"
  const dateTime = d.date_time.replace('T',':') + ':00';
  const payload = {
    id: d.id,
    id_client: Number(d.id_client),
    amount: Number(d.amount),
    trans_status: d.trans_status,
    trans_type: d.trans_type || 'invoice payment',
    date_time: dateTime
  };
  try {
    await api.post('/transactions', payload);
    txForm.reset();
    txMsg.textContent = 'Created!';
    await loadTransactions();
  } catch (e) {
    txMsg.textContent = `Error: ${e.message}`;
  } finally {
    setTimeout(()=>txMsg.textContent='', 2000);
  }
});

document.addEventLi
