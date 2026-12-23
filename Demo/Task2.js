let num = 7;
let sum = 0;

for (let i = 1; i < num; i++) {
  if (num % i == 0) {
    sum = sum + i;
  }
}

if (num > 0 && sum == num) {
  console.log("Perfect Number.");
} else {
  console.log("Not a Perfect Number.");
}
