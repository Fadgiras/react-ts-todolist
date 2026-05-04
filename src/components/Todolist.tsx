import { useState } from "react";
import Task from "../models/Task";
import TaskDeleteConfirm from "./TaskDeleteConfirm";
import TaskEdit from "./TaskEdit";
import TaskLine from "./TaskLine";
import TaskList from "./TaskList";
import StorageService from "../services/StorageService";
import moment from "moment";

moment.locale("fr");
const date = new Date();
const defaultTask = new Task(
    0,
    "Task title",
    "category",
    moment(date.toLocaleDateString(), "DD-MM-YYYY").format("YYYY-MM-DD"),
    "Task Description"
);

export default function Todolist() {
    const [currentTask, setCurrentTask] = useState<Task>(defaultTask);
    const [mode, setMode] = useState<string>("List");

    const taskList = new StorageService().getTasks().map((task) => (
        <TaskLine
            key={task.taskKey()}
            task={task}
            setCurrentTask={setCurrentTask}
            switchMode={setMode}
        />
    ));

    return (
        <div className="min-h-screen bg-gray-800 text-2xl text-gray-200 flex items-center flex-col">
            <div className="pt-2 w-1/2">
                <p className="text-start">Todo</p>
            </div>
            <TaskList
                task={defaultTask}
                mode={mode}
                setCurrentTask={setCurrentTask}
                switchMode={setMode}
            >
                {taskList}
            </TaskList>
            <TaskEdit task={currentTask} mode={mode} switchMode={setMode} />
            <TaskDeleteConfirm task={currentTask} mode={mode} switchMode={setMode} />
        </div>
    );
}
