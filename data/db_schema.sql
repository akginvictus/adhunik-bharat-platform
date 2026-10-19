-- =========================================================================
-- ADHUNIK BHARAT PARTY · SOVEREIGN DATA INFRASTRUCTURE SCHEMA
-- STATUTORY COMPLIANCE: Digital Personal Data Protection (DPDP) Act 2023
-- NPCI UPI Unified Interface & RBI Master Directions on Credit Cards
-- =========================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. USERS & CITIZEN ELECTORS TABLE
CREATE TABLE IF NOT EXISTS citizens (
    citizen_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    elector_id VARCHAR(32) UNIQUE NOT NULL,
    aadhaar_hash VARCHAR(128) NOT NULL, -- Salted SHA-256 (Never raw Aadhaar per UIDAI circular)
    aadhaar_masked VARCHAR(16) NOT NULL,
    full_name VARCHAR(128) NOT NULL,
    full_name_hindi VARCHAR(128),
    mobile VARCHAR(16) UNIQUE NOT NULL,
    primary_vpa VARCHAR(64) UNIQUE NOT NULL,
    constituency VARCHAR(128) NOT NULL,
    state VARCHAR(64) NOT NULL,
    civic_tier VARCHAR(32) DEFAULT 'Tier 1 Citizen Rep',
    is_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. LINKED BANK ACCOUNTS (UPI CORE BANKING SERVICE)
CREATE TABLE IF NOT EXISTS linked_bank_accounts (
    bank_account_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    citizen_id UUID REFERENCES citizens(citizen_id) ON DELETE CASCADE,
    bank_name VARCHAR(128) NOT NULL,
    branch_name VARCHAR(128),
    masked_account_number VARCHAR(16) NOT NULL,
    encrypted_account_number TEXT NOT NULL,
    ifsc_code VARCHAR(16) NOT NULL,
    account_type VARCHAR(32) DEFAULT 'Savings',
    balance DECIMAL(15, 2) NOT NULL DEFAULT 0.00,
    is_primary BOOLEAN DEFAULT FALSE,
    upi_pin_hash VARCHAR(128) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. DOUBLE-ENTRY UPI TRANSACTIONS LEDGER (NPCI COMPLIANT)
CREATE TABLE IF NOT EXISTS upi_transactions (
    transaction_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    utr_number VARCHAR(12) UNIQUE NOT NULL, -- 12-digit standard NPCI UTR
    idempotency_key VARCHAR(64) UNIQUE NOT NULL,
    payer_citizen_id UUID REFERENCES citizens(citizen_id),
    payer_vpa VARCHAR(64) NOT NULL,
    payer_bank_account_id UUID REFERENCES linked_bank_accounts(bank_account_id),
    payee_vpa VARCHAR(64) NOT NULL,
    payee_name VARCHAR(128) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL CHECK (amount > 0),
    fee DECIMAL(10, 2) DEFAULT 0.00, -- Zero fee on JanVaani Sovereign Platform
    category VARCHAR(64) NOT NULL, -- 'PeerTransfer', 'KisanProduce', 'UtilityBill', 'CreditCardBill'
    note TEXT,
    status VARCHAR(24) NOT NULL DEFAULT 'PENDING', -- 'PENDING', 'SUCCESS', 'FAILED', 'REVERSED'
    response_code VARCHAR(8) DEFAULT '00', -- NPCI 00 = Success
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX IF NOT EXISTS idx_upi_utr ON upi_transactions(utr_number);
CREATE INDEX IF NOT EXISTS idx_upi_payer_vpa ON upi_transactions(payer_vpa);
CREATE INDEX IF NOT EXISTS idx_upi_payee_vpa ON upi_transactions(payee_vpa);
CREATE INDEX IF NOT EXISTS idx_upi_timestamp ON upi_transactions(timestamp DESC);

-- 5. SOVEREIGN RUPAY PLATINUM CREDIT CARDS
CREATE TABLE IF NOT EXISTS credit_cards (
    card_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    citizen_id UUID REFERENCES citizens(citizen_id) ON DELETE CASCADE,
    card_tier VARCHAR(64) DEFAULT 'Adhunik Bharat Sovereign RuPay Platinum',
    masked_card_number VARCHAR(19) NOT NULL,
    tokenized_card_number TEXT NOT NULL, -- RBI Mandated Network Tokenization
    expiry_month_year VARCHAR(7) NOT NULL, -- MM/YY
    encrypted_cvv TEXT NOT NULL,
    total_credit_limit DECIMAL(15, 2) NOT NULL DEFAULT 300000.00,
    available_credit_limit DECIMAL(15, 2) NOT NULL DEFAULT 245000.00,
    current_outstanding DECIMAL(15, 2) NOT NULL DEFAULT 12450.00,
    reward_points INT NOT NULL DEFAULT 4850,
    is_locked BOOLEAN DEFAULT FALSE,
    online_enabled BOOLEAN DEFAULT TRUE,
    contactless_enabled BOOLEAN DEFAULT TRUE,
    international_enabled BOOLEAN DEFAULT FALSE,
    monthly_limit DECIMAL(15, 2) DEFAULT 100000.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. CREDIT CARD STATEMENTS & BILLS
CREATE TABLE IF NOT EXISTS credit_card_statements (
    statement_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    card_id UUID REFERENCES credit_cards(card_id) ON DELETE CASCADE,
    billing_cycle_month VARCHAR(32) NOT NULL,
    billed_amount DECIMAL(15, 2) NOT NULL,
    minimum_amount_due DECIMAL(15, 2) NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR(24) DEFAULT 'Due', -- 'Due', 'Paid in Full', 'Partially Paid'
    paid_at TIMESTAMP WITH TIME ZONE,
    utr_reference VARCHAR(12)
);

-- 7. RECHARGES & UTILITY BILL PAYMENTS (BHARAT BILLPAY BBPS INTEGRATION)
CREATE TABLE IF NOT EXISTS bill_payments (
    bill_payment_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    citizen_id UUID REFERENCES citizens(citizen_id),
    service_type VARCHAR(64) NOT NULL, -- 'Mobile Prepaid', 'Electricity', 'FASTag', 'LPG'
    biller_id VARCHAR(64) NOT NULL,
    biller_name VARCHAR(128) NOT NULL,
    consumer_identifier VARCHAR(64) NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    utr_number VARCHAR(12) NOT NULL,
    receipt_reference VARCHAR(32) UNIQUE NOT NULL,
    payment_status VARCHAR(24) DEFAULT 'SUCCESS',
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. 11 PILLARS POLICY OPINIONS & REFERENDUMS
CREATE TABLE IF NOT EXISTS policy_opinions (
    opinion_id VARCHAR(32) PRIMARY KEY,
    pillar_number INT CHECK (pillar_number BETWEEN 1 AND 11),
    pillar_name VARCHAR(128) NOT NULL,
    category VARCHAR(64) NOT NULL,
    priority_rating INT CHECK (priority_rating BETWEEN 1 AND 5),
    idea_text TEXT NOT NULL,
    state VARCHAR(64),
    city VARCHAR(64),
    role VARCHAR(64),
    sentiment VARCHAR(32) DEFAULT 'constructive',
    status VARCHAR(32) DEFAULT 'reviewed',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. IMMUTABLE AUDIT TRAIL (DPDP ACT 2023 COMPLIANCE)
CREATE TABLE IF NOT EXISTS dpdp_audit_log (
    log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    actor_id VARCHAR(64) NOT NULL,
    action_type VARCHAR(64) NOT NULL,
    entity_type VARCHAR(64) NOT NULL,
    entity_id VARCHAR(64) NOT NULL,
    prev_hash VARCHAR(128),
    current_hash VARCHAR(128) NOT NULL,
    ip_address INET,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
