const Note = require('../models/Note');

// @desc    Get all user notes
// @route   GET /api/notes
// @access  Private
const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ userId: req.user.id }).sort({ updatedAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve cognitive notes from database.' });
  }
};

// @desc    Create a new note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
  try {
    const { title, content, category, pinned } = req.body;

    const newNote = await Note.create({
      userId: req.user.id,
      title: title || 'Untitled note',
      content: content || '',
      category: category || 'General',
      pinned: pinned || false
    });

    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to capture neural thought.' });
  }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findById(noteId);

    if (!note) {
      return res.status(404).json({ error: 'Note unit not found.' });
    }

    // Authorization check
    if (note.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized to modify this note.' });
    }

    // Build update object dynamically to support partial updates
    const updateFields = {};
    const allowedFields = ['title', 'content', 'category', 'pinned'];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateFields[field] = req.body[field];
      }
    });

    const updatedNote = await Note.findByIdAndUpdate(
      noteId,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update note.' });
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  try {
    const noteId = req.params.id;
    const note = await Note.findById(noteId);

    if (!note) {
      return res.status(404).json({ error: 'Note unit not found.' });
    }

    // Authorization check
    if (note.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized to delete this note.' });
    }

    await Note.findByIdAndDelete(noteId);

    res.json({ message: 'Note wiped successfully', id: noteId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to erase note data.' });
  }
};

module.exports = {
  getNotes,
  createNote,
  updateNote,
  deleteNote
};
