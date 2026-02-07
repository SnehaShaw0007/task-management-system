# task-management-system
# Task Management System

A full-stack Task Management web application built using React and Spring Boot.  
Users can create, view, update, and delete tasks through REST APIs.

---

## Tech Stack

Frontend:
- React
- React Router
- Axios
- HTML, CSS, JavaScript

Backend:
- Spring Boot
- Spring Web
- Spring Data JPA

Database:
- MySQL / H2

Tools:
- Spring Tool Suite (STS)
- Postman
- VS Code

---

## Features

- Create Task
- View All Tasks
- View Task Details
- Update Task
- Delete Task
- REST API integration

---

## API Endpoints

| Method | Endpoint        | Description        |
|--------|----------------|-------------------|
| GET    | /tasks         | Get all tasks     |
| GET    | /tasks/{id}    | Get task by ID    |
| POST   | /tasks         | Create task       |
| PUT    | /tasks/{id}    | Update task       |
| DELETE | /tasks/{id}    | Delete task       |

---

## How to Run

Backend:
- Run Spring Boot application
- Server runs on: http://localhost:8080

Frontend:
- Navigate to client folder
- Run:
  npm install
  npm start
- Runs on: http://localhost:3000

---

## Architecture

React frontend communicates with Spring Boot backend using REST APIs.  
Data is exchanged in JSON format and persisted using JPA.

---

## Author

Sneha Shaw
