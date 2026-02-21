function validateUser(data) {
  const errors = [];

  // First Name
  if (!data.firstName || data.firstName.trim().length < 2) {
    errors.push('First name minimum 2 characters required');
  }

  // Last Name
  if (!data.lastName || data.lastName.trim().length < 2) {
    errors.push('Last name minimum 2 characters required');
  }

  // Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    errors.push('Valid email required');
  }

  // Username
  const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/;
  if (!data.username || !usernameRegex.test(data.username)) {
    errors.push('Username: 4-20 chars, letters/numbers/underscore only');
  }

  // Password
  if (!data.password || data.password.length < 8) {
    errors.push('Password minimum 8 characters required');
  }

  // Role
  if (!data.role) {
    errors.push('Role is required');
  }

  // Age (18+)
  if (!data.dob) {
    errors.push('Date of birth required');
  } else {
    const age = Math.floor((new Date() - new Date(data.dob)) / 3.156e10);
    if (age < 18) {
      errors.push(`Must be 18+ years old (you are ${age})`);
    }
  }

  return errors;
}

module.exports = validateUser;