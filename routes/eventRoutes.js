const express = require('express');
const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent
} = require('../controllers/eventController');

const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

//  Organizer creates new event
router.post('/', auth, roleCheck('organizer'), createEvent);

//  Members can view all public events
router.get('/', auth, getAllEvents);

//  View specific event
router.get('/:id', auth, getEventById);

//  Organizer updates event they created
router.put('/:id', auth, roleCheck('organizer'), updateEvent);

//  Organizer deletes event they created
router.delete('/:id', auth, roleCheck('organizer'), deleteEvent);

module.exports = router;
