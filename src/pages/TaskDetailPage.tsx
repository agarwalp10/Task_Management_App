// src/pages/TaskDetailPage.tsx

// Page to show detailed information about a specific task when "view" is clicked
// includes options to edit or delete the task

import { Container, Button, Card } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContect";

// reads taskId from URL params, fetches task details from context
const TaskDetailPage: React.FC = () => {
    const navigate = useNavigate();
    const { taskId } = useParams();
    const { getById, deleteTask } = useTasks();

    const task = taskId ? getById(taskId) : undefined;

    // if task not found, show message, error handling
    if (!task) {
        return (
            <Container className="py-3">
                <h2>Task not found</h2>
                <Button onClick={() => navigate("/dashboard")}>Back</Button>
            </Container>
        );
    }

    return (
        <Container className="py-3">
            <Button className="mb-3" variant="secondary" onClick={() => navigate("/dashboard")}>
                Back
            </Button>

            <Card>
                <Card.Body>
                    <Card.Title>{task.title}</Card.Title>
                    <Card.Text>{task.description || "No Description Provided"}</Card.Text>
                    <Card.Text>
                        <strong>Status:</strong> {task.status}
                    </Card.Text>
                    {/* Buttons to edit or delete the task */}
                    <div className="d-flex gap-2">
                        <Button onClick={() => navigate(`/tasks/${task.id}/edit`)}>Edit</Button>
                        <Button
                            variant="danger"
                            onClick={() => {
                                deleteTask(task.id);
                                navigate("/dashboard");
                            }}
                            >
                            Delete
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default TaskDetailPage;