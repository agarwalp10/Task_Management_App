// src/pages/HomePage.tsx

// Homepage is the public landing page, shows app title and login/logout buttons
// imports the LoginButton and LogoutButton components

import { Col, Container } from "react-bootstrap";
import LoginButton from "../components/LoginButton";
import LogoutButton from "../components/LogoutButton";


const HomePage: React.FC = () => {
    return (
        <Container className="py-4">
            <Col>
                <h1>Task App</h1>
                <p>Please log in to manage tasks.</p>
                <div className="d-flex gap-2">
                    <LoginButton />
                    <LogoutButton />
                </div>
            </Col>
        </Container>
    );
};

export default HomePage;