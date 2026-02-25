-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Employees Table
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    role TEXT CHECK (role IN ('owner', 'manager', 'employee')),
    bio TEXT,
    avatar_url TEXT,
    specialization TEXT,
    hire_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT true,
    show_on_website BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Customers Table
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    gender TEXT CHECK (gender IN ('male', 'female')),
    notes TEXT,
    total_visits INT DEFAULT 0,
    total_spent DECIMAL(10,2) DEFAULT 0,
    last_visit_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Services Table
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    duration_minutes INT NOT NULL,
    category TEXT,
    is_active BOOLEAN DEFAULT true,
    show_on_website BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- Bookings Table
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id),
    employee_id UUID REFERENCES employees(id),
    service_id UUID REFERENCES services(id),
    booking_date DATE NOT NULL,
    booking_time TIME NOT NULL,
    status TEXT CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled', 'no-show')),
    price_at_booking DECIMAL(10,2) NOT NULL,
    notes TEXT,
    source TEXT DEFAULT 'website',
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- Available Slots Table
CREATE TABLE available_slots (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    day_of_week INT CHECK (day_of_week BETWEEN 0 AND 6),
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    slot_duration INT DEFAULT 30,
    is_active BOOLEAN DEFAULT true
);

-- Center Settings Table
CREATE TABLE center_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    tagline TEXT,
    phone TEXT NOT NULL,
    email TEXT,
    address TEXT,
    instagram_url TEXT,
    facebook_url TEXT,
    logo_url TEXT,
    booking_advance_days INT DEFAULT 30
);

-- Insert Default Settings
INSERT INTO center_settings (name, phone) VALUES ('مركز التجميل', '0000000000');

-- Row Level Security (RLS)
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE available_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE center_settings ENABLE ROW LEVEL SECURITY;

-- Policies

-- Employees: Public can read active employees
CREATE POLICY "read_active" ON employees FOR SELECT USING (is_active = true);
CREATE POLICY "admin_write" ON employees FOR ALL USING (
  EXISTS (SELECT 1 FROM employees WHERE user_id = auth.uid() AND role IN ('owner', 'manager'))
);

-- Customers: Admins can do all, employees can read
CREATE POLICY "admin_all_customers" ON customers FOR ALL USING (
  EXISTS (SELECT 1 FROM employees WHERE user_id = auth.uid() AND role IN ('owner', 'manager'))
);
CREATE POLICY "employee_read_customers" ON customers FOR SELECT USING (
  EXISTS (SELECT 1 FROM employees WHERE user_id = auth.uid() AND role = 'employee')
);

-- Services: Public can read active services
CREATE POLICY "read_active_services" ON services FOR SELECT USING (is_active = true);
CREATE POLICY "admin_write_services" ON services FOR ALL USING (
  EXISTS (SELECT 1 FROM employees WHERE user_id = auth.uid() AND role IN ('owner', 'manager'))
);

-- Bookings: Admins see all, Employees see own, Public can insert
CREATE POLICY "admin_all_bookings" ON bookings FOR ALL USING (
  EXISTS (SELECT 1 FROM employees WHERE user_id = auth.uid() AND role IN ('owner', 'manager'))
);
CREATE POLICY "employee_own_bookings" ON bookings FOR SELECT USING (
  employee_id = (SELECT id FROM employees WHERE user_id = auth.uid())
);
CREATE POLICY "employee_update_own_bookings" ON bookings FOR UPDATE USING (
  employee_id = (SELECT id FROM employees WHERE user_id = auth.uid())
);
CREATE POLICY "public_insert_bookings" ON bookings FOR INSERT WITH CHECK (true);

-- Available Slots: Public can read active slots
CREATE POLICY "read_active_slots" ON available_slots FOR SELECT USING (is_active = true);
CREATE POLICY "admin_write_slots" ON available_slots FOR ALL USING (
  EXISTS (SELECT 1 FROM employees WHERE user_id = auth.uid() AND role IN ('owner', 'manager'))
);

-- Center Settings: Public can read
CREATE POLICY "read_settings" ON center_settings FOR SELECT USING (true);
CREATE POLICY "admin_write_settings" ON center_settings FOR ALL USING (
  EXISTS (SELECT 1 FROM employees WHERE user_id = auth.uid() AND role IN ('owner', 'manager'))
);
