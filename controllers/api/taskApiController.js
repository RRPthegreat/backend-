const Task = require('../../models/Task');

// 1. GET: Fetch all tasks with details (in JSON format)
exports.getAllTasks = async (req, res) => {
    try {
        const filenames = await Task.getAll();
        const tasks = await Promise.all(
            filenames.map(async (filename) => {
                return await Task.getByName(filename);
            })
        );
        res.status(200).json({ success: true, count: tasks.length, data: tasks });
    } catch (err) {
        console.error("API Error - GetAllTasks:", err);
        res.status(500).json({ success: false, error: err.message });
    }
};

// 2. GET: Read single task details
exports.getTask = async (req, res) => {
    try {
        const task = await Task.getByName(req.params.filename);
        res.status(200).json({ success: true, data: task });
    } catch (err) {
        console.error("API Error - GetOneTask:", err);
        res.status(404).json({ success: false, error: "Task not found" });
    }
};

// 3. POST: Create a new task
exports.createTask = async (req, res) => {
    try {
        const { title, details } = req.body;
        if (!title) {
            return res.status(400).json({ success: false, error: "Title parameter is required." });
        }
        const filename = await Task.create(title, details);
        const task = await Task.getByName(filename);
        res.status(201).json({ success: true, data: task });
    } catch (err) {
        console.error("API Error - CreateTask:", err);
        res.status(500).json({ success: false, error: err.message });
    }
};

// 4. PUT: Update active task title & details content
exports.updateTask = async (req, res) => {
    try {
        const filename = req.params.filename;
        const { title, details } = req.body;

        let newTitle = title || filename.replace('.txt', '').split('_').join(' ');
        const updatedFilename = await Task.update(filename, newTitle, details);
        const task = await Task.getByName(updatedFilename);

        res.status(200).json({ success: true, data: task });
    } catch (err) {
        console.error("API Error - UpdateTask:", err);
        res.status(500).json({ success: false, error: err.message });
    }
};

// 5. DELETE: Delete task from storage
exports.deleteTask = async (req, res) => {
    try {
        const filename = req.params.filename;
        await Task.delete(filename);
        res.status(200).json({ success: true, message: `Task '${filename}' deleted successfully.` });
    } catch (err) {
        console.error("API Error - DeleteTask:", err);
        res.status(500).json({ success: false, error: err.message });
    }
};
