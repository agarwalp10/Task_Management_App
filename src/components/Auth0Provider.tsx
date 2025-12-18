// src/components/Auth0Provider.tsx

// Wraps the application with Auth0Provider to handle authentication
// so the whole app has access to Auth0 context.

import React from "react";
import { Auth0Provider } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

// Handles navigation after Auth0 redirects back to the app
type Auth0ProviderWithNavigateProps = {
    children: React.ReactNode;
};

// Auth0ProviderWithNavigate component
// useNavigate hook to programmatically navigate after login
export const Auth0ProviderWithNavigate: React.FC<Auth0ProviderWithNavigateProps> = ({
    children,
    }) => {
    const navigate = useNavigate();
    const domain = "dev-e7rksg4jxa4zqh5w.us.auth0.com";
    const clientId = "m0qqHPDozeFpwmwDvreEUaDAFX3JkCpn" ;
    const redirectUri = "http://localhost:5173/callback"; 

    // Function to handle redirection after login
    // after login redirect to the page user intended to visit
    const onRedirectCallback = (appState: any) => {
        navigate((appState && appState.returnTo) || window.location.pathname);
    };
    
    // Ensure required Auth0 parameters are present, if not return null
    if (!(domain && clientId && redirectUri)) {
        return null;
    }

    // Wrap children with Auth0Provider
    return (
        <Auth0Provider
            domain={domain}
            clientId={clientId}
            authorizationParams={{
                redirect_uri: redirectUri,
                scope: "openid profile email",
            }}
            onRedirectCallback={onRedirectCallback}
            cacheLocation="localstorage"
            >
            {children}
        </Auth0Provider>
    );
};

export default Auth0ProviderWithNavigate;