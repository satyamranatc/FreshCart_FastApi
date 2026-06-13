# 🌿 FreshCart - Premium E-Commerce Grocery Store

FreshCart is a premium full-stack grocery store web application featuring modern visual aesthetics, rich animations, and state-of-the-art interactive modules. It integrates a **FastAPI** backend (SQLite/SQLAlchemy persistence) and a **React (Vite)** frontend.

## 🚀 Key Features

* **3D Product Display**: Dynamic, GSAP-powered **3D Hover Cards** styled in the spirit of Aceternity UI, offering fluid physical rotations and layered depth overlays.
* **Vector Design Tokens**: Premium custom CSS design system using curated harmonious color palettes (deep teal and warm amber), responsive CSS grids, and smooth transitions. No third-party CSS bloating.
* **Intelligent AI Assistant**: A custom recipe and health advisor floating chatbot powered by the **OpenRouter API** (utilizing `google/gemini-2.5-flash`). It analyzes the user's active shopping cart items to suggest creative gourmet meal ideas.
* **Shopping Cart Drawer**: Elegant slide-over cart panel tracking inventory availability limits and automatically persisting selections to `localStorage`.
* **Checkout & Invoice Receipt**: Checkout validation forms and payment simulation that outputs detailed printable receipts and updates database stock.
* **Merchant Dashboard**: A back-office administrative panel allowing direct management of store stock levels (Add, Edit, Delete products) and processing customer order statuses.

---

## 🛠️ Tech Stack

### Backend
* **FastAPI** (Python 3.12)
* **SQLAlchemy** (Object Relational Mapping)
* **SQLite** (Local Database Engine)
* **Pydantic v2** (Data Validation)

### Frontend
* **React** (Vite Bootstrapped)
* **GSAP** (3D Mouse Physics & Animations)
* **Framer Motion** (Spring Drawer Transitions & Modal Overlays)
* **Lucide React** (Vector Icons)
* **Vanilla CSS** (Custom Design Tokens)

---

## 📦 Project Directory Layout

```
├── backend/
│   ├── database.py       # SQLAlchemy Connection Setup
│   ├── main.py           # FastAPI Main Server & Routes
│   ├── models.py         # DB Relational Schemas (SQLite tables)
│   ├── schemas.py        # Pydantic Schemas
│   ├── seed.py           # Seed database with fresh organic catalog
│   └── requirements.txt  # Python requirements
├── frontend/
│   ├── src/
│   │   ├── App.jsx       # Storefront & Admin Portal Dashboard UI logic
│   │   ├── index.css     # Premium custom CSS tokens
│   │   └── main.jsx      # React entrypoint
│   └── package.json      # Node requirements
├── run.sh                # Unified launch script (macOS/Linux)
├── run.bat               # Unified batch script (Windows)
└── README.md             # This document
```

---

## ⚙️ Setup & Installation

Follow these steps to set up and run FreshCart locally on your machine:

### 1. Prerequisites
Ensure you have **Node.js** (v20+) and **Python 3** (v3.10+) installed.

### 2. Manual Setup Steps

#### A. Initialize the Backend
1. Create a Python virtual environment at the root folder:
   ```bash
   python3 -m venv .venv
   ```
2. Activate the virtual environment:
   * **macOS / Linux**: `source .venv/bin/activate`
   * **Windows (CMD)**: `.venv\Scripts\activate.bat`
3. Install backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Initialize and seed the SQLite database:
   ```bash
   python -m backend.seed
   ```

#### B. Initialize the Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```

---

### 3. Running the App

#### Option A: Using Unified Scripts (Recommended)
From the root folder of the project, run:
* **macOS / Linux**:
  ```bash
  ./run.sh
  ```
* **Windows**:
  ```cmd
  run.bat
  ```

#### Option B: Manual Startup (Run in separate terminal windows)
* **Terminal 1: Start Backend (FastAPI)**
  ```bash
  .venv/bin/python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
  ```
* **Terminal 2: Start Frontend (React)**
  ```bash
  cd frontend
  npm run dev
  ```

---

### 4. Verification Paths
Once started, navigate to:
* **Storefront Web App**: [http://localhost:5173](http://localhost:5173)
* **Interactive API Documentation (Swagger)**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)


---

## 🤖 Configuring the AI Assistant

FreshCart features a floating chat widget (in the bottom-right corner) which suggests recipes and diet plans:
1. Open the **AI Chef Chat Widget** on the storefront.
2. Click the **Settings Gear Icon ⚙️** in the chat header.
3. Paste your [OpenRouter API Key](https://openrouter.ai/keys) (`sk-or-...`) and click **Save**.
4. The key is securely saved inside your browser's local sandbox (`localStorage`) and will not be sent anywhere besides direct completions calls.
5. *Fallback*: If no API key is specified, the bot will use a keyword-matching simulator to provide meal suggestions locally.
