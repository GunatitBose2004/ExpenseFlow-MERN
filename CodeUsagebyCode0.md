# Code0 AI Development Experience

## Activity 1: MERN Project Architecture Planning

**Tool Used:** CodeZero AI IDE (VS Code Extension)

**Project:** ExpenseFlow - MERN Expense Tracker

### Objective
Design a clean, maintainable architecture for a full-stack expense-tracking application using MongoDB, Express.js, React.js, and Node.js.

### How I Used Code0
I asked CodeZero to analyze my existing project structure and recommend a beginner-friendly architecture for implementing expense management functionality.

CodeZero examined the project directories and identified the installed backend dependencies, including Express, Mongoose, CORS, dotenv, and Nodemon.

### Suggestions Provided by Code0
CodeZero recommended:

1. Separating backend routes, controllers, models, and database configuration.
2. Using a Mongoose Expense model for database operations.
3. Implementing RESTful CRUD APIs.
4. Creating reusable React components.
5. Centralizing frontend API requests.
6. Implementing validation and centralized error handling.

### Independent Verification
I reviewed CodeZero's recommendations against my existing project structure and confirmed that:

- The backend dependencies were installed.
- The backend and frontend directories existed.
- The frontend had not yet been initialized.
- The recommended architecture was suitable for the required CRUD functionality.

### Outcome
A structured development plan was established for implementing ExpenseFlow.
frontend/
├── src/
│   ├── api/
│   │   └── expenseApi.js          # all fetch calls in one place
│   ├── components/
│   │   ├── ExpenseForm.jsx        # add + edit form
│   │   ├── ExpenseList.jsx        # renders the rows
│   │   ├── ExpenseItem.jsx        # one row: amount, category, edit/delete buttons
│   │   └── TotalSpending.jsx      # the total
│   ├── App.jsx                    # holds the expense array in state, passes callbacks down
│   └── main.jsx                   # React root (Vite gives you this)
├── index.html
└── vite.config.js

The next step is to implement the backend server and MongoDB integration.