const API_URL = window.location.origin;

let countries = [];

// Load countries on page load
async function loadCountries() {
    try {
        const response = await fetch(`${API_URL}/api/countries`);
        countries = await response.json();
        
        populateSelect('passport', countries);
        populateSelect('destination', countries);
        populateSelect('passportAnalysis', countries);
    } catch (error) {
        console.error('Error loading countries:', error);
        alert('Failed to load country data. Please refresh the page.');
    }
}

function populateSelect(selectId, options) {
    const select = document.getElementById(selectId);
    options.forEach(country => {
        const option = document.createElement('option');
        option.value = country;
        option.textContent = country;
        select.appendChild(option);
    });
}

// Quick visa check
document.getElementById('checkBtn').addEventListener('click', async () => {
    const passport = document.getElementById('passport').value;
    const destination = document.getElementById('destination').value;
    const resultDiv = document.getElementById('result');
    
    if (!passport || !destination) {
        alert('Please select both passport and destination countries');
        return;
    }
    
    if (passport === destination) {
        resultDiv.className = 'result visa-free';
        resultDiv.textContent = '✓ You are a citizen of this country';
        resultDiv.classList.remove('hidden');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/visa-requirement?passport=${encodeURIComponent(passport)}&destination=${encodeURIComponent(destination)}`);
        
        if (!response.ok) {
            throw new Error('Visa requirement not found');
        }
        
        const data = await response.json();
        displayVisaRequirement(data.requirement, resultDiv);
    } catch (error) {
        console.error('Error:', error);
        resultDiv.className = 'result';
        resultDiv.textContent = 'Error: Could not fetch visa requirement';
        resultDiv.classList.remove('hidden');
    }
});

function displayVisaRequirement(requirement, element) {
    element.classList.remove('hidden');
    
    const req = requirement.toLowerCase();
    let className = 'result ';
    let message = '';
    
    if (req === 'visa free' || !isNaN(parseInt(requirement))) {
        className += 'visa-free';
        if (!isNaN(parseInt(requirement))) {
            message = `✓ Visa-Free for ${requirement} days`;
        } else {
            message = '✓ Visa-Free Entry';
        }
    } else if (req === 'visa on arrival') {
        className += 'visa-on-arrival';
        message = '✓ Visa on Arrival - You can get a visa when you land';
    } else if (req === 'eta') {
        className += 'eta';
        message = '⚠ Electronic Travel Authorization (eTA) Required - Apply online before travel';
    } else if (req === 'e-visa') {
        className += 'e-visa';
        message = '⚠ e-Visa Required - Apply online before travel';
    } else if (req === 'no admission') {
        className += 'no-admission';
        message = '✗ No Admission - Entry currently not permitted';
    } else {
        className += 'visa-required';
        message = '✗ Visa Required - Apply at embassy/consulate before travel';
    }
    
    element.className = className;
    element.textContent = message;
}

// Passport analysis
document.getElementById('analyzeBtn').addEventListener('click', async () => {
    const passport = document.getElementById('passportAnalysis').value;
    const analysisDiv = document.getElementById('analysis');
    
    if (!passport) {
        alert('Please select a passport to analyze');
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/api/all-requirements?passport=${encodeURIComponent(passport)}`);
        const data = await response.json();
        
        // Update stats
        document.getElementById('visaFreeCount').textContent = data.counts.visaFree;
        document.getElementById('voaCount').textContent = data.counts.visaOnArrival;
        document.getElementById('etaCount').textContent = data.counts.eta;
        document.getElementById('eVisaCount').textContent = data.counts.eVisa;
        document.getElementById('visaReqCount').textContent = data.counts.visaRequired;
        
        // Display visa-free countries
        const visaFreeList = document.getElementById('visaFreeList');
        visaFreeList.innerHTML = '';
        
        data.categories.visaFree
            .sort((a, b) => a.destination.localeCompare(b.destination))
            .forEach(item => {
                const chip = document.createElement('span');
                chip.className = 'chip';
                
                let text = item.destination;
                if (!isNaN(parseInt(item.requirement))) {
                    text += ` (${item.requirement} days)`;
                }
                chip.textContent = text;
                visaFreeList.appendChild(chip);
            });
        
        analysisDiv.classList.remove('hidden');
        analysisDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to analyze passport. Please try again.');
    }
});

// Initialize
loadCountries();
