const Model = require('../models/travlr');

// GET: /trips - returns all trips
const tripsList = async (req, res) => {
  try {
    const q = await Model.find({}).exec();

    if (!q) {
      return res.status(404).json({ message: 'No trips found' });
    }

    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET: /trips/:tripCode - returns one trip
const tripsFindByCode = async (req, res) => {
  try {
    const q = await Model.findOne({
      code: req.params.tripCode
    }).exec();

    if (!q) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};

// POST: /trips - adds a new trip
const tripsAddTrip = async (req, res) => {
  try {
    const newTrip = new Model({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });

    const savedTrip = await newTrip.save();

    return res.status(201).json(savedTrip);
  } catch (err) {
    return res.status(400).json({
      message: err.message
    });
  }
};

// PUT: /trips/:tripCode - updates an existing trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const updatedTrip = await Model.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
      },
      {
        new: true,
        runValidators: true
      }
    ).exec();

    if (!updatedTrip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(200).json(updatedTrip);
  } catch (err) {
    return res.status(400).json({
      message: err.message
    });
  }
};

// DELETE: /trips/:tripCode - deletes an existing trip
const tripsDeleteTrip = async (req, res) => {
  try {
    const deletedTrip = await Model.findOneAndDelete({
      code: req.params.tripCode
    }).exec();

    if (!deletedTrip) {
      return res.status(404).json({
        message: 'Trip not found'
      });
    }

    return res.status(204).send();
  } catch (err) {
    return res.status(500).json({
      message: err.message
    });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};