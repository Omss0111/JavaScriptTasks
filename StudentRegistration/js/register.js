console.log("Registration script started...");

let objForm = document.getElementById("registerForm");
objForm.addEventListener("submit", funRegbtnClick);

function funRegbtnClick(event) {
  let isValidForm = true;

  // Read values
  let fullname = document.getElementById("fullname").value;
  let age = document.getElementById("age").value;
  let mobile = document.getElementById("mobile").value;
  let email = document.getElementById("email").value;
  let subject = document.getElementById("subject").value;

  // Clear previous error messages
  document.getElementById("fullnameError").innerHTML = "";
  document.getElementById("ageError").innerHTML = "";
  document.getElementById("mobileError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("genderError").innerHTML = "";
  document.getElementById("subjectError").innerHTML = "";

  // Full name
  if (fullname.trim() === "") {
    isValidForm = false;
    document.getElementById("fullnameError").innerHTML =
      "Please enter Full Name.";
  }

  // Age (18 to 60)
  if (age.trim() === "" || Number(age) < 18 || Number(age) > 60) {
    isValidForm = false;
    document.getElementById("ageError").innerHTML =
      "Please enter age between 18 and 60.";
  }

  // Mobile: 10 digits, first digit 6 to 9
  if (mobile.trim() === "") {
    isValidForm = false;
    document.getElementById("mobileError").innerHTML =
      "Please enter Mobile Number.";
  } else if (!/^[6-9][0-9]{9}$/.test(mobile.trim())) {
    isValidForm = false;
    document.getElementById("mobileError").innerHTML =
      "Enter a valid 10 digit mobile number.";
  }

  // Email
  if (email.trim() === "") {
    isValidForm = false;
    document.getElementById("emailError").innerHTML =
      "Email should not be blank.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    isValidForm = false;
    document.getElementById("emailError").innerHTML =
      "Email should be in valid format.";
  }

  // Gender
  let gender = document.querySelector('input[name="gender"]:checked');
  if (gender === null) {
    isValidForm = false;
    document.getElementById("genderError").innerHTML = "Please select Gender.";
  } else {
    console.log("Selected Gender:", gender.value);
  }

  // Subject
  if (subject === "") {
    isValidForm = false;
    document.getElementById("subjectError").innerHTML =
      "Please select Subject.";
  } else {
    console.log("Selected Subject:", subject);
  }

  // Final decision
  if (isValidForm === false) {
    event.preventDefault();
    console.log("Invalid form. Submission stopped.");
  } else {
    console.log("Form is valid. Submission can continue.");
  }
}

// Clear error messages when clicking Clear
objForm.addEventListener("reset", function () {
  document.getElementById("fullnameError").innerHTML = "";
  document.getElementById("ageError").innerHTML = "";
  document.getElementById("mobileError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("genderError").innerHTML = "";
  document.getElementById("subjectError").innerHTML = "";
});

// Dropdown - print all subjects in console
let objSubject = document.getElementById("subject");
console.log("All available subjects:");
for (let i = 1; i < objSubject.options.length; i++) {
  console.log(i, objSubject.options[i].text);
}

// Print currently selected subject
console.log("Selected value:", objSubject.value);
