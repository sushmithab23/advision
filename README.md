# AdVision: AI-Powered Campaign Performance Engine

AdVision is a full-stack technical demonstration of a modern ad-targeting and campaign management system. It bridges the gap between high-performance API development and predictive data science, allowing marketing managers to evaluate campaign effectiveness before deployment.

## 🚀 Key Features
- **Predictive Analytics Engine:** Implements a custom heuristic scoring logic (simulating an ML model) to forecast ad engagement based on content patterns and budget allocation.
- **Full CRUD Functionality:** Seamlessly manage ad campaigns with real-time updates using a React frontend and a FastAPI (Python) backend.
- **Persistent Storage:** Utilizes a SQL (SQLite) database with SQLAlchemy ORM for reliable data persistence.
- **Modern UI/UX:** A clean, professional dashboard featuring asynchronous feedback via SweetAlert2 and responsive design.

## 🛠️ Tech Stack
- **Backend:** Python, FastAPI, SQLAlchemy, Uvicorn
- **Frontend:** React.js, Axios, SweetAlert2
- **Database:** SQLite (SQL-based persistence)
- **Workflow:** AI-Assisted Development (GitHub Copilot / ChatGPT)

## 🧠 Engineering Decisions
### Why FastAPI?
Given OrbitSoft’s focus on real-time systems, I chose **FastAPI** for its high performance, asynchronous support, and automatic OpenAPI (Swagger) documentation. It mimics the low-latency requirements of Real-Time Bidding (RTB) environments.

### The Scoring Logic (MSc ML Application)
The `ml_logic.py` service simulates a predictive model. It evaluates the "Ad Copy" for high-conversion keywords and weights them against the allocated budget to return a success probability score. This demonstrates how an ML model can be served in a production-ready API.

### AI-Integrated Workflow
In alignment with OrbitSoft’s modern development standards, I utilized **ChatGPT/Copilot** to:
1.  Architect the SQL schemas and boilerplate.
2.  Accelerate the UI styling process.
3.  Debug CORS and environment integration issues.
This allowed me to focus on the core business logic and system reliability.

## ⚙️ Installation & Setup

### 1. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt
uvicorn main:app --reload