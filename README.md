🛒 Vibe Commerce – Full-Stack Mock E-Commerce Cart

A full-stack e-commerce shopping cart built with React (Vite), Node.js + Express, and SQLite.
This project demonstrates core e-commerce features — product listing, cart management, and checkout — with clean RESTful APIs and persistent data.

🚀 Features
🖥️ Frontend (React + Vite)

Responsive product grid with local images

Add/Remove from cart

Live cart totals

Mock checkout form (name, email) with generated receipt

Smooth UI using plain CSS (no frameworks)

⚙️ Backend (Express + SQLite)

REST API endpoints:

Method	Endpoint	Description
GET	/api/products	Fetch all products
POST	/api/cart	Add item to cart
DELETE	/api/cart/:id	Remove item
GET	/api/cart	Get current cart & total
POST	/api/checkout	Mock checkout → returns receipt

SQLite database using better-sqlite3

Zod for validation

Nodemon + morgan for dev logging

🧩 Tech Stack
Layer	Technology
Frontend	React 18, Vite, Axios
Backend	Node.js, Express
Database	SQLite (via better-sqlite3)
Validation	Zod
Tools	Nodemon, Concurrently, Morgan, CORS
📂 Project Structure
vibe-commerce-cart/
├─ README.md
├─ backend/
│  ├─ server.js
│  ├─ db.js
│  ├─ seed.js
│  ├─ package.json
│  └─ routes/
│     ├─ products.js
│     ├─ cart.js
│     └─ checkout.js
│
├─ frontend/
│  ├─ index.html
│  ├─ vite.config.js
│  ├─ package.json
│  ├─ public/
│  │  └─ img/            # product images
│  └─ src/
│     ├─ api.js
│     ├─ App.jsx
│     ├─ main.jsx
│     ├─ styles.css
│     └─ components/
│        ├─ ProductGrid.jsx
│        ├─ Cart.jsx
│        └─ CheckoutModal.jsx
└─ package.json (root, optional)

🧠 Setup & Run Locally
1️⃣ Clone the repository
git clone https://github.com/YOUR_USERNAME/vibe-commerce-cart.git
cd vibe-commerce-cart

2️⃣ Install dependencies
cd backend
npm install
cd ../frontend
npm install

3️⃣ Add your product images

Place these 12 images in:

frontend/public/img/


Filenames (must match):

iphone14.jpg, dell-xps13.jpg, canon-eos250d.jpg, sony-wh1000xm5.jpg,
shirt.jpg, shoes.jpg, airfryer.jpg, washingmachine.jpg,
sofa.jpg, coffeetable.jpg, galaxy-s23.jpg, lenovo-slim5.jpg

4️⃣ Seed the database
cd backend
npm run seed

5️⃣ Start both servers

Option 1 (separate terminals):

# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev


Option 2 (single command from root):

npm install -D concurrently
npm run seed
npm run dev


Now open your browser at ➜ http://localhost:5173

🧾 API Reference
Example: GET /api/products
[
  { "id": 1, "name": "Apple iPhone 14 (128GB)", "price": 699900, "image": "/img/iphone14.jpg" }
]

Example: POST /api/cart
{ "productId": 1, "qty": 2 }

Example: POST /api/checkout
{
  "name": "John Doe",
  "email": "john@vibe.com",
  "cartItems": [
    { "id": 1, "productId": 1, "qty": 2 }
  ]
}

📸 Demo Preview

💡 Tip: You can record a quick Loom / YouTube demo and add the link here:
[🎥 Demo Video](https://youtu.be/your-demo-link)

🧰 Author

👤 Pratik Gupta
📧 pratikgupta8928@gmail.com

🌐 Portfolio / GitHub

📝 License

This project is for educational and demo purposes only.
You can freely reuse or modify it for personal or academic projects.

⭐ Acknowledgements

React

Vite

Express

Better SQLite3

Pexels
 for free product images
