# 📝 Task Management App  
**React + TypeScript + Auth0**

A task management application built with **React**, **TypeScript**, **React Router**, **React Context**, and **Auth0 authentication**.  
This project focuses on clean architecture, type safety, protected routing, and reusable UI components.

---

## 🚀 Project Features

- Authentication using Auth0
- Protected routes for authenticated users
- Task dashboard displaying all tasks
- Create new tasks
- Edit existing tasks
- View task details
- Delete tasks
- Type-safe task models and validation
- Reusable form and UI components

> **Note:** Tasks are stored in memory (client-side only). Refreshing the page will reset task data.

---

## Tech Stack

- **React** (Vite)
- **TypeScript**
- **React Router v6**
- **React Context API**
- **React Bootstrap**
- **Auth0**

---

## 📁 Project Structure
src/
├── components/ # Reusable UI and auth components
│ ├── Auth0Provider.tsx
│ ├── AuthenticationGuard.tsx
│ ├── LoginButton.tsx
│ ├── LogoutButton.tsx
│ ├── TaskCard.tsx
│ └── TaskForm.tsx
│
├── context/ # Global application state
│ └── TasksContext.tsx
│
├── models/ # TypeScript models and types
│ └── Task.model.ts
│
├── pages/ # Route-level pages
│ ├── HomePage.tsx
│ ├── DashboardPage.tsx
│ ├── TaskCreatePage.tsx
│ ├── TaskDetailPage.tsx
│ ├── TaskEditPage.tsx
│ └── CallbackPage.tsx
│
├── App.tsx # Route definitions
├── main.tsx # App bootstrapping & providers
├── App.css # Custom styling
└── index.css

---

## Project Architecture

This application follows a **layered frontend architecture**:

### Application Bootstrapping
**`main.tsx`** initializes the app and wraps it with providers:

BrowserRouter
└── Auth0ProviderWithNavigate
└── TasksProvider
└── App (Routes)

- **BrowserRouter** enables routing and navigation
- **Auth0Provider** provides authentication context
- **TasksProvider** provides global task state
- **App.tsx** defines application routes

---

### 2️Routing & Protected Pages

Routes are defined in **`App.tsx`** using React Router.

Protected routes are wrapped with **`AuthenticationGuard`**, which:
- Allows access only if the user is authenticated
- Redirects unauthenticated users to the home page

Protected routes include:
- `/dashboard`
- `/tasks/new`
- `/tasks/:taskId`
- `/tasks/:taskId/edit`

---

### Authentication Flow (Auth0)

1. User clicks **Log In**
2. Redirected to Auth0 hosted login
3. Auth0 redirects back to `/callback`
4. `onRedirectCallback` navigates user to `/dashboard`
5. Authenticated state is available via `useAuth0()`

---

### State Management (Tasks Context)

Tasks are managed globally using **React Context** in `TasksContext.tsx`.

#### Internal Task API

tasks: Task[]
getById(id): Task | undefined
createTask(input): Task
updateTask(id, input): void
deleteTask(id): void
Tasks are stored in React state
IDs are generated using crypto.randomUUID()
Context removes the need for prop drilling

---

### Pages and Components
Pages (/pages)
- Represent full screens
- Handle routing, navigation, and orchestration
- Call context functions to mutate data

Components (/components)
- Reusable UI building blocks
- Receive data and callbacks via props
- Do not directly manage global state

---

### Implementation Details
Task Model; Defined in Task.model.ts using TypeScript interfaces:
- Enforces valid task status values
- Separates stored data (Task) from form input (TaskInput)
Form Validation
- Implemented in TaskForm.tsx
- Title must be at least 2 characters
- Invalid submissions show inline error messages
Reusable Task Form
- Same form used for both Create and Edit pages
- Automatically updates when initial values change
Navigation
- useNavigate() is used for programmatic routing

---

### Setup and Installation
- node.js
- npm
- Auth0 Accoiunt
- Auth0 Configuration: create a single page application

Installation and Running the App
- git clone <your-repository-url>
- cd task-management-app
- npm install
- npm run dev
- http://localhost:5173






