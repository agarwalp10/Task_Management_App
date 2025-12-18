// src/components/LoginButton.tsx

// LoginButton component to trigger Auth0 login

import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "react-bootstrap";

const LoginButton: React.FC = () => {
    // Use Auth0 hook to get login function and authentication status
    const { loginWithRedirect, isAuthenticated } = useAuth0();
    // If already authenticated, do not show the login button
    if (isAuthenticated) return null;

    return (
        <Button
            // Trigger login on button click
            onClick={() =>
                loginWithRedirect({
                // where the user should be redirected after login
                appState: { returnTo: "/dashboard" },
                })
            }
            >
            Log In
        </Button>
    );
};

export default LoginButton;
