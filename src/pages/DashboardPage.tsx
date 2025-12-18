// src/coponents/DashboardPage.tsx

// DashboardPage shows list of tasks with options to view, edit, delete, and create new tasks
// this is a "controller page"
// connects global state (context) + UI components (TaskCard) + routing (useNavigate)

import { Container, Stack, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import TaskCard from "../components/TaskCard";
// import the useTasks hook from TaskContext reading tasks and deleteTask function
import { useTasks } from "../context/TaskContect";

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { tasks, deleteTask } = useTasks();

    return (
        <Container className="py-3">
            <div className="d-flex justify-content-between align-items-center">
                <h1>Task Dashboard</h1>
                {/* Button to navigate to new task creation page */}
                <Button onClick={() => navigate("/tasks/new")}>+ New Task</Button>
            </div>

            {/* Display tasks or a message if no tasks exist */}
            {tasks.length === 0 ? (
                <div className="mt-3">No tasks yet</div>
            ) : (
                <Stack direction="horizontal" className="flex-wrap">
                    {tasks.map((t) => (
                        <TaskCard
                        key={t.id}
                        task={t}
                        onView={() => navigate(`/tasks/${t.id}`)}
                        onEdit={() => navigate(`/tasks/${t.id}/edit`)}
                        onDelete={() => deleteTask(t.id)}
                        />
                    ))}
                </Stack>
            )}
        </Container>
    );
};

export default DashboardPage;