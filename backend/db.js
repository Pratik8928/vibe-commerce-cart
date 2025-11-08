import Database from 'better-sqlite3';


const db = new Database('vibe.db');


// Create tables if not exist (mock single user id = 1)
db.exec(`
CREATE TABLE IF NOT EXISTS products (
id INTEGER PRIMARY KEY,
name TEXT NOT NULL,
price INTEGER NOT NULL, -- store cents
image TEXT
);


CREATE TABLE IF NOT EXISTS cart_items (
id INTEGER PRIMARY KEY,
user_id INTEGER NOT NULL,
product_id INTEGER NOT NULL,
qty INTEGER NOT NULL CHECK(qty > 0),
UNIQUE(user_id, product_id)
);
`);


export default db;