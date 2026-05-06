document.getElementById('registrationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = document.getElementById('submitBtn');
    const originalText = btn.innerText;

    // Simulate API Call / Processing
    btn.innerText = "Processing...";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    const formData = {
        name: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        plan: document.getElementById('plan').value
    };

    setTimeout(() => {
        // Success Logic
        alert(`Welcome to the Team, ${formData.name}! Check your email for the orientation guide.`);

        // Reset Button
        btn.innerText = originalText;
        btn.style.opacity = "1";
        btn.disabled = false;

        // Clear Form
        document.getElementById('registrationForm').reset();
    }, 2000);
});