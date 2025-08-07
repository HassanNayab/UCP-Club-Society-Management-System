const Event = require('../models/Event');

//  Create event (organizer only)
const createEvent = async (req, res) => {
  const { title, description, date } = req.body;

  try {
    const event = new Event({
      title,
      description,
      date,
      organizerId: req.user._id,
      status: 'upcoming'
    });

    await event.save();
    res.status(201).json({ message: 'Event created successfully', event });
  } catch (error) {
    res.status(500).json({ message: 'Failed to create event' });
  }
};

//  Get all events
const getAllEvents = async (req, res) => {
  try {
    const user = req.user;

    let events;
    if (user.role === 'organizer') {
      events = await Event.find({ organizerId: user._id });
    } else {
      events = await Event.find(); // members can view all
    }

    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch events' });
  }
};

//  Get single event by ID
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching event' });
  }
};

//  Update event
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only update your own event' });
    }

    const { title, description, date, status } = req.body;
    event.title = title || event.title;
    event.description = description || event.description;
    event.date = date || event.date;
    event.status = status || event.status;

    await event.save();
    res.json({ message: 'Event updated successfully', event });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update event' });
  }
};

//  Delete event
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) return res.status(404).json({ message: 'Event not found' });
    if (event.organizerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own event' });
    }

    await event.deleteOne();
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete event' });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent
};
