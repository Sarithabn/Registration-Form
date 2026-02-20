const form = document.getElementById('regForm');
const dobInput = document.getElementById('dob');
const today = new Date().toISOString().split('T')[0];
dobInput.max = today;

function togglePassword() {
  const passwordInput = document.getElementById('password');
  const eyeIcon = document.getElementById('eye-icon');
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    eyeIcon.classList.remove('fa-eye');
    eyeIcon.classList.add('fa-eye-slash');
  } else {
    passwordInput.type = 'password';
    eyeIcon.classList.remove('fa-eye-slash');
    eyeIcon.classList.add('fa-eye');
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const fname = document.getElementById('fname');
  const lname = document.getElementById('lname');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const cpassword = document.getElementById('cpassword');
  const contact = document.getElementById('contact');
  const dob = document.getElementById('dob');
  const gender = document.getElementById('gender');

  const errors = {};

  // Validate form fields
  if (!fname.value.trim()) {
    errors.fname = 'First name is required';
  } else if (!/^[a-zA-Z ]+$/.test(fname.value)) {
    errors.fname = 'Invalid first name';
  }

  if (!lname.value.trim()) {
    errors.lname = 'Last name is required';
  } else if (!/^[a-zA-Z ]+$/.test(lname.value)) {
    errors.lname = 'Invalid last name';
  }

  if (!email.value.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email.value)) {
    errors.email = 'Invalid email';
  }

  if (!password.value.trim()) {
    errors.password = 'Password is required';
  } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/.test(password.value)) {
    errors.password = 'Password must be at least 8 characters, contain uppercase, lowercase, number, and special character';
  }

  if (!cpassword.value.trim()) {
    errors.cpassword = 'Confirm password is required';
  } else if (password.value !== cpassword.value) {
    errors.cpassword = 'Passwords do not match';
  }

  if (!contact.value.trim()) {
    errors.contact = 'Contact number is required';
  } else if (!/^[0-9]{10}$/.test(contact.value)) {
    errors.contact = 'Invalid contact number';
  }

  if (!dob.value) {
    errors.dob = 'Date of birth is required';
  }

  if (!gender.value) {
    errors.gender = 'Gender is required';
  }

  // Display errors
  Object.keys(errors).forEach((field) => {
    const errorElement = document.getElementById(`${field}-error`);
    errorElement.textContent = errors[field];
  });

  // Submit form if no errors
  if (Object.keys(errors).length === 0) {
    const successMessage = document.createElement('div');
    successMessage.textContent = 'Form submitted successfully!';
    successMessage.style.color = 'green';
    successMessage.style.fontSize = '18px';
    successMessage.style.marginTop = '20px';
    form.appendChild(successMessage);

    // Reset form fields
    form.reset();

    // Remove success message after 3 seconds
    setTimeout(() => {
      successMessage.remove();
    }, 3000);
  }
});
