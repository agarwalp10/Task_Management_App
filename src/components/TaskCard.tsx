// src/components/TaskCard.tsx

// be able to display one task details in a card format
// just used to display, doesn't store any information
// summary of task
// this is a presentational component, just calls the functions passed as props

import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import type { Task } from '../models/Task.model';

// defining props for TaskCard componen
type TaskCardProps = {
    task: Task;
    onView: (taskId: string) => void;
    onEdit: (taskId: string) => void;
    onDelete: (taskId: string) => void;   
}

// TaskCard component to display task details
// using React.FC for functional component typing 
const TaskCard: React.FC<TaskCardProps> = ({ task, onView, onEdit, onDelete }) => {
    return (
        <Card style={{ width: "18rem" }} className="m-2">
            <Card.Body>
                <Card.Title>{task.title}</Card.Title>
                <Card.Text>{task.description || "No Description Provided"}</Card.Text>
                <Card.Text>
                    <strong>Status:</strong> {task.status}
                </Card.Text>

                <div className="d-flex gap-2">
                    <Button onClick={() => onView(task.id)}>View</Button>
                    <Button variant="secondary" onClick={() => onEdit(task.id)}>Edit</Button>
                    <Button variant="danger" onClick={() => onDelete(task.id)}>Delete</Button>
                </div>
            </Card.Body>
        </Card>
    );
};

export default TaskCard;