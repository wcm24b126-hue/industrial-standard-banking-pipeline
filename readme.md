# 🏦 BankDB — SQL Server Banking System

> A complete relational banking database built on Microsoft SQL Server Express,
> covering database design, stored procedures, triggers, security, and backup strategy.

---

## 📋 Project Overview

| Item | Detail |
|---|---|
| **Project Name** | BankDB — Banking Management System |
| **Database Engine** | Microsoft SQL Server 2017 Express (MSSQL17.SQLEXPRESS04) |
| **Recovery Model** | FULL |
| **Platform** | Windows / SSMS |
| **Purpose** | Academic assignment — Database Administration (UNIVOTEC) |

---

## 🗂️ Table of Contents

1. [Database Architecture](#database-architecture)
2. [How We Built It — Step by Step](#how-we-built-it)
3. [Tables](#tables)
4. [Stored Procedures](#stored-procedures)
5. [Triggers & Audit Logging](#triggers--audit-logging)
6. [Views](#views)
7. [Security & User Roles](#security--user-roles)
8. [Backup & Recovery Strategy](#backup--recovery-strategy)
9. [Known Issues & Fixes Applied](#known-issues--fixes-applied)
10. [What to Do Next — Frontend & Beyond](#what-to-do-next)

---

## Database Architecture

```
BankDB
├── Tables
│   ├── Customers        → Bank customers personal info
│   ├── Accounts         → Customer bank accounts (Savings/Current/Fixed)
│   ├── Transactions     → All deposits, withdrawals, transfers
│   ├── Employees        → Bank staff (Manager, Teller, DBA)
│   ├── Loans            → Customer loan records
│   └── AuditLog         → Auto-generated change history
│
├── Stored Procedures
│   ├── sp_Deposit       → Deposit money into an account
│   ├── sp_Withdraw      → Withdraw money from an account
│   └── sp_Transfer      → Transfer between two accounts
│
├── Triggers
│   ├── trg_Customers_Audit     → Logs INSERT/UPDATE/DELETE on Customers
│   ├── trg_Accounts_Audit      → Logs INSERT/UPDATE/DELETE on Accounts
│   ├── trg_Transactions_Audit  → Logs all new Transactions
│   └── trg_Loans_Audit         → Logs INSERT/UPDATE/DELETE on Loans
│
├── Views
│   ├── v_CustomerStatements    → Full transaction history per customer
│   └── v_BankLiquidity         → Total deposits grouped by account type
│
├── Indexes (6)
│   └── On NIC, Email, AccountNumber, CustomerID, AccountID, TransactionDate
│
└── Users & Roles
    ├── BankManager  → Full access (SELECT/INSERT/UPDATE/DELETE)
    ├── BankTeller   → Limited (read accounts/customers, insert transactions)
    └── BankAuditor  → Read-only (customers, accounts, transactions, auditlog)
```

---

## How We Built It

### Step 1 — Created the Database
- Created `BankDB` on SQL Server Express with 100MB initial size
- Set Recovery Model to **FULL** to enable transaction log backups

### Step 2 — Designed All Tables
- Designed 6 tables with proper data types, constraints, and foreign keys
- Added `CHECK` constraints (e.g. Balance >= 0, valid AccountType values)
- Used `IDENTITY(1,1)` for all primary keys (auto-increment)

### Step 3 — Created Indexes
- Added 6 indexes on frequently queried columns to improve performance
- Example: `IX_Customers_NIC`, `IX_Transactions_Date`

### Step 4 — Inserted Sample Data
- 4 Customers (Colombo, Kandy, Galle, Negombo)
- 4 Accounts (Savings, Current, Fixed types)
- 4 Transactions (Deposit, Withdraw, Transfer)
- 3 Employees (Manager, Teller, DBA)
- 3 Loans (Personal, Home, Vehicle)

### Step 5 — Created Stored Procedures
- `sp_Deposit`, `sp_Withdraw`, `sp_Transfer` — all wrapped in
  `BEGIN TRANSACTION / TRY / CATCH / ROLLBACK` for data safety

### Step 6 — Set Up Security
- Created 3 SQL Logins with strong passwords
- Granted role-appropriate permissions to each user

### Step 7 — Tested Everything
- Ran all 3 stored procedures
- Verified balances and transaction history with SELECT queries

### Step 8 — Backup Strategy
- Full backup → `C:\BankBackup\Full\`
- Differential backup → `C:\BankBackup\Differential\`
- Log backup (every 30 min) → `C:\BankBackup\Logs\`
- Restore tested on `BankDB_Test` successfully

### Step 9 — Added Triggers (Audit Logging)
- 4 triggers created to automatically log all data changes into `AuditLog`
- Captures: who changed it, what changed, old value, new value, timestamp

### Step 10 — Added Views
- `v_CustomerStatements` — useful for customer-facing bank statements
- `v_BankLiquidity` — useful for management reporting

---

## Tables

### Customers
| Column | Type | Notes |
|---|---|---|
| CustomerID | INT IDENTITY | Primary Key |
| FirstName, LastName | NVARCHAR(50) | Required |
| NIC | NVARCHAR(12) | Unique |
| DateOfBirth | DATE | Required |
| Email | NVARCHAR(100) | Unique |
| Phone | NVARCHAR(15) | Required |
| Address, City | NVARCHAR | Required |
| CreatedDate | DATETIME | Default GETDATE() |
| IsActive | BIT | Default 1 |

### Accounts
| Column | Type | Notes |
|---|---|---|
| AccountID | INT IDENTITY | Primary Key |
| AccountNumber | NVARCHAR(20) | Unique |
| CustomerID | INT | FK → Customers |
| AccountType | NVARCHAR(20) | Savings / Current / Fixed |
| Balance | DECIMAL(18,2) | CHECK >= 0 |
| InterestRate | DECIMAL(5,2) | Default 0 |
| Status | NVARCHAR(10) | Active / Inactive |

### Transactions
| Column | Type | Notes |
|---|---|---|
| TransactionID | INT IDENTITY | Primary Key |
| AccountID | INT | FK → Accounts |
| TransactionType | NVARCHAR(20) | Deposit / Withdraw / Transfer |
| Amount | DECIMAL(18,2) | CHECK > 0 |
| BalanceBefore | DECIMAL(18,2) | Snapshot before |
| BalanceAfter | DECIMAL(18,2) | Snapshot after |
| ReferenceNo | NVARCHAR(50) | Unique per transaction |

### Loans
| Column | Type | Notes |
|---|---|---|
| LoanID | INT IDENTITY | Primary Key |
| CustomerID | INT | FK → Customers |
| LoanType | NVARCHAR(50) | Personal / Home / Vehicle |
| LoanAmount | DECIMAL(18,2) | |
| InterestRate | DECIMAL(5,2) | |
| StartDate / EndDate | DATE | CHK: EndDate > StartDate |
| MonthlyPayment | DECIMAL(18,2) | |
| Status | NVARCHAR(20) | Active / Closed |

---

## Stored Procedures

### sp_Deposit
```sql
EXEC sp_Deposit 'ACC-001-2024', 10000.00, 'Cash Deposit';
```
- Validates account is Active
- Updates balance
- Inserts transaction record with unique ReferenceNo
- Full transaction rollback on error

### sp_Withdraw
```sql
EXEC sp_Withdraw 'ACC-001-2024', 5000.00, 'ATM Withdrawal';
```
- Checks sufficient balance before withdrawing
- Same safety pattern as sp_Deposit

### sp_Transfer
```sql
EXEC sp_Transfer 'ACC-001-2024', 'ACC-002-2024', 2000.00, 'Online Transfer';
```
- Validates both accounts exist and are Active
- Checks same-account transfer (blocked)
- Creates two transaction records (OUT + IN)

---

## Triggers & Audit Logging

All triggers write to the `AuditLog` table automatically:

| Trigger | Table | Events |
|---|---|---|
| trg_Customers_Audit | Customers | INSERT, UPDATE, DELETE |
| trg_Accounts_Audit | Accounts | INSERT, UPDATE, DELETE |
| trg_Transactions_Audit | Transactions | INSERT |
| trg_Loans_Audit | Loans | INSERT, UPDATE, DELETE |

**Example AuditLog entry after a deposit:**
```
TableName   : Transactions
Action      : INSERT
RecordID    : 5
ChangedBy   : DESKTOP-2KD4T5U\User
ChangedDate : 2026-04-03 11:39:27
NewValue    : Type: Deposit | Amount: 10000 | Before: 50000 | After: 60000
```

---

## Views

```sql
-- Customer bank statement
SELECT * FROM v_CustomerStatements
WHERE AccountNumber = 'ACC-001-2024';

-- Bank liquidity report
SELECT * FROM v_BankLiquidity;
```

---

## Security & User Roles

| User | Password | Permissions |
|---|---|---|
| BankManager | Manager@123! | Full CRUD on all tables |
| BankTeller | Teller@123! | Read customers/accounts, insert transactions |
| BankAuditor | Auditor@123! | Read-only on all tables + AuditLog |

---

## Backup & Recovery Strategy

| Backup Type | Location | When |
|---|---|---|
| Full Backup | `C:\BankBackup\Full\` | Once (baseline) |
| Differential | `C:\BankBackup\Differential\` | Daily |
| Log Backup | `C:\BankBackup\Logs\` | Every 30 minutes |

Restore was tested successfully to `BankDB_Test` using:
1. Restore Full Backup (NORECOVERY)
2. Restore Log Backup (NORECOVERY)
3. Bring database ONLINE (RECOVERY)

---

## Known Issues & Fixes Applied

| Issue | Fix Applied |
|---|---|
| COMPRESSION not supported on Express Edition | Removed COMPRESSION keyword |
| Duplicate ReferenceNo on same-day transactions | Added time (HH:MM:SS) to RefNo generation |
| sp_Transfer allowed same-account transfers | Added `@FromAccount = @ToAccount` check |
| Loans table had no date validation | Added `CHK_LoanDates CHECK (EndDate > StartDate)` |
| Duplicate trigger `trg_AuditAccountChanges` | Dropped duplicate, kept `trg_Accounts_Audit` |
| BankManager had no AuditLog access | Added `GRANT SELECT, INSERT ON AuditLog TO BankManager` |

---

## What to Do Next

### 🖥️ Phase 1 — Build a Frontend (Web Application)

The recommended stack to connect to this SQL Server database:

```
Frontend  →  React.js (UI)
Backend   →  Node.js + Express.js (API)
Database  →  SQL Server (BankDB) via mssql npm package
```

**Folder Structure:**
```
bank-app/
├── frontend/          ← React.js
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Customers.jsx
│   │   │   ├── Accounts.jsx
│   │   │   ├── Transactions.jsx
│   │   │   └── Loans.jsx
│   │   └── App.jsx
│   └── package.json
│
└── backend/           ← Node.js + Express
    ├── routes/
    │   ├── customers.js
    │   ├── accounts.js
    │   ├── transactions.js
    │   └── loans.js
    ├── db.js          ← SQL Server connection
    └── server.js
```

**Backend connection example (db.js):**
```javascript
const sql = require('mssql');

const config = {
  user: 'BankManager',
  password: 'Manager@123!',
  server: 'localhost\\SQLEXPRESS04',
  database: 'BankDB',
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};

module.exports = sql;
```

**API endpoint example (deposit route):**
```javascript
app.post('/api/deposit', async (req, res) => {
  const { accountNumber, amount, description } = req.body;
  await sql.query`EXEC sp_Deposit ${accountNumber}, ${amount}, ${description}`;
  res.json({ success: true });
});
```

---

### 📱 Phase 2 — Mobile App (Optional)

Use **React Native** (same JavaScript skills) to build a mobile banking app that connects to the same backend API.

---

### 🔐 Phase 3 — Authentication Layer

Add JWT-based login so users must authenticate before accessing the API:
- BankManager logs in → gets Manager token → full access
- BankTeller logs in → gets Teller token → limited access
- BankAuditor logs in → gets Auditor token → read-only access

---

### 📊 Phase 4 — Reporting Dashboard

Add a dashboard with:
- Total deposits by account type (from `v_BankLiquidity`)
- Recent transactions table (from `v_CustomerStatements`)
- Loan status overview
- Charts using Chart.js or Recharts

---

### ⚙️ Phase 5 — Additional Database Features

| Feature | How |
|---|---|
| Interest Calculation | New stored procedure `sp_ApplyInterest` |
| Loan Repayment Tracking | New table `LoanPayments` + procedure `sp_LoanPayment` |
| Account Statements (PDF) | Generate from `v_CustomerStatements` via backend |
| Email Notifications | Node.js nodemailer on transaction trigger |
| Scheduled Backups | SQL Server Agent Job (requires Standard/Developer edition) |

---

### 🚀 Suggested Learning Path

```
1. SQL Server (Done ✅)
      ↓
2. Node.js + Express (REST API)
      ↓
3. React.js (Frontend UI)
      ↓
4. Connect Frontend → API → BankDB
      ↓
5. Deploy on Azure / AWS / Local IIS
```

---

## File Reference

| File | Purpose |
|---|---|
| `bank_setup.sql` | Full database creation script |
| `bank_procedures.sql` | Stored procedures |
| `bank_triggers.sql` | All 4 audit triggers |
| `bank_views.sql` | Views |
| `bank_backup.sql` | Backup & restore scripts |
| `bank_fixes.sql` | All bug fixes applied |

---

## Author Notes

This project was built incrementally — starting from database design, moving through
stored procedures, security, triggers, and backup strategy. Each step was tested in
SSMS before moving to the next. All fixes were documented and applied as ALTER
statements rather than rebuilding from scratch, which reflects real-world DBA practice.

---

*Built with Microsoft SQL Server 2017 Express — UNIVOTEC Database Administration Assignment*
# industrial-standard-banking-pipeline
# industrial-standard-banking-pipeline
# industrial-standard-banking-pipeline
