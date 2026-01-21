const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Load and parse CSV data
let visaData = [];
let countries = [];

function loadVisaData() {
  const csvPath = path.join(__dirname, 'passport-index-tidy.csv');
  const csvContent = fs.readFileSync(csvPath, 'utf-8');
  const lines = csvContent.split('\n');
  
  // Skip header
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const [passport, destination, requirement] = line.split(',');
    if (passport && destination && requirement) {
      visaData.push({ passport, destination, requirement });
    }
  }
  
  // Get unique countries
  const countrySet = new Set();
  visaData.forEach(item => {
    countrySet.add(item.passport);
    countrySet.add(item.destination);
  });
  countries = Array.from(countrySet).sort();
  
  console.log(`Loaded ${visaData.length} visa requirements for ${countries.length} countries`);
}

loadVisaData();

// API Routes
app.get('/api/countries', (req, res) => {
  res.json(countries);
});

app.get('/api/visa-requirement', (req, res) => {
  const { passport, destination } = req.query;
  
  if (!passport || !destination) {
    return res.status(400).json({ error: 'Both passport and destination are required' });
  }
  
  const requirement = visaData.find(
    item => item.passport === passport && item.destination === destination
  );
  
  if (requirement) {
    res.json(requirement);
  } else {
    res.status(404).json({ error: 'Visa requirement not found' });
  }
});

app.get('/api/visa-free-countries', (req, res) => {
  const { passport } = req.query;
  
  if (!passport) {
    return res.status(400).json({ error: 'Passport country is required' });
  }
  
  const visaFreeDestinations = visaData.filter(item => {
    if (item.passport !== passport) return false;
    
    const req = item.requirement.toLowerCase();
    // Include visa-free, visa on arrival, and numeric days (e.g., "90", "30")
    return req === 'visa free' || 
           req === 'visa on arrival' || 
           !isNaN(parseInt(item.requirement));
  });
  
  res.json(visaFreeDestinations);
});

app.get('/api/all-requirements', (req, res) => {
  const { passport } = req.query;
  
  if (!passport) {
    return res.status(400).json({ error: 'Passport country is required' });
  }
  
  const requirements = visaData.filter(item => item.passport === passport);
  
  // Categorize requirements
  const categorized = {
    visaFree: [],
    visaOnArrival: [],
    eta: [],
    eVisa: [],
    visaRequired: [],
    noAdmission: []
  };
  
  requirements.forEach(item => {
    const req = item.requirement.toLowerCase();
    if (req === 'visa free' || !isNaN(parseInt(item.requirement))) {
      categorized.visaFree.push(item);
    } else if (req === 'visa on arrival') {
      categorized.visaOnArrival.push(item);
    } else if (req === 'eta') {
      categorized.eta.push(item);
    } else if (req === 'e-visa') {
      categorized.eVisa.push(item);
    } else if (req === 'no admission') {
      categorized.noAdmission.push(item);
    } else {
      categorized.visaRequired.push(item);
    }
  });
  
  res.json({
    passport,
    total: requirements.length,
    categories: categorized,
    counts: {
      visaFree: categorized.visaFree.length,
      visaOnArrival: categorized.visaOnArrival.length,
      eta: categorized.eta.length,
      eVisa: categorized.eVisa.length,
      visaRequired: categorized.visaRequired.length,
      noAdmission: categorized.noAdmission.length
    }
  });
});

app.listen(PORT, () => {
  console.log(`Visa Checker API running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to use the app`);
});
