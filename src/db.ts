import { DatabaseSync } from "node:sqlite";

// In-memory database, seeded on startup.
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
    role TEXT NOT NULL
  );
  INSERT INTO products (name, price, hidden) VALUES
    ('Rubber Duck', 4.5, 0),
    ('Coffee Mug', 12, 0),
    ('Sticker Pack', 3, 0),
    ('Internal Prototype', 999, 1);
  INSERT INTO users (email, role) VALUES
    ('alice@leaky.shop', 'admin'),
    ('bob@leaky.shop', 'customer');
`);
