# Job Tracker – MERN Stack Application

A full-stack Job Tracker application that helps users manage and monitor their job applications in one place.

Users can register, log in, add job applications, update application statuses, and track their progress through a dashboard.

## Live Application

- **Frontend:** https://job-tracker-mern-black.vercel.app
- **Backend:** https://job-tracker-mern-5rpb.onrender.com

## Demo Login Credentials

Use the following credentials to explore the application:

- **Email:** archana@gmail.com
- **Password:** 123456

## Features

- **User Authentication:** Secure user registration and login using JWT.
- **Password Encryption:** Passwords are hashed using bcrypt.
- **Dashboard:** View and track all job applications.
- **Application Statistics:** Monitor Applied, Interview, Offer, and Rejected counts.
- **Add Applications:** Store company name, job position, application date, status, and notes.
- **Edit Applications:** Update existing job application details.
- **Delete Applications:** Remove job applications.
- **Search Applications:** Search job applications by company name.
- **Filter Applications:** Filter applications by status.
- **Protected Routes:** Restrict access to authenticated users.
- **User Data Isolation:** Users can access only their own job applications.
- **Responsive UI:** Clean and user-friendly interface.

## Tech Stack

**Frontend**
- React.js
- Vite
- React Router DOM
- Context API
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Tools**
- Git
- GitHub
- Postman
- VS Code

## Project Structure

```text
jobtracker/
│
├── client/                 # React frontend
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── jobController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── Job.js
│   └── User.js
│
├── routes/
│   ├── authRoutes.js
│   └── jobRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Rahul-kr88/job-tracker-mern.git
cd job-tracker-mern
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your own MongoDB connection string and a secure JWT secret.

### 4. Start the Backend

```bash
npm run dev
```

Backend runs at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

### Job Applications

All job application endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/jobs` | Add a job application |
| GET | `/api/jobs` | Get logged-in user's applications |
| PUT | `/api/jobs/:id` | Update a job application |
| DELETE | `/api/jobs/:id` | Delete a job application |

## Authentication and Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected backend routes using authentication middleware.
- User-specific job application access.
- Environment variables used for sensitive configuration.
- Centralized JSON error handling and input validation.

## Future Improvements

- Application status update history.
- Email notifications and reminders.
- Analytics and visual reports.

## Author

**Rahul Kumar**

GitHub: [Rahul-kr88](https://github.com/Rahul-kr88)

---

If you found this project useful, consider giving the repository a star!