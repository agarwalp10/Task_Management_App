// src/pages/TaskEditPage.tsx

// Page for editing an existing task

import { Container, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import { useTasks } from "../context/TaskContect";
import type { TaskInput } from "../models/Task.model";

// reads taskId from URL params, fetches task details from context
const TaskEditPage: React.FC = () => {
    const navigate = useNavigate();
    const { taskId } = useParams();
    const { getById, updateTask } = useTasks();

    const task = taskId ? getById(taskId) : undefined;

    if (!taskId || !task) {
        return (
        <Container className="py-3">
            <h2>Task not found</h2>
            <Button onClick={() => navigate("/dashboard")}>Back</Button>
        </Container>
        );
    }

    const handleUpdate = (values: TaskInput) => {
        updateTask(taskId, values);
        navigate(`/tasks/${taskId}`);
    };

    return (
        <Container className="py-3">
            <h1>Edit Task</h1>
            {/* takes initialValues from the task and calls updateTask on submit */}
            <TaskForm initialValues={task} submitLabel="Save" onSubmit={handleUpdate} />
            <Button className="mt-3" variant="secondary" onClick={() => navigate(`/tasks/${taskId}`)}>
                Cancel
            </Button>
        </Container>
    );
};

export default TaskEditPage;