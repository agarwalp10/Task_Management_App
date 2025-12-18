// src/components/TaskForm.tsx
// Creating a form component for creating and editing tasks, a reusable form
// 


import { useEffect, useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import type { Task, TaskStatus, TaskInput } from '../models/Task.model';

// defining props for TaskForm component
type TaskFormProps = {
    // optional initial values for editing existing task
    initialValues?: Task;       
    onSubmit: (values: TaskInput) => void;
    submitLabel: string;
};

// Creating the form component for creating/editing tasks
// manages its own state for form fields and validation for title, description, status, error
const TaskForm: React.FC<TaskFormProps> = ({ initialValues, onSubmit, submitLabel }) => {
    const [title, setTitle] = useState(initialValues?.title ?? "");
    const [description, setDescription] = useState(initialValues?.description ?? "");
    const [status, setStatus] = useState<TaskStatus>(initialValues?.status ?? "OPEN");
    const [error, setError] = useState("");

    // Effect to update form fields when initialValues change (for editing existing task)
    useEffect(() => {
        setTitle(initialValues?.title ?? "");
        setDescription(initialValues?.description ?? "");
        setStatus(initialValues?.status ?? "OPEN");
        setError("");
    }, [initialValues]);

    // validating title field to be at least 2 characters
    const validate = (): string | null => {
        if (title.trim().length < 2) return "Title must be at least 2 characters.";
        return null;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const err = validate();
        if (err) return setError(err);

        setError("");
        onSubmit({
            title: title.trim(),
            description: description.trim(),
            status,
        });
    };




    // rendering the form
    return (
        <Form onSubmit={handleSubmit}>
        {error && <Alert variant="danger">{error}</Alert>}

        {/* title */}
        <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter task title"
            />
        </Form.Group>

        {/* description */}
        <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional description"
            />
        </Form.Group>

        {/* status */}
        <Form.Group className="mb-3">
            <Form.Label>Status</Form.Label>
            <Form.Select
                value={status}
                // prevents type mismatch by asserting value as TaskStatus
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                >
                <option value="OPEN">OPEN</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="DONE">DONE</option>
            </Form.Select>
        </Form.Group>

        <Button type="submit">{submitLabel}</Button>
        </Form>
    );
};

export default TaskForm;