# Task Manager Pro - MVC & API Backend

A premium, dynamic Task Management web application and REST API built with Node.js, Express, EJS, and Tailwind CSS. The codebase has been refactored to adhere to **SOLID Design Principles** and follow a clean **MVC (Model-View-Controller)** structural pattern.

---

## 🚀 Key Features

* **Complete Web CRUD**: Interact with task cards directly from a sleek dark-themed dashboard.
* **REST API Endpoints**: Full programmatic CRUD operations serving JSON responses.
* **Storage Invariant**: Task items are written directly to local text files inside the `/files` directory.
* **Modern Premium Styling**: Responsive layout powered by Tailwind CSS and Google Fonts ("Plus Jakarta Sans").

---

## 🛠️ Architecture & SOLID Principles

This backend implements clean architectural boundaries:

1. **S**ingle Responsibility Principle (SRP):
   * `Task.js` (Model) manages all file read/write operations and knows nothing about HTTP requests.
   * Controllers (`taskController.js`, `taskApiController.js`) manage request handling.
   * Routers (`web.js`, `api.js`) manage url mappings.
2. **MVC Pattern Organization**:
   * **Model**: Extracted task schema and file manipulation methods inside `/models/Task.js`.
   * **View**: Modular interface engine files (`index.ejs`, `show.ejs`, `edit.ejs`) using clean parameter display.
   * **Controller**: Separated web rendering controllers (`controllers/taskController.js`) from API JSON controllers (`controllers/api/taskApiController.js`).

---

## 📂 Project Directory Structure

```
Backend/
├── index.js                  # Main server entrypoint & middleware registry
├── models/
│   └── Task.js               # Model class encapsulating fs/promises operations (SRP)
├── controllers/
│   ├── taskController.js     # Web view rendering controller (EJS engine actions)
│   └── api/
│       └── taskApiController.js # REST API controller (REST CRUD operations)
├── routes/
│   ├── web.js                # Web view route registers
│   └── api.js                # REST API route registers
├── views/
│   ├── index.ejs             # Main backlog dashboard with Create/Delete actions
│   ├── show.ejs              # View task details page
│   └── edit.ejs              # View task update/rename page
├── public/
│   ├── javascript/
│   │   └── script.js         # Frontend scripting
│   └── stylesheets/
│       └── style.css         # Custom overlay stylesheet declarations
├── files/                    # Data directory where tasks are stored as txt files
├── package.json              # NPM configuration & dependencies
└── README.md                 # Project guide & reference manual
```

---

## 🌐 API Documentation (4 CRUD Endpoints)

All API endpoints are prefixed with `/api` and output JSON formatted data.

### 1. Get All Tasks
* **URL:** `/api/tasks`
* **Method:** `GET`
* **Response Sample (200 OK):**
  ```json
  {
    "success": true,
    "count": 2,
    "data": [
      {
        "filename": "Study ExpressJS.txt",
        "title": "Study ExpressJS",
        "details": "Read model controllers and set up routes."
      }
    ]
  }
  ```

### 2. Get Single Task Details
* **URL:** `/api/tasks/:filename`
* **Method:** `GET`
* **Response Sample (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "filename": "Study ExpressJS.txt",
      "title": "Study ExpressJS",
      "details": "Read model controllers and set up routes."
    }
  }
  ```

### 3. Create Task File
* **URL:** `/api/tasks`
* **Method:** `POST`
* **Headers:** `Content-Type: application/json`
* **Request Body:**
  ```json
  {
    "title": "Clean Code Tasks",
    "details": "Refactor codebase to follow MVC pattern rules."
  }
  ```
* **Response Sample (201 Created):**
  ```json
  {
    "success": true,
    "data": {
      "filename": "Clean Code Tasks.txt",
      "title": "Clean Code Tasks",
      "details": "Refactor codebase to follow MVC pattern rules."
    }
  }
  ```

### 4. Update Task Filename or Contents
* **URL:** `/api/tasks/:filename`
* **Method:** `PUT`
* **Request Body:**
  ```json
  {
    "title": "Clean Code Tasks Revised",
    "details": "Updated instructions to follow clean architectures."
  }
  ```
* **Response Sample (200 OK):**
  ```json
  {
    "success": true,
    "data": {
      "filename": "Clean Code Tasks Revised.txt",
      "title": "Clean Code Tasks Revised",
      "details": "Updated instructions to follow clean architectures."
    }
  }
  ```

### 5. Delete Task File
* **URL:** `/api/tasks/:filename`
* **Method:** `DELETE`
* **Response Sample (200 OK):**
  ```json
  {
    "success": true,
    "message": "Task 'Study ExpressJS.txt' deleted successfully."
  }
  ```

---

## ⚡ Setup & Installation

Follow these steps to run the application locally:

1. **Clone the repository** (or copy folder files)
2. **Install node dependencies**:
   ```bash
   npm install
   ```
3. **Start the server**:
   ```bash
   node index.js
   ```
   Alternatively, using `nodemon` for auto-reloading:
   ```bash
   npx nodemon index.js
   ```
4. **Access the application**:
   * Open `http://localhost:3000` in your web browser.
   * Access API endpoints via HTTP client (like Postman or curl) at `http://localhost:3000/api/tasks`.
