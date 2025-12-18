// src/context/TaskContect.tsx

// Creating a context to manage tasks globally in the app
// holds tasks arrays
// has helper functions for CRUD operations on tasks. getById, create, update, delete


import React, { createContext, useContext, useMemo, useState } from "react";
import type { Task, TaskInput } from "../models/Task.model";

// defining the shape of the context value
type TasksContextValue = {
    tasks: Task[];
    getById: (id: string) => Task | undefined;
    createTask: (input: TaskInput) => Task;
    updateTask: (id: string, input: TaskInput) => void;
    deleteTask: (id: string) => void;
};

// creating the context with undefined as default value
const TaskContext = createContext<TasksContextValue | undefined>(undefined);

// Simple data top start with
const initialTasks: Task[] = [
    { id: "1", title: "Task 1", description: "This is Task 1", status: "OPEN" },
    { id: "2", title: "Task 2", description: "", status: "IN_PROGRESS" },
    { id: "3", title: "Task 3", description: "This is Task 3", status: "DONE" },
];

// generates IDs for new tasks
const makeId = () => crypto.randomUUID();

// Provider component to wrap the app and provide task context
// stores tasks in React state (useState)
export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);

    // builds the context value with memoization
    // has CRUD functions
    const value = useMemo<TasksContextValue>(() => {
        const getById = (id: string) => tasks.find((t) => t.id === id);

        const createTask = (input: TaskInput) => {
            const newTask: Task = { id: makeId(), ...input };
            setTasks((prev) => [newTask, ...prev]);
            return newTask;
        };

        const updateTask = (id: string, input: TaskInput) => {
            setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...input } : t)));
        };

        const deleteTask = (id: string) => {
            setTasks((prev) => prev.filter((t) => t.id !== id));
        };

        return { tasks, getById, createTask, updateTask, deleteTask };
    }, [tasks]);

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
    };

// Typed hook so every component gets type-safe access
// the pagescalll thishook, useTasks, they get the task ad function, it renders TaskCard/ TaskForm, then those trigger create/ update functions
export const useTasks = () => {
    const ctx = useContext(TaskContext);
    // safety check
    if (!ctx) throw new Error("useTasks must be used inside <TasksProvider>");
    return ctx;
};