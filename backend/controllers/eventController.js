const Event = require('../models/Event');

// @desc    Get all user events
// @route   GET /api/events
// @access  Private
const getEvents = async (req, res) => {
  try {
    const events = await Event.find({ userId: req.user.id });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve temporal events.' });
  }
};

// @desc    Create a new event
// @route   POST /api/events
// @access  Private
const createEvent = async (req, res) => {
  try {
    const { title, date, type, description } = req.body;

    if (!title || !date) {
      return res.status(400).json({ error: 'Title and date fields are required.' });
    }

    const newEvent = await Event.create({
      userId: req.user.id,
      title,
      date,
      type: type || 'personal',
      description: description || ''
    });

    res.status(201).json(newEvent);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to initialize event sequence.' });
  }
};

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private
const updateEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ error: 'Event sequence node not found.' });
    }

    // Authorization check
    if (event.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized to modify this event buffer.' });
    }

    // Build update object dynamically to support partial updates
    const updateFields = {};
    const allowedFields = ['title', 'date', 'type', 'description'];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateFields[field] = req.body[field];
      }
    });

    const updatedEvent = await Event.findByIdAndUpdate(
      eventId,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    res.json(updatedEvent);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Failed to update event logs.' });
  }
};

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private
const deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ error: 'Event sequence node not found.' });
    }

    // Authorization check
    if (event.userId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'Unauthorized to delete this event buffer.' });
    }

    await Event.findByIdAndDelete(eventId);

    res.json({ message: 'Event successfully terminated', id: eventId });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete event sequence.' });
  }
};

module.exports = {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent
};
