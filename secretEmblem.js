// Given code (must be at the top)
const emblemClue1 = "Eagle";
const emblemClue2 = "Laurel";
const emblemClue3 = 7;

// --------------------------------------------------
// Step 1
// Use if, else if, and else statements to decipher the first clue
let locationStart = "";

if (emblemClue1 === "Eagle") {
  locationStart = "Forum";
} else if (emblemClue1 === "Lion") {
  locationStart = "Colosseum";
} else {
  locationStart = "Villa";
}

// --------------------------------------------------
// Step 2
// Use boolean logic to decipher the second clue
if (emblemClue2 === "Laurel" && locationStart === "Forum") {
  locationStart += " of Augustus";
} else if (emblemClue2 === "Grapes" || locationStart === "Villa") {
  locationStart += " of Pompey";
}

// --------------------------------------------------
// Step 3
// Use a switch statement to decipher the third clue
switch (emblemClue3) {
  case 7:
    locationStart += " North";
    break;
  case 3:
    locationStart += " South";
    break;
  case 9:
    locationStart += " East";
    break;
  case 4:
    locationStart += " West";
    break;
}

// --------------------------------------------------
// Question
// Why is it important to be careful when using == instead of ===?
// Answer:
// == performs type coercion, meaning JavaScript may convert values
// to the same type before comparing them, which can cause unexpected results.
// === checks both value and type, making comparisons more reliable.
