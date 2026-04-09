const taskModel = require('../models/taskModel');

const getTasks = (req, res) => {
    try {
        const tasks = taskModel.getAllTasks();
        // simulate slow network optionally, or just return
        res.status(200).json({ success: true, data: tasks });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error retrieving tasks.' });
    }
};

const createTask = (req, res) => {
    try {
        const { title } = req.body;
        if (!title || typeof title !== 'string' || title.trim() === '') {
            return res.status(400).json({ success: false, message: 'Title is required and must be a non-empty string.' });
        }
        
        const newTask = taskModel.addTask(title.trim());
        res.status(201).json({ success: true, data: newTask });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error creating task.' });
    }
};

const updateTask = (req, res) => {
    try {
        const { id } = req.params;
        const { completed, title } = req.body;
        
        if (completed === undefined && title === undefined) {
            return res.status(400).json({ success: false, message: 'Provide completed status or title to update.' });
        }
        
        let updatedTask = null;
        
        if (completed !== undefined) {
            if (typeof completed !== 'boolean') {
                 return res.status(400).json({ success: false, message: 'Completed must be a boolean.' });
            }
            updatedTask = taskModel.updateTaskStatus(id, completed);
        }

        if (title !== undefined) {
             if (typeof title !== 'string' || title.trim() === '') {
                  return res.status(400).json({ success: false, message: 'Title must be a non-empty string.' });
             }
             updatedTask = taskModel.updateTaskTitle(id, title.trim());
        }

        if (!updatedTask) {
            return res.status(404).json({ success: false, message: 'Task not found.' });
        }

        res.status(200).json({ success: true, data: updatedTask });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error updating task.' });
    }
};

const deleteTask = (req, res) => {
    try {
        const { id } = req.params;
        const isDeleted = taskModel.deleteTask(id);
        
        if (!isDeleted) {
             return res.status(404).json({ success: false, message: 'Task not found.' });
        }
        
        res.status(200).json({ success: true, message: 'Task deleted successfully.' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error deleting task.' });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask
};
