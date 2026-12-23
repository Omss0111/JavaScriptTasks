let a = 1023;
let flag = false;

while (a > 0) {
  let digit = a % 10;

  if (digit == 0) {
    flag = true;
    break;
  }
  a = (a - digit) / 10;
}

if(flag == true){
    console.log("Duck Number")
} else { 
    console.log("Not a Duck Number")
}
