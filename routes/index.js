var express = require('express');
var fs = require('fs');
var router = express.Router();

// Read trip data from JSON
var trips = JSON.parse(
  fs.readFileSync('./data/trips.json', 'utf8')
);

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Travlr Getaways' });
});

/* GET travel page. */
router.get('/travel', function(req, res, next) {
  res.render('travel', {
    title: 'Travel',
    trips: trips
  });
});

module.exports = router;