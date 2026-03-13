-- FastCart Supabase Schema
-- Run this in your Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  first_name TEXT, last_name TEXT,
  full_name TEXT GENERATED ALWAYS AS (first_name || ' ' || last_name) STORED,
  avatar_url TEXT, role TEXT DEFAULT 'admin' CHECK (role IN ('admin','staff')),
  phone TEXT, bio TEXT, location TEXT,
  language TEXT DEFAULT 'English', timezone TEXT DEFAULT 'GMT+00:00',
  created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL, slug TEXT NOT NULL UNIQUE, description TEXT,
  image_url TEXT, is_visible BOOLEAN DEFAULT TRUE,
  parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- PRODUCTS
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL, slug TEXT NOT NULL UNIQUE, description TEXT,
  price DECIMAL(10,2) NOT NULL DEFAULT 0, compare_price DECIMAL(10,2),
  inventory INTEGER NOT NULL DEFAULT 0, sku TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  images TEXT[] DEFAULT '{}', tags TEXT[] DEFAULT '{}',
  status TEXT DEFAULT 'active' CHECK (status IN ('active','draft','out_of_stock')),
  is_digital BOOLEAN DEFAULT FALSE, weight DECIMAL(8,2),
  seo_title TEXT, seo_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- CUSTOMERS
CREATE TABLE IF NOT EXISTS customers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE, first_name TEXT NOT NULL, last_name TEXT NOT NULL,
  full_name TEXT GENERATED ALWAYS AS (first_name || ' ' || last_name) STORED,
  phone TEXT, avatar_url TEXT, address TEXT, city TEXT, country TEXT, postal_code TEXT,
  tags TEXT[] DEFAULT '{}', notes TEXT,
  total_orders INTEGER DEFAULT 0, total_spent DECIMAL(10,2) DEFAULT 0,
  last_order_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ORDERS
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_number TEXT NOT NULL UNIQUE,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  payment_status TEXT DEFAULT 'Pending' CHECK (payment_status IN ('Paid','Pending','Refunded')),
  order_status TEXT DEFAULT 'Ready' CHECK (order_status IN ('Ready','Shipped','Received','Cancelled')),
  subtotal DECIMAL(10,2) NOT NULL DEFAULT 0, discount DECIMAL(10,2) DEFAULT 0,
  shipping DECIMAL(10,2) DEFAULT 0, total DECIMAL(10,2) NOT NULL DEFAULT 0,
  notes TEXT, coupon_id UUID,
  created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ORDER ITEMS
CREATE TABLE IF NOT EXISTS order_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL, quantity INTEGER NOT NULL DEFAULT 1,
  price DECIMAL(10,2) NOT NULL,
  total DECIMAL(10,2) GENERATED ALWAYS AS (quantity * price) STORED,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- COUPONS
CREATE TABLE IF NOT EXISTS coupons (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  type TEXT NOT NULL CHECK (type IN ('fixed','percentage','free_shipping','point')),
  value DECIMAL(10,2) NOT NULL DEFAULT 0,
  min_purchase DECIMAL(10,2), max_uses INTEGER, used_count INTEGER DEFAULT 0,
  starts_at TIMESTAMPTZ NOT NULL, expires_at TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'active' CHECK (status IN ('active','expired')),
  created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- CONVERSATIONS
CREATE TABLE IF NOT EXISTS conversations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  subject TEXT, last_message TEXT, last_message_at TIMESTAMPTZ,
  is_read BOOLEAN DEFAULT FALSE, created_at TIMESTAMPTZ DEFAULT NOW()
);

-- MESSAGES
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  sender_type TEXT CHECK (sender_type IN ('customer','admin')),
  sender_id UUID, content TEXT NOT NULL, is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ANALYTICS
CREATE TABLE IF NOT EXISTS analytics_daily (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  date DATE NOT NULL UNIQUE,
  revenue DECIMAL(10,2) DEFAULT 0, orders INTEGER DEFAULT 0,
  visits INTEGER DEFAULT 0, new_users INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL, message TEXT,
  type TEXT DEFAULT 'info' CHECK (type IN ('info','warning','success','error')),
  is_read BOOLEAN DEFAULT FALSE, created_at TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES
CREATE INDEX IF NOT EXISTS idx_products_category  ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_status    ON products(status);
CREATE INDEX IF NOT EXISTS idx_orders_customer    ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_created     ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order  ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_messages_conv      ON messages(conversation_id);

-- ROW LEVEL SECURITY
ALTER TABLE profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE products          ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories        ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers         ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders            ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items       ENABLE ROW LEVEL SECURITY;
ALTER TABLE coupons           ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations     ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages          ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_daily   ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications     ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_own"   ON profiles   FOR ALL USING (auth.uid() = id);
CREATE POLICY "auth_products"  ON products   FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "auth_categories"ON categories FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "auth_customers" ON customers  FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "auth_orders"    ON orders     FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "auth_items"     ON order_items FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "auth_coupons"   ON coupons    FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "auth_convs"     ON conversations FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "auth_messages"  ON messages   FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "auth_analytics" ON analytics_daily FOR ALL TO authenticated USING (TRUE);
CREATE POLICY "notifs_own"     ON notifications FOR ALL TO authenticated USING (auth.uid() = user_id);

-- TRIGGERS
CREATE OR REPLACE FUNCTION handle_new_user() RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, first_name, last_name, avatar_url)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'first_name',''), COALESCE(NEW.raw_user_meta_data->>'last_name',''), NEW.raw_user_meta_data->>'avatar_url');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

CREATE OR REPLACE FUNCTION update_updated_at() RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER products_updated_at   BEFORE UPDATE ON products   FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER customers_updated_at  BEFORE UPDATE ON customers  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER orders_updated_at     BEFORE UPDATE ON orders     FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE OR REPLACE FUNCTION update_coupon_status() RETURNS TRIGGER AS $$
BEGIN NEW.status = CASE WHEN NEW.expires_at < NOW() THEN 'expired' ELSE 'active' END; RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER coupons_status BEFORE INSERT OR UPDATE ON coupons FOR EACH ROW EXECUTE FUNCTION update_coupon_status();

-- SAMPLE DATA
INSERT INTO categories (name, slug, is_visible) VALUES
  ('Men Clothes','men-clothes',TRUE),('Women Clothes','women-clothes',TRUE),
  ('Accessories','accessories',TRUE),('Summer Clothes','summer-clothes',TRUE),
  ('Casual Clothes','casual-clothes',TRUE),('Hats','hats',TRUE)
ON CONFLICT DO NOTHING;

INSERT INTO products (name, slug, price, inventory, status) VALUES
  ('Men Grey Hoodie','men-grey-hoodie',49.90,86,'active'),
  ('Women Striped T-Shirt','women-striped-tshirt',34.90,98,'active'),
  ('Women White T-Shirt','women-white-tshirt',40.90,70,'active'),
  ('Men White T-Shirt','men-white-tshirt',49.90,32,'active'),
  ('Women Red T-Shirt','women-red-tshirt',34.90,12,'active'),
  ('Men Black Hoodie','men-black-hoodie',54.90,0,'out_of_stock')
ON CONFLICT DO NOTHING;
