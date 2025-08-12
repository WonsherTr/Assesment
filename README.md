# Assessment API & Dashboard

Full-stack project for managing **Clients**, **Transactions**, and **Invoices**.  
It includes:
- **MySQL** database (DDL, relations, constraints).
- **CSV bulk loading** into staging and normalized tables.
- **REST API** with CRUD and reports.
- **Frontend dashboard** consuming the API.
- **Postman collection** for testing.

---

## Project Structure

```
ASSESSMENT_API/
├── DB/
│   ├── db.sql                  # DDL - create schema and tables
│   └── RelationalModel.mmd     # Mermaid ER diagram
├── docs/
│   ├── pdf/                    # PDF with instructions
│   └── postman/                # Postman collection
├── frontend/
│   ├── index.html
│   ├── main.js
│   ├── styles.css
│   └── services/api.js
├── server/
│   ├── controllers/            # CRUD & report endpoints
│   ├── data/                   # CSV files
│   ├── seeders/                # CSV loader scripts
│   ├── index.js                # Express entrypoint
│   └── .env                     # Environment variables
└── README.md
```

---

## Requirements

- **MySQL** ≥ 8.0  
- **Node.js** ≥ 18.x  
- **npm** ≥ 8.x  

---

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-user/assessment_api.git
   cd assessment_api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure `.env`**
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=Assesment
   ```

4. **Create database & tables**
   ```bash
   mysql -u root -p < DB/db.sql
   ```

5. **Load CSV data**
   ```bash
   npm run seed
   ```
   This runs the seeder scripts in `/server/seeders` to insert CSV data into MySQL.

---

## Run the API

```bash
npm start
```
API runs on `http://localhost:3000`

---

## Run the Frontend

If you’re using **Vite**:
```bash
cd frontend
npm install
npm run dev
```
Open the URL shown in the terminal (usually `http://localhost:5173`).

---

## API Endpoints

### Clients
- `GET /clients`
- `POST /clients`
- `PUT /clients/:id`
- `DELETE /clients/:id`

### Reports
- `GET /reports/total-paid-by-customer`
- `GET /reports/pending-invoices`
- `GET /reports/transactions-by-platform/:platform`

---

##  Database Model

```mermaid
erDiagram
    clients {
        int id PK
        varchar full_name
        varchar identification
        varchar house_address
        varchar phone
        varchar email
    }

    transactions {
        varchar id PK
        int id_client FK
        float amount
        enum trans_status
        enum trans_type
        datetime date_time
    }

    invoices {
        varchar invoice_num PK
        varchar id_transaction FK
        char period_time
        float payed_amount
        float invoiced_amount
        enum platform
    }

    staging_raw {
        -- columns depending on raw CSV --
    }

    clients ||--o{ transactions : "has"
    transactions ||--o{ invoices : "has"
```

---

##  Testing with Postman

1. Import the file in `/docs/postman/Assessment.postman_collection.json`.
2. Run requests for:
   - CRUD Clients
   - Report endpoints
3. Check that the responses match expected data from the CSV.

---



## Deliverables

- **DB scripts** (`db.sql`, `load_data.sql`)
- **CSV files** (`01-clients.csv`, `02-transactions.csv`, `03-invoices.csv`)
- **Seeder scripts**
- **REST API**
- **Frontend dashboard**
- **Postman collection**
- **README.md**


---

## Author

*Carlos Barraza Polo*  
*barrazapolo6@gmail.com*
*Macondo*
