function generatePassword(length, strength) {
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+[]{}|;:,.<>?";
  
    let characters = lower;
    let password = "";
  
    if (strength === "medium") {
      characters += upper + numbers;
    } else if (strength === "high") {
      characters += upper + numbers + symbols;
      password += upper.charAt(Math.floor(Math.random() * upper.length));
    password += numbers.charAt(Math.floor(Math.random() * numbers.length));
    password += symbols.charAt(Math.floor(Math.random() * symbols.length));
    }
  
  
    while (password.length < length) {
      password += characters.charAt(Math.floor(Math.random() * characters.length));
    }
  

    password = password.split('').sort(() => Math.random() - 0.5).join('');
    return password;
  }
  
  module.exports = { generatePassword };