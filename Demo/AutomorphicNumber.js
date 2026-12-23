let num = 25;
let square = num * num;
let temp = num;
let div = 1;

while (temp > 0) {
  div = div * 10;
  temp = (temp - (temp % 10)) / 10;
}

if (square % div == num) {
  console.log("Automorphic Number");
} else {
  console.log("Not an Automorphic Number");
}
