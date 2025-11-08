// backend/seed.js
import db from "./db.js";

const products = [
  { id: 1, name: "Apple iPhone 14 (128GB)", price: 699900, image: "/img/iphone14.jpg" },
  { id: 2, name: "Dell XPS 13 (12th Gen i7)", price: 1199900, image: "/img/dell-xps13.jpeg" },
  { id: 3, name: "Canon EOS 250D DSLR", price: 549900, image: "/img/canon-eos250d.jpeg" },
  { id: 4, name: "Sony WH-1000XM5 Headphones", price: 299900, image: "/img/sony-wh1000xm5.jpeg" },
  { id: 5, name: "Men’s Cotton Oxford Shirt", price: 19990, image: "/img/shirt.jpeg" },
  { id: 6, name: "Running Shoes (Men)", price: 35990, image: "/img/shoes.jpeg" },
  { id: 7, name: "Instant Vortex Air Fryer 5L", price: 89900, image: "/img/airfryer.jpeg" },
  { id: 8, name: "LG Front-Load Washing Machine", price: 289990, image: "/img/washingmachine.jpeg" },
  { id: 9, name: "3-Seater Fabric Sofa", price: 249990, image: "/img/sofa.jpeg" },
  { id: 10, name: "Solid Wood Coffee Table", price: 129990, image: "/img/coffeetable.jpeg" },
  { id: 11, name: "Samsung Galaxy S23 (128GB)", price: 649900, image: "/img/galaxy-s23.jpeg" },
  { id: 12, name: "Lenovo IdeaPad Slim 5", price: 699900, image: "/img/lenovo-slim5.jpeg" },
];

db.prepare("DELETE FROM products").run();
const insert = db.prepare(
  "INSERT OR REPLACE INTO products (id, name, price, image) VALUES (@id, @name, @price, @image)"
);
const tx = db.transaction(rows => rows.forEach(p => insert.run(p)));
tx(products);

console.log("✅ Seeded products with local images!");
