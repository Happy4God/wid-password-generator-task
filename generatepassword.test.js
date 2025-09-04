const { generatePassword } = require('./generatepassword');

test('Password Length Validation', () => {
  const pwd = generatePassword(10, "medium");
  expect(pwd.length).toBe(10);
});

test('Strength Validation - low', () => {
  const pwd = generatePassword(8, "low");
  expect(/^[a-z]+$/.test(pwd)).toBe(true);
});

test('Strength Validation - high', () => {
  const pwd = generatePassword(12, "high");
  expect(/[A-Z]/.test(pwd) && /\d/.test(pwd) && /[!@#$%^&*()_+]/.test(pwd)).toBe(true);
});
