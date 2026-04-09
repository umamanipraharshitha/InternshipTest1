# Task Manager App

This is a simple full-stack task manager application built for the technical assignment. It allows users to create, read, update, and delete tasks.

## Tech Stack
- **Frontend:** React (bootstrapped with Vite), plain CSS for styling.
- **Backend:** Node.js, Express.js.
- **Database:** In-memory array (as permitted by the assignment rules).

## Features
- Add new tasks
- Mark tasks as complete or incomplete
- Delete tasks
- Edit existing task titles (Bonus)
- Filter by All/Active/Completed states (Bonus)

## Setup Instructions

Make sure you have Node installed, then run the two servers locally.

### 1. Start the Backend
Navigate to the `backend` folder and run:
`npm install`
`npm run dev`
(The API will run on http://localhost:5000)

### 2. Start the Frontend
Navigate to the `frontend` folder and run:
`npm install`
`npm run dev`
(The UI will run on http://localhost:5173 - just click the link in your terminal)

## Notes & Trade-offs
- **In-memory storage**: To keep the setup simple and stay within the 1-2 hour limit, I used an array on the Express server instead of setting up a database like MongoDB or Postgres. This means data will reset if the backend restarts.
- **Styling**: I chose to use vanilla CSS instead of a framework like Tailwind so I could keep dependencies low and cleanly separate concerns, while still delivering a nice looking UI.
- **Error Handling**: I kept error messages pretty basic (mainly logging and simple generic text on the frontend) so the codebase isn't overly bloated, which felt appropriate for the small scope.
