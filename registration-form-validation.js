let form = document.getElementById('form');

let nameUser = document.querySelector('.name');
let email = document.querySelector('.email');
let Phone = document.querySelector('.Phone');
let age = document.querySelector('.age');
let password = document.querySelector('.password');
let PasswordRe = document.querySelector('.Password2');

let gender1 = document.querySelector('.gender1');
let gender2 = document.querySelector('.gender2');

let course = document.getElementById('course');
let checkbox = document.querySelector('input[type="checkbox"]');

let errors = document.getElementById('error');


// Show error
function showError(input, message) {
    input.classList.add("is-invalid");

    let error = input.nextElementSibling;

    if (error && error.classList.contains("error-message")) {
        error.innerText = message;
    } else {
        let errorMessage = document.createElement("div");
        errorMessage.classList.add("error-message");
        errorMessage.innerText = message;
        errorMessage.style.color = "red";
        errorMessage.style.marginBottom = "10px";

        input.after(errorMessage);
    }
}


// Remove error
function removeError(input) {
    input.classList.remove("is-invalid");

    let error = input.nextElementSibling;

    if (error && error.classList.contains("error-message")) {
        error.remove();
    }
}


// Name validation
function checkName() {
    if (nameUser.value.trim() === "") {
        showError(nameUser, "Please enter your full name.");
        return false;
    }

    removeError(nameUser);
    return true;
}


// Email validation
function checkEmail() {
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === "") {
        showError(email, "Please enter your email.");
        return false;
    }

    if (!emailPattern.test(email.value)) {
        showError(email, "Please enter a valid email address.");
        return false;
    }

    removeError(email);
    return true;
}


// Phone validation
function checkPhone() {
    let phonePattern = /^[0-9]{7,15}$/;

    if (Phone.value.trim() === "") {
        showError(Phone, "Please enter your phone number.");
        return false;
    }

    if (!phonePattern.test(Phone.value)) {
        showError(Phone, "Please enter a valid phone number.");
        return false;
    }

    removeError(Phone);
    return true;
}


// Password validation
function checkPassword() {
    if (password.value.length < 8) {
        showError(password, "Password must be at least 8 characters.");
        return false;
    }

    removeError(password);
    return true;
}


// Confirm password
function checkPasswordRe() {
    if (PasswordRe.value !== password.value || PasswordRe.value === "") {
        showError(PasswordRe, "Passwords do not match.");
        return false;
    }

    removeError(PasswordRe);
    return true;
}


// Age validation
function checkAge() {
    let userAge = Number(age.value);

    if (age.value === "") {
        showError(age, "Please enter your age.");
        return false;
    }

    if (userAge < 18 || userAge > 60) {
        showError(age, "Age must be between 18 and 60.");
        return false;
    }

    removeError(age);
    return true;
}


// Gender validation
function checkGender() {
    if (!gender1.checked && !gender2.checked) {
        errors.innerText = "Please select your gender.";
        return false;
    }

    errors.innerText = "";
    return true;
}


// Course validation
function checkCourse() {
    if (course.value === "") {
        showError(course, "Please select a course.");
        return false;
    }

    removeError(course);
    return true;
}


// Terms validation
function checkTerms() {
    if (!checkbox.checked) {
        errors.innerText = "Please agree to the Terms & Conditions.";
        return false;
    }

    errors.innerText = "";
    return true;
}


// Real-time validation with blur

nameUser.addEventListener("blur", checkName);
email.addEventListener("blur", checkEmail);
Phone.addEventListener("blur", checkPhone);
password.addEventListener("blur", checkPassword);
PasswordRe.addEventListener("blur", checkPasswordRe);
age.addEventListener("blur", checkAge);
course.addEventListener("blur", checkCourse);


// Submit
form.addEventListener('submit', (e) => {

    e.preventDefault();

    let validName = checkName();
    let validEmail = checkEmail();
    let validPhone = checkPhone();
    let validPassword = checkPassword();
    let validPasswordRe = checkPasswordRe();
    let validAge = checkAge();
    let validGender = checkGender();
    let validCourse = checkCourse();
    let validTerms = checkTerms();

    if (
        validName &&
        validEmail &&
        validPhone &&
        validPassword &&
        validPasswordRe &&
        validAge &&
        validGender &&
        validCourse &&
        validTerms
    ) {
        errors.style.color = "green";
        errors.innerText = "Registration successful!";

        form.reset();
    }
});