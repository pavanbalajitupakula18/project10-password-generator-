
let passwordInput = document.getElementById("password");
let lengthSlider = document.getElementById("length");
let lengthDisplay = document.getElementById("length-value");

let uppercaseCheckbox = document.getElementById("uppercase");
let lowercaseCheckbox = document.getElementById("lowercase");
let numbersCheckbox = document.getElementById("numbers");
let symbolsCheckbox = document.getElementById("symbols");

let generateButton = document.getElementById("btn1");
let copyButton = document.getElementById("copy-btn");

let strengthBar = document.querySelector(".div4");
let strengthLabel = document.getElementById("span1"); 

let uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
let numberCharacters = "0123456789";
let symbolCharacters = "!@#$%^&*()-_=+[]{}|;:,.<>?/";
lengthSlider.addEventListener("input", () => {
  lengthDisplay.textContent = lengthSlider.value;
});
generateButton.addEventListener("click", makePassword);

function makePassword() {
  let length = Number(lengthSlider.value);

  let includeUppercase = uppercaseCheckbox.checked;
  let includeLowercase = lowercaseCheckbox.checked;
  let includeNumbers = numbersCheckbox.checked;
  let includeSymbols = symbolsCheckbox.checked; 

  if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
    alert("Please select at least one character type.");
    return;
  }

  const newPassword = createRandomPassword(
    length,
    includeUppercase,
    includeLowercase,
    includeNumbers,
    includeSymbols
  );

  passwordInput.value = newPassword;
  updateStrengthMeter(newPassword);
}
function updateStrengthMeter(password) {
  let score = 0;

  if (password.length >= 8) score += 20;
  if (password.length >= 12) score += 20;
  if (/[A-Z]/.test(password)) score += 15;
  if (/[a-z]/.test(password)) score += 15;
  if (/[0-9]/.test(password)) score += 15;
  if (/[^A-Za-z0-9]/.test(password)) score += 15;

  let width = Math.min(score, 100);
  strengthBar.style.width = width + "%";

  if (score < 40) {
    strengthLabel.textContent = "Weak";
    strengthBar.style.backgroundColor = "#fc8181";
  } else if (score < 70) {
    strengthLabel.textContent = "Medium";
    strengthBar.style.backgroundColor = "#fbd38d";
  } else {
    strengthLabel.textContent = "Strong";
    strengthBar.style.backgroundColor = "#68d391";
  }
}
function createRandomPassword(
  length,
  includeUppercase,
  includeLowercase,
  includeNumbers,
  includeSymbols
) {
  let allCharacters = "";

  if (includeUppercase) allCharacters += uppercaseLetters;
  if (includeLowercase) allCharacters += lowercaseLetters;
  if (includeNumbers) allCharacters += numberCharacters;
  if (includeSymbols) allCharacters += symbolCharacters;

  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allCharacters.length);
    password += allCharacters[randomIndex];
  }

  return password;
}
window.addEventListener("DOMContentLoaded", makePassword);

copyButton.addEventListener("click", () => {
  if (!passwordInput.value) return;

  navigator.clipboard.writeText(passwordInput.value).then(() => {
 
    copyButton.classList.remove("fa-copy", "fa-regular");
    copyButton.classList.add("fa-check", "fa-solid");

    setTimeout(() => {
   
      copyButton.classList.remove("fa-check", "fa-solid");
      copyButton.classList.add("fa-copy", "fa-regular");
    }, 1200);
  });
});
