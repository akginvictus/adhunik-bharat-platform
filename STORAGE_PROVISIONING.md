# Adhunik Bharat Platform · Data Storage & Infrastructure Provisioning
**Statutory Compliance**: Digital Personal Data Protection (DPDP) Act 2023 · RBI Master Directions on PPIs & Credit Cards · NPCI UPI Protocol

---

## 1. Executive Summary: Where is All Data Stored?

The Adhunik Bharat Super-App and Fintech Ecosystem employs a **Two-Tier Sovereign Storage Architecture**:

1. **Current Tier (Active Embedded Storage - Zero Cost)**:
   - Stored locally in `/data/` on the server filesystem.
   - Fully ACID-safe JSON document stores with atomic write-renames (`fs.writeFileSync` with temp buffers).
   - Instant query execution, zero external dependency, and guaranteed **$0.00 / month** hosting cost.
   - Live audit export endpoint: `GET /api/pay/export-ledger` to download the entire cryptographic state at any second.

2. **Cloud Production Tier (Enterprise Scale - 1.4 Billion Citizens)**:
   - Relational, ACID-compliant PostgreSQL database matching the provided [`data/db_schema.sql`](file:///Users/abhismac/Desktop/Adhunik%20copy/data/db_schema.sql).
   - Redis cluster for sub-millisecond UPI idempotency locking.
   - S3-compatible object storage (AWS S3 or Cloudflare R2) for encrypted PDF transaction slips and monthly RuPay credit card statements.

---

## 2. Directory & Schema Breakdown

| Data Domain | Local File | Production SQL Table | Description |
| :--- | :--- | :--- | :--- |
| **UPI Core Accounts** | `data/upi_accounts.json` | `citizens`, `linked_bank_accounts` | User VPA (`arvind.sen@janpay`), linked banks (SBI, HDFC), account balances, encrypted UPI PIN hashes. |
| **RuPay Platinum Card** | `data/credit_cards.json` | `credit_cards`, `credit_card_statements` | Card limits (₹3 Lakh), available balance (₹2.45 Lakh), outstanding dues (₹12,450), statements, Rashtriya Seva Reward Points (4,850 Pts), lock status. |
| **UPI Ledger & UTRs** | `data/upi_transactions.json` | `upi_transactions` | Double-entry ledger with authentic 12-digit NPCI UTR numbers (`6291xxxxxxxx`), status, counterparty, and category. |
| **Recharges & Utilities** | `data/bills_recharges.json` | `bill_payments` | Mobile recharges (Jio, Airtel, Vi), electricity providers (Tata Power, BSES), FASTag, LPG gas bookings. |
| **11 Pillars Policy** | `data/opinions.json`, `data/polls.json` | `policy_opinions`, `pillar_polls` | Citizen policy ideas, ratings, and referendum votes across all **11 Pillars of Bharat**. |
| **Aadhaar Identity** | Server Session & Verified Cache | `citizens` (tokenized) | Masked Aadhaar (`XXXX XXXX 9482`), DigiLocker verification certificate, and civic elector credentials. |

---

## 3. Production Cloud Provisioning Blueprints

### Blueprint A: Zero-Cost Cloud Setup (Render.com + Neon PostgreSQL)
- **Database**: Free Managed PostgreSQL on Render or Neon (0.5 GB storage, up to 100 simultaneous connections).
- **Environment Variable**: `DATABASE_URL=postgres://user:password@ep-serverless.neon.tech/adhunik_db`
- **Setup Time**: 2 minutes. Free indefinitely.

### Blueprint B: AWS Free Tier (12 Months Free)
- **Compute**: AWS EC2 `t4g.small` (ARM-based Graviton2, lowest latency in `ap-south-1` Mumbai).
- **Database**: AWS RDS PostgreSQL `db.t4g.micro` (Single-AZ, 20 GB gp3 storage).
- **Object Storage**: AWS S3 Bucket (`adhunik-bharat-statements-mumbai`) with Server-Side AES-256 encryption.
- **Budget Alert**: Set an AWS CloudWatch billing alarm at **$0.01** to guarantee zero surprise charges.

---

## 4. DPDP Act 2023 & Security Controls
1. **No Raw Aadhaar Storage**: Strictly adheres to Section 8 of the Aadhaar Act; only salted SHA-256 hashes and masked formats (`XXXX XXXX 9482`) are persisted.
2. **Card Tokenization**: Credit card primary account numbers (PAN) are tokenized in compliance with RBI guidelines; the CVV is never stored after transaction settlement.
3. **Double-Entry Ledger Integrity**: Every debit from a linked bank account corresponds to a verifiable credit entry with a unique 12-digit UTR.
4. **Instant Export**: Administrators and citizens can download their complete financial audit log anytime via `http://localhost:8000/api/pay/export-ledger`.
