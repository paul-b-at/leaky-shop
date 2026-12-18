import { DatabaseSync } from "node:sqlite";

// In-memory database, seeded on startup.
// The accounts are synthetic demo data: their sign-in tokens are test fixtures, not secrets.
export const db = new DatabaseSync(":memory:");

db.exec(`
  CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    hidden INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    email TEXT NOT NULL,
    role TEXT NOT NULL,
    token TEXT
  );
  CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    item TEXT NOT NULL,
    total REAL NOT NULL,
    status TEXT NOT NULL
  );
  INSERT INTO products (name, price, hidden) VALUES
    ('Rubber Duck', 4.5, 0),
    ('Coffee Mug', 12, 0),
    ('Sticker Pack', 3, 0),
    ('Internal Prototype', 999, 1);
  INSERT INTO users (email, role, token) VALUES
    ('alice@leaky.shop', 'staff', 'demo-staff-alice'),
    ('bob@leaky.shop', 'customer', 'demo-customer-bob');
  INSERT INTO orders (user_id, item, total, status) VALUES
    (2, 'Rubber Duck', 9, 'shipped'),
    (2, 'Coffee Mug', 12, 'processing'),
    (1, 'Sticker Pack', 3, 'delivered');
`);
