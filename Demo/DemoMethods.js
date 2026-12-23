function calculator(a, b) {
  function add() {
    console.log("Addition : ", a + b);
  }
  function subtract() {
    console.log("Subtraction : ", a - b);
  }
  function multiply() {
    console.log("Multiplication : ", a * b);
  }
  function divide() {
    console.log("Division : ", a / b);
  }
  add();
  subtract();
  multiply();
  divide();
}
calculator(3, 4);
