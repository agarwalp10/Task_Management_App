// src/main.tsx

// Entry point of the React application
// sets up routing, authentication provider, and task context provider
// mounts React into the root DOM element

import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

import { Auth0ProviderWithNavigate } from "./components/Auth0Provider";
import { TasksProvider } from "./context/TaskContect";

// Render the application with necessary providers
// wrapping App with providers for routing, authentication, and task state
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <BrowserRouter>
    <Auth0ProviderWithNavigate>
      <TasksProvider>
        <App />
      </TasksProvider>
    </Auth0ProviderWithNavigate>
  </BrowserRouter>
);