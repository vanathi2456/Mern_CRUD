# AcademyFlow | Student Management System (MERN CRUD)

A premium, responsive, and robust Student Management System built using the MERN stack (MongoDB, Express, React, Node.js). It features a complete RESTful CRUD API, custom dark-glassmorphism styling layered over Bootstrap, full input validation, real-time search, and smooth animations.

---

## 📂 Project Structure

```
MERN CRUD/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection helper
│   ├── controllers/
│   │   └── studentController.js # CRUD business logic
│   ├── middleware/
│   │   └── errorMiddleware.js   # Global error & validation handling
│   ├── models/
│   │   └── studentModel.js      # Student Schema & Mongoose Validations
│   ├── routes/
│   │   └── studentRoutes.js     # RESTful Express endpoints
│   ├── .env                     # Server & database config
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Express entry point
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AlertMessage.jsx  # Floating glassmorphic notification
    │   │   ├── Spinner.jsx       # Custom loading spinner
    │   │   ├── StudentForm.jsx   # Modal form for Add/Edit student
    │   │   └── StudentList.jsx   # Student table with filters & search
    │   ├── api.js                # Axios REST operations
    │   ├── App.jsx               # UI Shell & State Hub
    │   ├── index.css             # Customized HSL variable design system
    │   └── main.jsx              # App Bootstrap loader
    ├── index.html                # Main template with Google Fonts
    ├── package.json
    └── vite.config.js            # Port & proxy setups
```

---

## 🛠️ Prerequisites

Before running the application, make sure you have the following installed on your machine:
* **Node.js** (v16.0.0 or higher recommended)
* **MongoDB** (Local Community Edition or MongoDB Atlas cluster connection)

---

## ⚡ Setup & Installation

### Step 1: Clone or Open Project
Ensure all files are placed in the project root: `c:\Users\Hxtreme\Desktop\MERN CRUD`.

### Step 2: Configure Backend Environment
Navigate to the `backend` directory. A `.env` file has been created with default values:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_db
NODE_ENV=development
```
*If you are using MongoDB Atlas, replace the `MONGO_URI` with your cluster connection string.*

### Step 3: Install & Start Backend Server
Run the following commands in your terminal:
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Run backend in development mode (auto-reloads on file changes)
npm run dev
```
The backend server will spin up on **`http://localhost:5000`**. You should see the terminal logs:
`MongoDB Connected: <hostname>`
`Server running in development mode on port 5000`

### Step 4: Install & Start Frontend Development Server
Open a **new terminal window** or tab and run:
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start Vite React server
npm run dev
```
The React development server will start on **`http://localhost:3000`**. Open this URL in your web browser.

---

## 📡 RESTful API Endpoints

The backend exposes the following REST API endpoints under `/api/students`:

| Method | Endpoint | Description | Query Parameters |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/students` | Get all student records | `?search=<name>` (optional search filter) |
| **GET** | `/api/students/:id` | Get details of a single student | *None* |
| **POST** | `/api/students` | Register a new student | *None* (Requires JSON body) |
| **PUT** | `/api/students/:id` | Update an existing student | *None* (Requires JSON body) |
| **DELETE**| `/api/students/:id` | Delete a student record | *None* |

### Sample JSON Request Body (POST / PUT)
```json
{
  "name": "Alex Johnson",
  "rollNumber": "CS202610",
  "department": "Computer Science",
  "year": "3rd Year",
  "email": "alex.j@university.edu",
  "phone": "+1 555-0211"
}
```

---

## ✨ Features Implemented

1. **Clean Architecture**: Follows clean separating boundaries (Models, Controllers, Routes, Config, Custom Middlewares).
2. **RESTful Design**: Conforms to standard HTTP methods and status responses (200, 201, 400, 404, 500).
3. **Regex Validations**: Strict verification on email patterns, phone formats, and unique constraint checks for Roll Numbers and Emails.
4. **Name Search Filter**: Case-insensitive MongoDB regex search for instant results matching characters typed.
5. **Interactive UI states**: Custom Loading Spinners and self-dismissing floating alert panels for actions success/error.
6. **Premium Styling**: Glassmorphic dark panel backgrounds, customized typography (Google Outfit and Plus Jakarta Sans), smooth gradient buttons with glow hover elevations, and custom responsive tables.
7. **Robust Error Boundary**: Custom Express middleware to gracefully catch validation errors, database cast errors, and duplicate key exceptions.
