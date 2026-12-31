# ExpenseFlow - MERN Stack Expense Tracker

A full-stack personal expense management application built using MongoDB, Express.js, React.js, and Node.js.

ExpenseFlow helps users record daily expenses, monitor spending, organize transactions by category, and manage expense records through a simple, responsive dashboard.

## Features

- **Add Expense:** Record expenses with a title, amount, category, and date.
- **View Expenses:** Display saved expenses in a structured table.
- **Edit Expense:** Update existing expense details.
- **Delete Expense:** Remove expenses with confirmation.
- **Dashboard:** Display total spending and number of expenses.
- **Category Summary:** Calculate spending totals by category.
- **Category Filtering:** Filter expenses by Food, Travel, Shopping, Bills, and Other.
- **Data Persistence:** Store expense records in MongoDB Atlas.
- **Validation:** Reject invalid amounts, missing required fields, invalid IDs, and malformed JSON.
- **Error Handling:** Display API errors and success messages.

## Technologies Used

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Database Integration | Mongoose |
| API Communication | Axios |
| Development Tools | VS Code, Git, GitHub, CodeZero AI IDE |

## Application Architecture

ExpenseFlow follows a separated frontend and backend architecture.

```text
React Frontend
      |
      | Axios HTTP Requests
      v
Node.js + Express REST APIs
      |
      | Mongoose
      v
MongoDB Atlas
```

### Project Structure

```text
ExpenseFlow/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── expenseController.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenseRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   └── ExpenseList.jsx
│   │   ├── services/
│   │   │   └── expenseService.js
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
├── Screenshots/
├── CodeUsagebyCode0.md
├── .gitignore
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Retrieve all expenses |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Setup and Installation

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account
- VS Code or another code editor

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd ExpenseFlow-MERN
```

Replace `YOUR_REPOSITORY_URL` with the public GitHub repository URL.

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Use `.env.example` as a reference:

```env
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
```

Never commit database credentials or the `.env` file to GitHub.

Configure MongoDB Atlas database access and allow the appropriate development IP address.

### 4. Start the Backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open:

`http://localhost:5173`

Keep both frontend and backend servers running.

## Application Screenshots

### Dashboard

*A potentially unsafe link has been removed*

### Expense Management

*A potentially unsafe link has been removed*

### MongoDB Atlas Database

*A potentially unsafe link has been removed*

## AI Development Experience: CodeZero

I used the **CodeZero AI IDE VS Code Extension**, developed by Frigga Labs, to assist with architecture planning, backend development, code review, debugging, and testing.

AI-generated suggestions were independently reviewed, and major application workflows were manually tested.

### Five CodeZero Development Activities

**Activity 1: Project Architecture Planning**

CodeZero analyzed the initial project structure and recommended separating backend models, controllers, routes, and database configuration, along with reusable frontend components.

**Activity 2: Express Backend and MongoDB Integration**

CodeZero assisted with Express server configuration, MongoDB connection logic, environment variable setup, and development scripts. I independently verified the database connection and backend response.

**Activity 3: Expense Model and CRUD API Review**

CodeZero reviewed Mongoose validation, CRUD operations, API error handling, and Express compatibility. I independently tested Create, Read, Update, and Delete operations.

**Activity 4: React Frontend Development and Debugging**

CodeZero assisted with reviewing React components and identifying a computed-property syntax error. I also resolved a React Hooks ESLint warning and independently tested the frontend workflows.

**Activity 5: Final Testing and Security Review**

CodeZero reviewed the completed application for validation, error handling, security, and maintainability. I verified negative API tests and documented remaining production-readiness limitations.

For detailed prompts, recommendations, independent verification, and outcomes, see [Code0 Development Activity Documentation](CodeUsagebyCode0.md).

### CodeZero Screenshots

*A potentially unsafe link has been removed*

*A potentially unsafe link has been removed*

## Testing and Debugging

The following workflows were manually verified:

| Test Case | Result |
|---|---|
| Create an expense | Passed |
| Retrieve saved expenses | Passed |
| Update an expense | Passed |
| Delete an expense | Passed |
| Filter expenses by category | Passed |
| Calculate dashboard totals | Passed |
| Persist data after browser refresh | Passed |
| Reject a negative amount | HTTP 400 |
| Reject an invalid MongoDB ID | HTTP 400 |
| Reject malformed JSON | HTTP 400 |
| Frontend ESLint check | Passed |

## Known Limitations

- The application is designed as a single-user local demonstration.
- Authentication and authorization are not implemented.
- The frontend API URL currently points to `localhost:5000`.
- Automated test suites are not yet implemented.
- Production deployment, rate limiting, and advanced security hardening remain future improvements.

## Future Improvements

- User authentication and user-specific expenses.
- Monthly spending charts and analytics.
- Budget limits and notifications.
- Automated API and React component tests.
- Cloud deployment and environment-specific API configuration.

## Conclusion

ExpenseFlow demonstrates a functional MERN stack application with persistent data storage, RESTful CRUD APIs, reusable React components, validation, and error handling.

The development process also demonstrates practical use of CodeZero for AI-assisted software development, followed by independent verification and debugging.