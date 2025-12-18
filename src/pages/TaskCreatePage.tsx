// src/pages/TaskCreatePage.tsx

// Page for creating a new task
// uses TaskForm component for the form UI with no initial values

import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { useTasks } from "../context/TaskContect";
import type { TaskInput } from "../models/Task.model";


const TaskCreatePage: React.FC = () => {
    const navigate = useNavigate();
    const { createTask } = useTasks();

    const handleCreate = (values: TaskInput) => {
        const newTask = createTask(values);
        // after creating, navigate to the task detail page
        navigate(`/tasks/${newTask.id}`);
    };

    return (
        <Container className="py-3">
            <h1>Create Task</h1>
            {/* on submit, calls the createTask function from context */}
            <TaskForm submitLabel="Create" onSubmit={handleCreate} />
            {/* Button to cancel and navigate back to dashboard */}
            <Button className="mt-3" variant="secondary" onClick={() => navigate("/dashboard")}>
                Cancel
            </Button>
        </Container>
    );
};

export default TaskCreatePage;