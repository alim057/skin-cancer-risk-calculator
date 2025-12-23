const state = {
    step: 1,
    data: {}
};

function nextStep(step) {
    if (!validateStep(state.step)) return;

    // Save current step data
    saveData(state.step);

    // Transition
    document.getElementById(`step${state.step}`).classList.remove('active');
    document.getElementById(`step${step}`).classList.add('active');
    state.step = step;
}

function prevStep(step) {
    document.getElementById(`step${state.step}`).classList.remove('active');
    document.getElementById(`step${step}`).classList.add('active');
    state.step = step;
}

function validateStep(step) {
    const activeStep = document.getElementById(`step${step}`);
    const inputs = activeStep.querySelectorAll('input[required], select[required]');
    let valid = true;

    inputs.forEach(input => {
        if (!input.value) {
            valid = false;
            // Simple visual feedback
            input.style.borderColor = 'var(--danger)';
            setTimeout(() => input.style.borderColor = '', 2000);
        }
    });

    if (step === 1 && valid) {
        // Validate age specifically
        const age = document.getElementById('age').value;
        if (age < 20 || age > 70) {
            alert("This model is only validated for ages 20-70.");
            valid = false;
        }
    }

    return valid;
}

function saveData(step) {
    const activeStep = document.getElementById(`step${step}`);
    const inputs = activeStep.querySelectorAll('input, select');
    inputs.forEach(input => {
        if (input.type === 'radio') {
            if (input.checked) state.data[input.name] = input.value;
        } else {
            state.data[input.name] = input.value;
        }
    });
}

document.getElementById('riskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    saveData(state.step); // Save final step

    console.log('Calculating risk for:', state.data);
    const result = RiskModel.calculate(state.data);

    // Show Results
    document.getElementById('riskForm').classList.add('hidden');
    document.getElementById('result').classList.remove('hidden');

    document.getElementById('risk5Result').textContent = result.risk5Year + '%';
    document.getElementById('riskLifeResult').textContent = result.riskLifetime + '%';
    document.getElementById('avgRisk').textContent = result.relativeRiskScore + 'x Baseline'; // Temporary avg display
});
