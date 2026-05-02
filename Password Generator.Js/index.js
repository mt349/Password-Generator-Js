// Password Generator

function passwordGenerator(length,includeLowerCase,includeUpperCase,includeNumbers,includeSymbols) {


    const lowerCaseChar = "abcdefghijklmnopqrstuvwxyz";
    const upperCaseChar = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbolChar = "!@#$%&*()_-/|";

    let allowedChar = "";

    allowedChar += includeLowerCase ? lowerCaseChar : "";
    allowedChar += includeUpperCase ? upperCaseChar : "";
    allowedChar += includeNumbers ? numbers : "";
    allowedChar += includeSymbols ? symbolChar : "";

    if(allowedChar === 0) {
        return "Please atleast Select one character type!";
    }

    let password = "";

    for(let i = 0; i < length;i++) {
        const randomIndex = Math.floor(Math.random() * allowedChar.length);
        password += allowedChar[randomIndex];
    }

    return password;

}

const button = document.getElementById(`btn`);
button.onclick = function() {

const passwordLength = document.getElementById(`length`).value;
const includeUpperCase = document.getElementById(`upperCase`).checked;
const includeLowerCase = document.getElementById(`lowerCase`).checked;
const includeNumbers = document.getElementById(`number`).checked;
const includeSymbols = document.getElementById(`symbol`).checked;

const password = passwordGenerator(passwordLength,includeLowerCase,includeUpperCase,includeNumbers,includeSymbols);

document.getElementById(`pass`).value = password;
}