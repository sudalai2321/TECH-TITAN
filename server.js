const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const registrationsFile = path.join(__dirname, 'registrations.json');

// Helper: Load registrations from file
function loadRegistrations() {
  if (!fs.existsSync(registrationsFile)) {
    return [];
  }
  const data = fs.readFileSync(registrationsFile, 'utf-8');
  return JSON.parse(data);
}

// Helper: Save registrations to file
function saveRegistrations(registrations) {
  fs.writeFileSync(registrationsFile, JSON.stringify(registrations, null, 2));
}

app.post('/register', (req, res) => {
  const { name, email, event } = req.body;

  if (!name || !email || !event) {
    return res.status(400).json({ message: 'Please fill all required fields.' });
  }

  const registrations = loadRegistrations();

  // Optional: You can add duplicate check or validation here

  registrations.push({ name, email, event, registeredAt: new Date().toISOString() });
  saveRegistrations(registrations);

  res.json({ message: 'Registration successful!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
