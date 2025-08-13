const express = require('express');
const router = express.Router();
const { teamMembers, events, contactSubmissions } = require('../data');

router.get('/', (req, res) => {
    const upcomingEvents = events.slice(0, 2);
    res.render('pages/home', { upcomingEvents });
});

router.get('/about', (req, res) => {
    res.render('pages/about', { teamMembers });
});

router.get('/events', (req, res) => {
    res.render('pages/events', { events });
});

router.get('/contact', (req, res) => {
    res.render('pages/contact');
});

router.post('/contact', (req, res) => {
    contactSubmissions.push(req.body);
    res.redirect('/thankyou');
});

router.get('/thankyou', (req, res) => {
    res.render('pages/thankyou');
});

module.exports = router;
