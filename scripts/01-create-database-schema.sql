-- Creating database schema for psychological assessment SaaS platform

-- Tenants (Counseling Centers)
CREATE TABLE IF NOT EXISTS tenants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    subdomain VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true,
    subscription_plan VARCHAR(50) DEFAULT 'basic',
    settings JSONB DEFAULT '{}'
);

-- Counselors/Users within each tenant
CREATE TABLE IF NOT EXISTS counselors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'counselor', -- 'admin', 'counselor'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true,
    UNIQUE(tenant_id, email)
);

-- Clients (내담자)
CREATE TABLE IF NOT EXISTS clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    birth_date DATE,
    created_by UUID NOT NULL REFERENCES counselors(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true,
    notes TEXT
);

-- Assessment Types (검사 종류)
CREATE TABLE IF NOT EXISTS assessment_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL, -- 'depression', 'anxiety', 'satisfaction', 'relationship', 'ors'
    description TEXT,
    questions JSONB NOT NULL, -- Array of questions with options
    scoring_method JSONB, -- How to calculate scores
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true
);

-- Assessment Sets (검사 세트 구성)
CREATE TABLE IF NOT EXISTS assessment_sets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    counselor_id UUID NOT NULL REFERENCES counselors(id),
    name VARCHAR(255) NOT NULL,
    assessment_type_ids UUID[] NOT NULL, -- Array of assessment type IDs
    access_token VARCHAR(255) UNIQUE NOT NULL, -- For client access
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    status VARCHAR(50) DEFAULT 'pending' -- 'pending', 'in_progress', 'completed'
);

-- Assessment Results (검사 결과)
CREATE TABLE IF NOT EXISTS assessment_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    assessment_set_id UUID NOT NULL REFERENCES assessment_sets(id) ON DELETE CASCADE,
    assessment_type_id UUID NOT NULL REFERENCES assessment_types(id),
    client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    answers JSONB NOT NULL, -- Client's answers
    scores JSONB, -- Calculated scores
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Result Sharing Links (결과 공유 링크)
CREATE TABLE IF NOT EXISTS result_shares (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    assessment_result_id UUID NOT NULL REFERENCES assessment_results(id) ON DELETE CASCADE,
    client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    access_token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_clients_tenant_id ON clients(tenant_id);
CREATE INDEX IF NOT EXISTS idx_counselors_tenant_id ON counselors(tenant_id);
CREATE INDEX IF NOT EXISTS idx_assessment_sets_tenant_id ON assessment_sets(tenant_id);
CREATE INDEX IF NOT EXISTS idx_assessment_sets_client_id ON assessment_sets(client_id);
CREATE INDEX IF NOT EXISTS idx_assessment_results_tenant_id ON assessment_results(tenant_id);
CREATE INDEX IF NOT EXISTS idx_assessment_results_client_id ON assessment_results(client_id);
CREATE INDEX IF NOT EXISTS idx_result_shares_tenant_id ON result_shares(tenant_id);
