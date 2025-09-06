  const form = document.getElementById('signupForm');
  const successMessage = document.getElementById('successMessage');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // You can add validation here if needed

    successMessage.textContent = '🎉 Signup successful!';
    successMessage.style.display = 'block';

    form.reset(); // Optional: clears the form
  });
