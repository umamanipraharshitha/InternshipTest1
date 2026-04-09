let tasks = [
    {
        id: Date.now().toString(),
        title: "Complete full stack assignment",
        completed: false,
        createdAt: new Date().toISOString()
    }
];

const getAllTasks = () => {
    return tasks;
};

const addTask = (title) => {
    const newTask = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        title,
        completed: false,
        createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    return newTask;
};

const updateTaskStatus = (id, completed) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
        if (completed !== undefined) {
            task.completed = completed;
        }
        return task;
    }
    return null;
};

const updateTaskTitle = (id, title) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
        if (title !== undefined) {
            task.title = title;
        }
        return task;
    }
    return null;
};

const deleteTask = (id) => {
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== id);
    return tasks.length < initialLength;
};

module.exports = {
    getAllTasks,
    addTask,
    updateTaskStatus,
    updateTaskTitle,
    deleteTask
};
