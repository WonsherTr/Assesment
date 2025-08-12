INSERT IGNORE INTO clients (full_name, identification, house_address, phone, email)
SELECT DISTINCT customer_name, identification, address, phone, email
FROM staging_raw;

-- Transactions
INSERT IGNORE INTO transactions (id, id_client, amount, trans_status, trans_type, date_time)
SELECT 
    sr.transaction_id,
    c.id,
    sr.transaction_amount,
    CASE
    WHEN LOWER(sr.transaction_status) = 'pendiente' THEN 'pending'
    WHEN LOWER(sr.transaction_status) = 'completada' THEN 'success'
    ELSE 'failed'
    END,
    'invoice payment',
    STR_TO_DATE(sr.transaction_datetime, '%Y-%m-%d %H:%i:%s')
FROM staging_raw sr
JOIN clients c ON c.identification = sr.identification;

-- Invoices
INSERT IGNORE INTO invoices (invoice_num, id_transaction, period_time, payed_amount, invoiced_amount, platform)
SELECT 
    sr.invoice_number,
    sr.transaction_id,
    sr.billing_period,
    sr.paid_amount,
    sr.invoiced_amount,
    CASE
    WHEN LOWER(sr.platform) = 'nequi' THEN 'Nequi'
    ELSE 'Daviplata'
    END
FROM staging_raw sr;