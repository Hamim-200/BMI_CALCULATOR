function calcBMI() {
    const age = parseFloat(document.getElementById('age').value);
    const ft = parseFloat(document.getElementById('feet').value);
    const inch = parseFloat(document.getElementById('inches').value) || 0;
    const wt = parseFloat(document.getElementById('weight').value);
    const err = document.getElementById('err');

    if (!age || age < 1 || age > 120 ||
        !ft || ft < 1 || ft > 8 ||
        isNaN(inch) || inch < 0 || inch > 11 ||
        !wt || wt < 1 || wt > 500) {
        err.style.display = 'block';
        return;
    }
    err.style.display = 'none';

    const totalInches = ft * 12 + inch;
    const heightM = totalInches * 0.0254;
    const bmi = wt / (heightM * heightM);
    const bmiR = Math.round(bmi * 10) / 10;
    const htCm = Math.round(heightM * 100);

    let label, desc, color, dotColor;
    if (bmi < 18.5) {
        label = 'Underweight'; color = '#2563eb'; dotColor = '#2563eb';
        desc = 'You are below the healthy weight range. Consider a balanced diet with adequate nutrition.';
    } else if (bmi < 25) {
        label = 'Normal weight'; color = '#16a34a'; dotColor = '#16a34a';
        desc = 'You are within the healthy weight range. Keep up your healthy habits!';
    } else if (bmi < 30) {
        label = 'Overweight'; color = '#d97706'; dotColor = '#d97706';
        desc = 'You are slightly above the healthy range. A balanced diet and regular exercise can help.';
    } else if (bmi < 35) {
        label = 'Obese — Class I'; color = '#dc2626'; dotColor = '#dc2626';
        desc = 'Moderate obesity. It is advisable to consult a healthcare provider for guidance.';
    } else if (bmi < 40) {
        label = 'Obese — Class II'; color = '#dc2626'; dotColor = '#dc2626';
        desc = 'Severe obesity. Please consult a healthcare provider promptly.';
    } else {
        label = 'Obese — Class III'; color = '#991b1b'; dotColor = '#991b1b';
        desc = 'Very severe obesity. Medical consultation is strongly recommended.';
    }

    const loWt = 18.5 * (heightM * heightM);
    const hiWt = 24.9 * (heightM * heightM);
    const prime = Math.round((bmi / 25) * 100) / 100;

    let diffText;
    if (bmi < 18.5) {
        diffText = '+' + (loWt - wt).toFixed(1) + ' kg';
    } else if (bmi >= 25) {
        diffText = '-' + (wt - hiWt).toFixed(1) + ' kg';
    } else {
        diffText = 'At goal';
    }

    // Scale dot position: clamp BMI 14–40+ to 0–100%
    const pct = Math.min(Math.max((bmi - 14) / (42 - 14), 0), 1);

    document.getElementById('bmiVal').textContent = bmiR.toFixed(1);
    document.getElementById('bmiVal').style.color = color;
    document.getElementById('bmiLabel').textContent = label;
    document.getElementById('bmiLabel').style.color = color;
    document.getElementById('bmiDesc').textContent = desc;
    document.getElementById('healthyRange').textContent = loWt.toFixed(1) + '–' + hiWt.toFixed(1) + ' kg';
    document.getElementById('htCm').textContent = htCm + ' cm';
    document.getElementById('bmiPrime').textContent = prime.toFixed(2);
    document.getElementById('weightDiff').textContent = diffText;

    const dot = document.getElementById('scaleDot');
    dot.style.left = (pct * 100) + '%';
    dot.style.background = dotColor;

    const box = document.getElementById('result');
    box.style.display = 'block';
    box.style.animation = 'none';
    void box.offsetWidth;
    box.style.animation = 'fadeIn 0.3s ease';
}
function resetBMI() {
    // Clear inputs
    document.getElementById('age').value = '';
    document.getElementById('feet').value = '';
    document.getElementById('inches').value = '';
    document.getElementById('weight').value = '';

    // Hide result & error
    document.getElementById('result').style.display = 'none';
    document.getElementById('err').style.display = 'none';

    // Reset displayed values
    document.getElementById('bmiVal').textContent = '—';
    document.getElementById('bmiLabel').textContent = '';
    document.getElementById('bmiDesc').textContent = '';
    document.getElementById('healthyRange').textContent = '—';
    document.getElementById('htCm').textContent = '—';
    document.getElementById('bmiPrime').textContent = '—';
    document.getElementById('weightDiff').textContent = '—';

    // Reset scale dot
    const dot = document.getElementById('scaleDot');
    dot.style.left = '0%';
}

document.addEventListener('keydown', e => { if (e.key === 'Enter') calcBMI(); });