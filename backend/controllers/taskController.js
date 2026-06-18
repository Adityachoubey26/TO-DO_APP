const Task = require('../models/Task');

// @desc    Get all tasks for user
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.user.id });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve tasks from the mainframe database.' });
  }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, tags, subtasks } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title description is required.' });
    }

    const newTask = await Task.create({
      userId: req.user.id,
      title,
      description: description || '',
      status: status || 'todo',
      priority: priority || 'medium',
      dueDate: dueDate || '',
      tags: tags || [],
      subtasks: subtasks || []
    });

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to deploy new task sequence.' });
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ error: 'Task unit not found.' });
    }

    // Authorization check
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized to modify this task node.' });
    }

    // Build update object dynamically to support partial updates
    const updateFields = {};
    const allowedFields = ['title', 'description', 'status', 'priority', 'dueDate', 'tags', 'subtasks'];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateFields[field] = req.body[field];
      }
    });

    const updatedTask = await Task.findByIdAndUpdate(
      taskId,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update task records.' });
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ error: 'Task unit not found.' });
    }

    // Authorization check
    if (task.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized to erase this task node.' });
    }

    await Task.findByIdAndDelete(taskId);

    res.json({ message: 'Task deleted successfully', id: taskId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to erase task data.' });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
