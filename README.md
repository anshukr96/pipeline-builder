# 🚀 How to Run the Project

## 1. Prerequisites
- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

## 2. Start the Backend
The backend handles the pipeline analysis logic.

1.  Open a terminal.
2.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
3.  Install dependencies (first time only):
    ```bash
    npm install
    ```
4.  Start the server:
    ```bash
    npm start
    ```
    ✅ You should see: `Server running on port 8000`

## 3. Start the Frontend
The frontend is the React application where you build pipelines.

1.  Open a **new** terminal window (keep the backend running).
2.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
3.  Install dependencies (first time only):
    ```bash
    npm install
    ```
4.  Start the development server:
    ```bash
    npm start
    ```
    ✅ This will automatically open `http://localhost:3000` in your browser.

## 🏁 Verification
1.  Go to `http://localhost:3000`.
2.  You should see the pipeline builder canvas.
3.  Click "Submit" (even with an empty canvas) to verify the connection to the backend.

---

### ⚠️ Troubleshooting
- **Port 8000 in use?**
  - If the backend fails, ensure no other service is running on port 8000.
- **"Module not found"?**
  - Make sure you ran `npm install` in **both** the `backend` and `frontend` folders.
