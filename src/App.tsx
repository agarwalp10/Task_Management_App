//App.tsx

// Defining the main application routes and integrating authentication guards

import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import TaskCreatePage from "./pages/TaskCreatePage";
import TaskDetailPage from "./pages/TaskDetailPage";
import TaskEditPage from "./pages/TaskEditPage";
import CallbackPage from "./pages/CallbackPage";
import "./App.css"

import AuthenticationGuard from "./components/AuthenticationGuard";

// Main application component defining routes
const App: React.FC = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/callback" element={<CallbackPage />} />

      {/* Protected routes wrapped with AuthenticationGuard */}
      <Route
        path="/dashboard"
        element={
          // Protecting the DashboardPage with AuthenticationGuard, note loggedin --> "/", if loggedin go to dashboard
          <AuthenticationGuard>
            <DashboardPage />
          </AuthenticationGuard>
        }
      />

      <Route
        path="/tasks/new"
        element={
          <AuthenticationGuard>
            <TaskCreatePage />
          </AuthenticationGuard>
        }
      />

      <Route
        path="/tasks/:taskId"
        element={
          <AuthenticationGuard>
            <TaskDetailPage />
          </AuthenticationGuard>
        }
      />

      <Route
        path="/tasks/:taskId/edit"
        element={
          <AuthenticationGuard>
            <TaskEditPage />
          </AuthenticationGuard>
        }
      />


      {/* Catch-all route for undefined paths */}
      <Route path="*" element={<div>Not Found</div>} />
    </Routes>
  );
};

export default App;

