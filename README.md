# 📝 Pastebin-Like Text Sharing App (Node.js — ES6 — MVC)

A lightweight Pastebin-style web application where users can:

* Create and store text content
* Get a **shareable link**
* Optionally set expiration by:

  * ⏳ time
  * 👁️ number of views
* View content using the generated link

Built with:

* Node.js (ES6 modules)
* Express.js
* MongoDB + Mongoose
* MVC & Service-Layer Architecture

---

## 📂 Project Structure (MVC)

```
pastebin-app
│
├── config/
│   └── db.js
├── controllers/
│   └── pasteController.js
├── models/
│   └── Paste.js
├── routes/
│   └── pasteRoutes.js
├── services/
│   └── pasteService.js
├── middlewares/
│   └── validatePaste.js
├── utils/
│   └── slugGenerator.js
│
├── 
├── server.js
└── README.md
```

---

## 🚀 Features

* Create and share text content
* Unique paste slug generation
* Expire content by:

  * time duration
  * number of views
* Automatic deletion after expiry
* Clean & scalable MVC folder structure
* ES6 imports / exports
* MongoDB TTL index for time-based expiry

---

## 📦 Tech Stack

| Layer     | Technology            |
| --------- | --------------------- |
| Runtime   | Node.js (ES6 Modules) |
| Framework | Express.js            |
| Database  | MongoDB               |
| ORM       | Mongoose              |
| Helpers   | nanoid                |

---

## ⚙️ Requirements

Make sure you have:

* Node.js 18+
* MongoDB installed or MongoDB Atlas

---

## 🛠️ Installation

Clone the project

```
git clone <repo-url>
cd pastebin-app
```

Install dependencies

```
npm install
```

---

## 📜 Enable ES6 Modules

Ensure your `package.json` contains:

```json
{
  "type": "module"
}
```

---

## 🗄️ MongoDB Setup

The app connects to:

```
mongodb://127.0.0.1:27017/pastebin
```

Update connection inside:

```
config/db.js
```

if needed.

---

## ▶️ Start the App

Development:

```
npm start
```

(Optional nodemon)

```
npx nodemon server.js
```

Server runs at:

```
http://localhost:3000
```

---

# 🧠 API Endpoints

## 📝 Create a Paste

**POST**

```
/api/paste
```

Body (JSON)

```json
{
  "content": "Hello Prem kumar",
  "expireAfterSeconds": 300,
  "maxViews": 3
}
```

Response

```json
{
  "message": "Paste created",
  "url": "http://localhost:3000/p/abc123"
}
```

---

## 👁️ View a Paste

**GET**

```
/api/paste/:slug
```

Example:

```
http://localhost:3000/api/paste/abc123
```

Response

```json
{
  "content": "Hello Prem kumar",
  "expiredAfterThisView": false
}
```

---

# ⏳ Expiry Rules

### Time-based expiry

* Paste is deleted automatically when time is reached (MongoDB TTL)

### View-based expiry

* `views` count increases on each request
* Deleted when `maxViews` reached

---

# 🧪 Testing in Postman

### 1️⃣ Create Paste

POST → `http://localhost:3000/api/paste`

Body → raw → JSON

```json
{
  "content": "Hello prem kumar",
  "expireAfterSeconds": 120,
  "maxViews": 2
}
```

---

### 2️⃣ Fetch Paste

GET →

```
http://localhost:3000/api/paste/<slug>
```

---


