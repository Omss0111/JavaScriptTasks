let input = "Java is Easy";
let words = input.split(" ");
let result = "";

for (let i = 0; i < words.length; i++) {
  let word = words[i];
  let reversedWord = "";

  for (let j = word.length - 1; j >= 0; j--) {
    reversedWord += word[j];
  }

  result += reversedWord;
  if (i < words.length - 1) {
    result += " ";
  }
}

console.log("Output:", result); // avaJ si ysaE
