// src/models/Task.model.ts

// creating a type/ model for Task entity
// allows components to share consistent types/ data structures throughout the app

// union type for Task status
export type TaskStatus = 'OPEN' | 'IN_PROGRESS' | 'DONE';

// Task interface
export interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
}

// Input type for creating/updating a task, for form handling
export type TaskInput = {
    title: string;
    description: string;
    status: TaskStatus;
};
