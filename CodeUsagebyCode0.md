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

---

## Activity 2: Express Backend Development and MongoDB Integration

**Tool Used:** CodeZero AI IDE (VS Code Extension)

**Project:** ExpenseFlow - MERN Expense Tracker

### Objective

Develop and configure the backend infrastructure for ExpenseFlow using Node.js, Express.js, and MongoDB Atlas.

The objective was to establish a reliable backend server, integrate MongoDB using Mongoose, configure environment variables, and implement appropriate database connection error handling.

### How I Used Code0

I used CodeZero to assist with implementing the initial backend configuration.

I provided CodeZero with the existing project structure, installed dependencies, and specific development requirements.

I instructed CodeZero to implement the backend using CommonJS and modify only the following files:

1. `backend/server.js`
2. `backend/config/db.js`
3. `backend/.env.example`
4. `backend/package.json`

CodeZero generated the required code and presented its proposed modifications for review before applying them.

I independently reviewed and approved the relevant changes.

### Suggestions and Implementation Provided by Code0

CodeZero assisted with the following development tasks:

**1. Express Server Configuration**
- Initialized the Express application.
- Configured CORS middleware.
- Enabled JSON request processing using `express.json()`.
- Implemented a GET `/` endpoint to verify server functionality.
- Added handling for unknown routes and unexpected errors.

**2. MongoDB Database Integration**
- Implemented a MongoDB connection function using Mongoose.
- Configured the application to read the database connection string from environment variables.
- Added error handling for failed database connections.
- Configured the server to start only after successfully connecting to MongoDB.

**3. Environment Variable Configuration**
- Created `.env.example` to document the required configuration.
- Used `MONGO_URI` for the database connection string.
- Used `PORT` to configure the backend server port.
- Kept actual database credentials in the Git-ignored `.env` file.

**4. Backend Execution Scripts**
- Configured `npm start` to execute the backend using Node.js.
- Configured `npm run dev` to start the development server using Nodemon.

**5. Database Connection Error Handling**
- Added a connection timeout configuration.
- Implemented error messages for unsuccessful MongoDB connections.
- Ensured the application would not start its HTTP server when the initial database connection failed.

### Independent Verification

After reviewing and implementing CodeZero's suggestions, I independently verified the backend functionality.

**1. JavaScript Syntax Verification**

I executed Node.js syntax checks on `server.js` and `config/db.js`.

Both files passed without syntax errors.

**2. npm Configuration Verification**

I verified the npm scripts using `npm pkg get scripts`.

The output confirmed that the `start` and `dev` scripts were configured correctly.

**3. MongoDB Atlas Configuration**

I independently created and configured a MongoDB Atlas cluster named `ExpenseFlowCluster`.

I configured database access and added the MongoDB connection string to the backend environment configuration.

**4. Authentication Error Resolution**

During testing, MongoDB initially returned an authentication failure.

I investigated the connection string and identified incorrectly formatted database credentials.

After correcting the connection string, the application connected successfully to MongoDB Atlas.

**5. Backend Server Testing**

I started the backend using `npm run dev`.

The terminal confirmed that MongoDB was connected and the Express server was listening on port 5000.

I independently opened `http://localhost:5000` in a browser.

The application returned the expected JSON response:

`{"message":"ExpenseFlow API is running"}`

This confirmed that the backend server was responding successfully.

### Challenges Encountered

During development, I encountered two issues:

1. An OpenRouter request failed because of invalid JSON formatting in an AI tool call.
2. MongoDB Atlas initially rejected the database credentials.

I verified that the generated JavaScript files were syntactically valid and resolved the database authentication issue independently.

These experiences reinforced the importance of validating AI-generated code rather than relying entirely on automated suggestions.

### Outcome

The initial backend infrastructure was successfully implemented and verified.

The completed work included:

- Functional Express.js server.
- Successful MongoDB Atlas connection.
- Environment-based configuration.
- Backend startup scripts.
- Database connection error handling.
- Verified GET `/` endpoint.

CodeZero accelerated the initial backend implementation by generating structured configuration code and assisting with error-handling improvements.

Independent testing confirmed that the backend server and MongoDB connection were functioning correctly.

**Final Status:** Completed and independently verified.

---

---

## Activity 3: Expense Model, CRUD API Development and Code Review

**Tool Used:** CodeZero AI IDE (VS Code Extension)

**Project:** ExpenseFlow - MERN Expense Tracker

### Objective

Implement and verify expense management functionality using Express.js, Mongoose, and MongoDB Atlas.

The objective was to develop RESTful APIs that allow users to create, retrieve, update, and delete expense records while ensuring appropriate validation and error handling.

### How I Used Code0

After implementing the Expense model and CRUD APIs, I used CodeZero to review the backend implementation.

I asked CodeZero to analyze the following files:

1. `backend/models/Expense.js`
2. `backend/controllers/expenseController.js`
3. `backend/routes/expenseRoutes.js`
4. `backend/middleware/errorHandler.js`
5. `backend/server.js`

I instructed CodeZero to examine schema validation, CRUD functionality, Express 5 compatibility, error handling, HTTP status codes, and code maintainability.

CodeZero provided recommendations without modifying the source files.

### Suggestions Provided by Code0

CodeZero identified several potential improvements:

**1. Error Handling**
- Return HTTP 400 for malformed JSON requests instead of HTTP 500.
- Improve error messages for invalid MongoDB document IDs.
- Handle database validation errors consistently.

**2. Data Validation**
- Reject invalid or non-finite expense amounts.
- Validate date values.
- Restrict update operations to permitted expense fields.
- Prevent empty update requests.

**3. Server Reliability**
- Improve handling of port conflicts.
- Consider graceful MongoDB disconnection during server shutdown.
- Restrict CORS origins for production use.

**4. Code Quality**
- Maintain centralized error-handling middleware.
- Preserve Express 5 asynchronous error forwarding.
- Avoid unnecessary try-catch wrappers in asynchronous controllers.

### Implementation and Improvements

After reviewing CodeZero's recommendations, I prioritized improvements relevant to the assignment requirements and development deadline.

I implemented additional malformed JSON handling inside `backend/middleware/errorHandler.js`.

The middleware now checks for the `entity.parse.failed` error type and returns an HTTP 400 response with the message "Malformed JSON".

I retained the existing Mongoose validation and invalid MongoDB ID handling.

Other recommendations, including stricter update-field restrictions, remain identified for further improvement.

### Independent Verification

I independently tested the backend using PowerShell, Node.js, and browser-based API requests.

**1. JavaScript Syntax Validation**

I executed `node --check` on the Expense model, controller, routes, error handler, and server files.

All files passed syntax verification.

**2. Create Expense (POST)**

I sent a POST request to `/api/expenses` containing:

- Title: Groceries
- Amount: 500
- Category: Food

The backend returned a saved expense record containing a MongoDB-generated document ID and timestamps.

**Result:** Passed.

**3. Read Expenses (GET)**

I accessed `/api/expenses` in the browser.

The endpoint returned the expense collection as JSON.

**Result:** Passed.

**4. Update Expense (PUT)**

I updated the existing expense:

- Title: Monthly Groceries
- Amount: 750
- Category: Food

The backend returned the updated record with the original document ID and an updated timestamp.

**Result:** Passed.

**5. Delete Expense (DELETE)**

I submitted a DELETE request using the expense document ID.

The backend returned:

`Expense deleted successfully`

I refreshed the expense listing and confirmed that the deleted record was no longer present.

**Result:** Passed.

**6. Error Handler Syntax Verification**

After implementing the malformed JSON error-handling improvement, I executed:

`node --check middleware/errorHandler.js`

The file passed the syntax check.

The malformed JSON response behavior has not yet been independently tested with an invalid request body.

### Challenges Encountered

During CodeZero-assisted review, an OpenRouter request failed because of malformed JSON in an AI tool call.

I started a new CodeZero session and obtained a focused review of the error-handling middleware.

This experience reinforced the importance of independently reviewing AI recommendations and verifying application behavior through direct testing.

### Outcome

The ExpenseFlow backend successfully supports the four fundamental CRUD operations:

- Create expenses.
- Retrieve saved expenses.
- Update existing expenses.
- Delete expenses.

All four operations were independently tested against the MongoDB-connected backend.

CodeZero helped identify validation, reliability, and maintainability improvements. I implemented the malformed JSON handling change and verified its JavaScript syntax.

Further negative testing and stricter update validation remain part of the final testing and refinement work.

**Final Status:** Core CRUD functionality completed and independently verified. Additional validation testing remains pending.

---

---

## Activity 4: React Frontend Development, Debugging, and API Integration

**Tool Used:** CodeZero AI IDE (VS Code Extension)

**Project:** ExpenseFlow - MERN Expense Tracker

### Objective

Develop a functional and user-friendly React frontend for ExpenseFlow and integrate it with the existing Express.js REST APIs and MongoDB Atlas database.

The objective was to implement expense management features, dashboard summaries, category filtering, and appropriate loading and error-handling mechanisms.

### How I Used Code0

I used CodeZero during frontend development to identify coding errors, review React component structure, and evaluate the application's API integration and state management.

I asked CodeZero to review the following files:

1. `frontend/src/App.jsx`
2. `frontend/src/components/Dashboard.jsx`
3. `frontend/src/components/ExpenseForm.jsx`
4. `frontend/src/components/ExpenseList.jsx`
5. `frontend/src/services/expenseService.js`

CodeZero analyzed the implementation and provided recommendations concerning React Hooks, form validation, component structure, API handling, and maintainability.

### Suggestions and Assistance Provided by Code0

**1. React Form Debugging**

CodeZero identified an invalid computed property expression in `ExpenseForm.jsx`.

The incorrect expression contained an unwanted backslash:

`[name\]: value`

CodeZero recommended correcting it to:

`*A potentially unsafe link has been removed*

This correction allowed the form's `handleChange` function to update the appropriate input field dynamically.

**2. React Hooks and State Management**

During development, ESLint reported a `react-hooks/set-state-in-effect` issue involving the initial expense-loading logic.

CodeZero assisted with reviewing the `useEffect` dependency structure.

After further independent debugging, I updated the initial data-loading effect to perform the API request asynchronously, with cleanup to prevent stale responses from updating component state.

**3. Component Architecture Review**

CodeZero reviewed the separation of responsibilities among the frontend components:

- `Dashboard.jsx` calculates spending totals and category summaries.
- `ExpenseForm.jsx` handles adding and editing expenses.
- `ExpenseList.jsx` displays expense records and action buttons.
- `App.jsx` manages shared application state and workflows.
- `expenseService.js` centralizes Axios API requests.

CodeZero confirmed that this structure was suitable for the application's current requirements.

**4. API Integration Review**

CodeZero reviewed the Axios service functions for:

- Retrieving expenses.
- Creating expenses.
- Updating existing expenses.
- Deleting expenses.

It also evaluated loading states, error messages, and the synchronization of frontend data with backend responses.

**5. Improvement Recommendations**

CodeZero suggested several optional improvements:

- Displaying real-time form validation messages.
- Disabling submission when input is invalid.
- Using environment variables for API configuration.
- Memoizing dashboard calculations for larger datasets.
- Introducing stronger type checking if the project later adopts TypeScript.

I evaluated these suggestions against the assignment requirements and prioritized the existing working functionality.

### Implementation and Independent Verification

**1. Frontend Setup**

I initialized the React application using Vite and installed Axios for backend communication.

The Vite development server started successfully at `http://localhost:5173`.

**2. React Component Implementation**

I implemented the dashboard, expense form, expense list, and category filter.

The application displays expense information retrieved through the Express backend.

**3. Syntax and Lint Verification**

After correcting the frontend issues, I executed:

`npm run lint`

ESLint completed without reporting errors.

**4. Add Expense Testing**

I entered an expense through the React form and confirmed that the expense appeared in the expense history.

The dashboard totals updated accordingly.

**Result:** Passed.

**5. Edit Expense Testing**

I edited an existing expense and confirmed that the updated information appeared in the interface.

**Result:** Passed.

**6. Delete Expense Testing**

I deleted an expense and verified that it disappeared from the expense history and the dashboard totals were updated.

**Result:** Passed.

**7. Category Filtering**

I selected an expense category and verified that the expense list displayed matching records.

**Result:** Passed.

**8. Data Persistence**

I added an expense, refreshed the browser, and confirmed that the saved expense remained available.

This verified that the application was retrieving persisted data from the backend rather than relying solely on temporary React state.

**Result:** Passed.

### Challenges Encountered

During frontend development, I encountered:

1. A JavaScript syntax error in a computed property name.
2. A React Hooks ESLint warning involving state updates during initial data loading.
3. The need to coordinate asynchronous API responses with React state.

CodeZero helped identify and review these issues, while I independently applied, tested, and verified the final corrections.

### Outcome

The ExpenseFlow React frontend was successfully implemented and integrated with the Express.js backend and MongoDB Atlas.

The completed functionality includes:

- Expense dashboard.
- Total spending calculation.
- Category-wise spending summaries.
- Add Expense form.
- Edit Expense functionality.
- Delete Expense functionality.
- Expense history.
- Category filtering.
- Loading, success, and error messages.
- Data persistence after browser refresh.

CodeZero assisted with debugging and reviewing the frontend implementation. Independent testing confirmed that the major user workflows were functioning correctly.

**Final Status:** React frontend development and core integration testing completed successfully.

Further negative testing, environment configuration, and final submission checks remain pending.

---