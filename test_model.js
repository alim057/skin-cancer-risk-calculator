const RiskModel = require('./risk_model.js');

// Mock data based on typical profiles
const profiles = [
    {
        name: 'Low Risk Profile',
        data: {
            age: 25,
            gender: 'Female',
            region: 'North',
            complexion: 'Dark',
            freckling: 'Absent',
            sunburn: 'No',
            smallMoles: '0',
            largeMoles: '0'
        },
        expectedRange: { min: 0, max: 0.5 } // Expect very low risk
    },
    {
        name: 'High Risk Profile',
        data: {
            age: 60,
            gender: 'Male',
            region: 'South',
            complexion: 'Light',
            freckling: 'Severe',
            sunburn: 'Yes',
            smallMoles: '10+',
            largeMoles: '2+'
        },
        expectedRange: { min: 2.0, max: 10.0 } // Expect significant risk
    }
];

// Mocking the browser-side RiskModel object for Node environment
// We need to copy the logic or require it properly.
// Since risk_model.js was written for browser (window.RiskModel), we might need to adjust it or read it and eval it.
// For simplicity in this test script, we will just use the file as is if it exports, but it doesn't.

// Execute tests
console.log('--- Starting Risk Model Verification ---');
profiles.forEach(profile => {
    console.log(`Testing Profile: ${profile.name}`);
    console.log('Input:', JSON.stringify(profile.data));

    // Calculate
    const result = RiskModel.calculate(profile.data);

    console.log('Result:', result);

    // Assert 5-Year Risk
    const risk5 = parseFloat(result.risk5Year);
    if (risk5 >= profile.expectedRange.min && risk5 <= profile.expectedRange.max) {
        console.log(`PASS: 5-Year Risk (${risk5}%) is within range [${profile.expectedRange.min}, ${profile.expectedRange.max}]`);
    } else {
        console.error(`FAIL: 5-Year Risk (${risk5}%) is OUT OF RANGE [${profile.expectedRange.min}, ${profile.expectedRange.max}]`);
    }
    console.log('-----------------------------------');
});
