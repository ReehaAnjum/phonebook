const express = require('express');
const router = express.Router();
const Contact = require('../models/contact');

// --------------------
// Email Validation Helper
// --------------------
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// --------------------
// GET all contacts
// --------------------
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().collation({ locale: 'en', strength: 2 }).sort({ name: 1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --------------------
// ADD contact (FULL validation)
// --------------------
router.post('/', async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    // Empty validation
    if (!name || !phone) {
      return res.status(400).json({
        message: 'Name and phone number are required'
      });
    }

    // Phone number length validation
    if (phone.replace(/\D/g, '').length < 10) {
      return res.status(400).json({
        message: 'Phone number must have at least 10 digits'
      });
    }

    // Email validation (if provided)
    if (email && !validateEmail(email)) {
      return res.status(400).json({
        message: 'Please enter a valid email address'
      });
    }

    // Duplicate phone check
    const phoneExists = await Contact.findOne({ phone: phone.trim() });
    if (phoneExists) {
      return res.status(409).json({
        message: 'This phone number is already saved'
      });
    }

    // Duplicate name check (case-insensitive)
    const nameExists = await Contact.findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, 'i') }
    });

    if (nameExists) {
      return res.status(409).json({
        message: 'Contact with this name already exists'
      });
    }

    // Save contact
    const contact = new Contact({
      name: name.trim(),
      phone: phone.trim(),
      email: email?.trim()
    });

    await contact.save();
    res.status(201).json(contact);

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --------------------
// UPDATE contact (FULL validation)
// --------------------
router.put('/:id', async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    // Empty validation
    if (!name || !phone) {
      return res.status(400).json({
        message: 'Name and phone number are required'
      });
    }

    // Phone number length validation
    if (phone.replace(/\D/g, '').length < 10) {
      return res.status(400).json({
        message: 'Phone number must have at least 10 digits'
      });
    }

    // Email validation (if provided)
    if (email && !validateEmail(email)) {
      return res.status(400).json({
        message: 'Please enter a valid email address'
      });
    }

    // Duplicate phone check (exclude current contact)
    const phoneDuplicate = await Contact.findOne({
      phone: phone.trim(),
      _id: { $ne: req.params.id }
    });

    if (phoneDuplicate) {
      return res.status(409).json({
        message: 'This phone number is already used by another contact'
      });
    }

    // Duplicate name check (exclude current contact)
    const nameDuplicate = await Contact.findOne({
      name: { $regex: new RegExp(`^${name.trim()}$`, 'i') },
      _id: { $ne: req.params.id }
    });

    if (nameDuplicate) {
      return res.status(409).json({
        message: 'Another contact with this name already exists'
      });
    }

    // Update contact
    await Contact.findByIdAndUpdate(
      req.params.id,
      {
        name: name.trim(),
        phone: phone.trim(),
        email: email?.trim()
      },
      { new: true }
    );

    res.json({ message: 'Contact updated successfully' });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --------------------
// DELETE contact
// --------------------
router.delete('/:id', async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: 'Contact deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
