Frontend – Anything AI Task Management

*** Project Overview ***

This frontend is a simple React.js application built to demonstrate and interact with the backend API for the Task Management system.

Features include:

- User Registration & Login (with role selection: user/admin)

- JWT-based authentication for accessing protected routes

- Dashboard to view, add, and delete tasks

- Role-based UI: Admins can see all tasks; Users see only their own

- Error & success messages displayed from backend responses

***  Project Structure  ***


frontend/
│
├── src/
│   ├── pages/
│   │   ├── Register.jsx        # User registration page
│   │   ├── Login.jsx           # User login page
│   │   └── Dashboard.jsx       # Task management dashboard
│   │
│   ├── services/
│   │   └── api.js              # Axios/fetch calls to backend API
│   │
│   ├── App.jsx                 # React Router setup
│   └── main.jsx                # Entry point
│
├── package.json
├── .env                        # Optional frontend environment variables
└── README.md

***  Features  ***

1. Authentication

- Register Page

- Enter email, password, and role (user/admin)

- Sends POST request to backend /auth/register

- Login Page

- Enter email & password

- Stores JWT token in localStorage

- Redirects to Dashboard on successful login

2. Dashboard

- Fetches tasks from backend /tasks endpoint using JWT authentication

- Admins see all tasks; Users see own tasks only

- Add new task

- Delete tasks (immediate UI update after deletion)

3. Error Handling

- Shows backend error messages for invalid inputs, failed login, or unauthorized actions

- Alerts or inline messages for success/failure

***  Technologies Used  ***

- React.js (Functional components & Hooks)

- React Router v6 for routing

- Fetch API for HTTP requests

- CSS for basic styling

- localStorage for storing JWT token

***  Setup Instructions  ***

1. Clone the repository
   
git clone https://github.com/umaGannamani/AnythingAI-frontend.git

cd frontend

2. Install dependencies
   
npm install

3. Configure environment variables

(Optional: if you want to use .env for backend URL)

REACT_API_URL=http://localhost:5000/api/v1

4. Run locally
   
npm start


- The app will open at http://localhost:3000

- Make sure your backend is running locally or use the deployed backend URL

5. Deploying Frontend

- You can deploy on Vercel or Netlify

- Make sure the backend URL in api.js points to your live backend

***  Backend Integration  ***

- Base URL: https://anythingai-backend-a8jw.onrender.com/api/v1

- All requests are authenticated with JWT stored in localStorage

- Task endpoints:

  GET /tasks – fetch tasks

  POST /tasks – create task

  DELETE /tasks/:id – delete task

**** Remember: When deploying frontend, use the live backend URL for fetch requests in api.js.
