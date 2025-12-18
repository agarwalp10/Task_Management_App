// src/pages/CallbackPage.tsx

// Page shown during authentication callback process
// displays a simple message indicating sign-in is in progress
// this avoids any confusing blank screens during redirects

const CallbackPage: React.FC = () => {
    return (
        <div style={{ padding: 16 }}>
            <h2>Signing you in...</h2>
        </div>
    );
};

export default CallbackPage;