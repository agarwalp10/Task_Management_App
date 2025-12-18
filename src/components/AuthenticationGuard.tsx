// src/components/AuthenticationGuard.tsx

// Protects routes by checking if the user is authenticated
// Redirects unauthenticated users to the home page
// if authenticated, renders the child components

import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Navigate } from "react-router-dom";

const AuthenticationGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { isAuthenticated, isLoading } = useAuth0();

    if (isLoading) return <div>Loading...</div>;
    if (!isAuthenticated) return <Navigate to="/" replace />;

    return <>{children}</>;
};

export default AuthenticationGuard;