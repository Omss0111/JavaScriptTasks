let input = "Java123 Programming";
let vowels = 0;
let consonants = 0;
let digits = 0;

let str = input.toLowerCase();

for (let i = 0; i < str.length; i++) {
  let ch = str[i];

  if (ch >= "a" && ch <= "z") {
    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
      vowels++;
    } else {
      consonants++;
    }
  } else if (ch >= "0" && ch <= "9") {
    digits++;
  }
}

console.log("Vowels:", vowels); 
console.log("Consonants:", consonants); 
console.log("Digits:", digits); 
