-- PostgreSQL schema for EMS backend

CREATE TABLE IF NOT EXISTS employees (
  id BIGSERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20),
  department VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  salary NUMERIC(12, 2) NOT NULL CHECK (salary >= 0),
  hire_date DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'hr')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Sample admin user insert
-- Replace the password hash with a real bcrypt hash generated in your app.
INSERT INTO users (username, password_hash, role)
VALUES ('admin', '$2b$10$REPLACE_WITH_REAL_BCRYPT_HASH_VALUE', 'admin');
