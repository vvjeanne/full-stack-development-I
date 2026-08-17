const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');
const usersController = require('../controllers/users');
const authenticateJWT = require('../middleware/auth');

// GET all trips
router.get('/trips', tripsController.tripsList);

// GET one trip by code
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// POST a new trip - authentication required
router.post('/trips', authenticateJWT, tripsController.tripsAddTrip);

// PUT/update an existing trip - authentication required
router.put('/trips/:tripCode', authenticateJWT, tripsController.tripsUpdateTrip);

// DELETE an existing trip - authentication required
router.delete('/trips/:tripCode', authenticateJWT, tripsController.tripsDeleteTrip);

// POST: register a new user
router.post('/users/register', usersController.register);

// POST: log in an existing user
router.post('/users/login', usersController.login);

module.exports = router;