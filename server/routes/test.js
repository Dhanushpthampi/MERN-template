const express = require('express');
const router = express.Router();
const TestModel = require('../models/TestModel');

// GET all test entries
router.get('/', async (req, res) => {
  try {
    const tests = await TestModel.find();
    res.json(tests);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST a new test entry
router.post('/', async (req, res) => {
  try {
    const { name, value } = req.body;
    const newEntry = new TestModel({ name, value });
    await newEntry.save();
    res.status(201).json(newEntry);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
