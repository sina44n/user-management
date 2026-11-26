
# User Management System

A User Management System built using React, Redux Toolkit, Tailwind CSS, Axios, and JSON Server.

## Features

### User Side
- User Registration and Login
- View Profile
- Edit Profile Details
- Upload and Change Profile Picture
- Change Password
- View Account Information
- Logout

### Admin Side
- Admin Login
- Admin Dashboard
- View All Users
- Search Users
- Filter Users
- View Individual User Details
- Edit User Details
- Delete Users
- Activate and Deactivate User Accounts
- Protected Admin Routes

## Technologies Used

- React
- Vite
- Redux Toolkit
- React Router DOM
- Tailwind CSS
- Axios
- JSON Server

## Installation

Clone the repository:

```bash
git clone https://github.com/sina44n/user-management.git
```

Navigate to the project folder:

```bash
cd user-management
```

Install dependencies:

```bash
npm install
```

## Run the Project

Start JSON Server:

```bash
npx json-server db.json --port 5000
```

Start React development server in another terminal:

```bash
npm run dev
```

## API

```text
http://localhost:5000/users
```

## Note

This project is built for learning purposes. JSON Server is used as a mock backend. Passwords are not securely hashed, so this implementation is not suitable for production use.
