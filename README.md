# Construction Management System

A full-stack web-based Construction Management System developed to simplify and automate construction project operations. The system helps manage projects, labor records, materials, expenses, and generate reports through a centralized platform.

## Project Overview

Managing construction projects manually can lead to data duplication, calculation errors, and difficulty in tracking resources. This system provides a digital solution that allows construction companies to efficiently manage their daily activities.

The application is developed using the MERN Stack and provides an easy-to-use interface for managing construction-related information.

## Features

### Project Management
- Create, update, view, and delete construction projects
- Track project details efficiently

### Labor Management
- Add and manage labor records
- Store labor roles, wages, and contact details
- Update and delete labor information

### Material Management
- Manage construction materials
- Track material costs and quantities
- Maintain material records

### Expense Management
- Record project expenses
- Monitor spending details
- Manage financial records

### Reports
- Generate project-related reports
- View summarized information for better decision making

### Dashboard
- Overview of important project information
- Quick access to system modules

## Technologies Used

### Frontend
- React.js
- Tailwind CSS
- JavaScript
- Axios
- React Router

### Backend
- Node.js
- Express.js
- REST API

### Database
- MongoDB Atlas

### Tools
- Visual Studio Code
- Git
- GitHub

## System Architecture

The system follows a client-server architecture:

Frontend (React.js)  
⬇️  
Backend API (Node.js + Express.js)  
⬇️  
Database (MongoDB)

## Database

The system uses MongoDB as the database for storing:

- Project information
- Labor records
- Material details
- Expense records
- Report data

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/awaiskhan-coder/C-M-S

Go to the backend folder:
cd backend
npm install

Create a .env file and add your MongoDB connection string:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Start backend:
npm run dev

Go to frontend:
cd frontend
npm install
npm run dev


Construction-Management-System

├── frontend
│   ├── components
│   ├── pages
│   ├── services
│   └── assets
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   └── server.js
│
└── README.md

Author
Awais Ahmad Khan

BS Information Technology
Agriculture University Peshawar
