// 1. Convert to Uppercase
function convertToUppercase(name) {
  console.log(name.toUpperCase());
}

convertToUppercase(prompt("1. Enter your name:") || "");

// 2. Convert to Lowercase
function convertToLowercase(word) {
  console.log(word.toLowerCase());
}

convertToLowercase(prompt("2. Enter a word:") || "");

// 3. Count the Characters
function countCharacters(sentence) {
  console.log("Number of characters:", sentence.length);
}

countCharacters(prompt("3. Enter a sentence:") || "");

// 4. Extract Part of a String
function extractFirstThree(fullName) {
  console.log(fullName.slice(0, 3));
}

extractFirstThree(prompt("4. Enter your full name:") || "");

// 5. Replace a Word
function replaceWord(sentence) {
  console.log(sentence.replace("PHP", "JavaScript"));
}

replaceWord(prompt("5. Enter a sentence containing PHP:") || "");

// 6. Remove Extra Spaces
function removeExtraSpaces(name) {
  console.log(name.trim());
}

removeExtraSpaces(
  prompt("6. Enter your name with spaces before and after it:") || ""
);

// 7. Find a Word
function findJavaScript(sentence) {
  console.log(sentence.includes("JavaScript"));
}

findJavaScript(prompt("7. Enter a sentence:") || "");

// 8. Combine String Methods with Functions
function cleanAndUppercase(name) {
  console.log(name.trim().toUpperCase());
}

cleanAndUppercase(prompt("8. Enter your name:") || "");

// 9. Extract and Convert
function extractAndConvert(word) {
  console.log(word.slice(0, 5).toUpperCase());
}

extractAndConvert(prompt("9. Enter your favourite word:") || "");

// 10. Username Generator
function generateUsername(firstName, surname) {
  const firstPart = firstName.toLowerCase().slice(0, 3);
  const surnamePart = surname.toLowerCase().slice(0, 3);

  const username = firstPart + surnamePart;
  console.log("Username:", username);
}

const firstName = prompt("10. Enter your first name:") || "";
const surname = prompt("10. Enter your surname:") || "";

generateUsername(firstName, surname);

// BONUS. Basic Email Checker
function checkEmail(email) {
  const cleanedEmail = email.trim().toLowerCase();

  if (cleanedEmail.includes("@")) {
    console.log("Valid format");
  } else {
    console.log("Invalid format");
  }
}

checkEmail(prompt("Bonus. Enter your email address:") || "");