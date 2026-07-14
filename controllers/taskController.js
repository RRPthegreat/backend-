const Task = require('../models/Task');

// Renders list page
exports.index = async (req, res) => {
    try {
        const files = await Task.getAll();
        res.render("index", { files });
    } catch (err) {
        console.error("Error loading web index:", err);
        res.status(500).send("Error reading tasks");
    }
};

// Creates task from form body
exports.create = async (req, res) => {
    try {
        await Task.create(req.body.title, req.body.details);
        res.redirect("/");
    } catch (err) {
        console.error("Error creating web task:", err);
        res.status(500).send("Error creating task");
    }
};

// Shows single task details
exports.show = async (req, res) => {
    try {
        const task = await Task.getByName(req.params.filename);
        res.render("show", { filename: task.filename, filedata: task.details });
    } catch (err) {
        console.error("Error viewing web task:", err);
        res.status(404).send("Task not found");
    }
};

// Renders the edit view configuration panel
exports.edit = async (req, res) => {
    try {
        const task = await Task.getByName(req.params.filename);
        res.render("edit", { filename: task.filename, filedata: task.details });
    } catch (err) {
        console.error("Error loading web edit page:", err);
        res.status(404).send("Task not found");
    }
};

// Updates task from form body submission
exports.update = async (req, res) => {
    try {
        await Task.update(req.body.previous, req.body.newTitle, req.body.details);
        res.redirect("/");
    } catch (err) {
        console.error("Error updating web task:", err);
        res.status(500).send("Error updating task");
    }
};

// Deletes task and redirs to index
exports.delete = async (req, res) => {
    try {
        await Task.delete(req.params.filename);
        res.redirect("/");
    } catch (err) {
        console.error("Error deleting web task:", err);
        res.status(500).send("Error deleting task");
    }
};
