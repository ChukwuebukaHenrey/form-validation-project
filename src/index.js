import "./styles.css";
import highFiveUrl from "./highFive.svg";
import closeIconUrl from "../closeBtn.svg";
import {
  validateEmail,
  validateCountry,
  validatePostalCode,
  validatePassword,
  validateConfirmPassword,
  validateCheckbox,
  validateFirstName,
  validateLastName,
  updatePhonePlaceholder,
  validatePhoneNumber,
  renderFieldsetError,
} from "./validators.js";

const Form = document.getElementById("signup-form");
const email = document.getElementById("email");
const firstName = document.getElementById("firstname");
const lastName = document.getElementById("lastname");
const countryCode = document.getElementById("countryCode");
const telephone = document.getElementById("tel");
const country = document.getElementById("country");
const Postcode = document.getElementById("PostCode");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const checkboxWrapper = document.getElementById("checkbox");
const femaleCheckbox = document.getElementById("female");
const maleCheckbox = document.getElementById("male");
const termsCheckbox = document.getElementById("terms");
const submitButton = document.getElementById("btn-submit");
const dialogWrapper = document.querySelector(".dialogWrapper");
updatePhonePlaceholder(countryCode, telephone);
lastName.addEventListener("input", () => {
  validateLastName(lastName);
});
firstName.addEventListener("input", () => {
  validateFirstName(firstName);
});
email.addEventListener("input", () => {
  validateEmail(email);
});
countryCode.addEventListener("change", () => {
  updatePhonePlaceholder(countryCode, telephone);
  if (telephone.value !== "") {
    validatePhoneNumber(telephone, countryCode);
  }
});
telephone.addEventListener("input", () => {
  validatePhoneNumber(telephone, countryCode);
});
country.addEventListener("change", () => {
  validateCountry(country);
  if (Postcode.value !== "") {
    validatePostalCode(country, Postcode);
  }
});
Postcode.addEventListener("input", () => {
  validatePostalCode(country, Postcode);
});
password.addEventListener("input", () => {
  validatePassword(password);
});
confirmPassword.addEventListener("input", () => {
  validateConfirmPassword(password, confirmPassword);
});
maleCheckbox.addEventListener("change", () => {
  validateCheckbox(
    checkboxWrapper,
    maleCheckbox,
    femaleCheckbox,
    termsCheckbox,
  );
});
femaleCheckbox.addEventListener("change", () => {
  validateCheckbox(
    checkboxWrapper,
    maleCheckbox,
    femaleCheckbox,
    termsCheckbox,
  );
});
termsCheckbox.addEventListener("change", () => {
  validateCheckbox(
    checkboxWrapper,
    maleCheckbox,
    femaleCheckbox,
    termsCheckbox,
  );
});

const dialog = document.createElement("dialog");
const image = document.createElement("img");
const text = document.createElement("h2");
const description = document.createElement("p");
const closeIcon = document.createElement("img");
const closeLabel = document.createElement("span");
const closeButton = document.createElement("button");
closeIcon.src = closeIconUrl;
closeIcon.alt = "";
closeIcon.setAttribute("aria-hidden", "true");
dialog.classList.add("dialogClass");
dialog.setAttribute("aria-labelledby", "dialog-message");
image.classList.add("bigImage");
image.setAttribute("aria-hidden", "true");
image.src = highFiveUrl;
image.alt = "";
text.classList.add("bigtext");
text.id = "dialog-message";
text.textContent = "You’re all set.";
description.classList.add("dialog-copy");
description.textContent = "Your form was submitted successfully.";
closeButton.classList.add("dialog-close");
closeButton.type = "button";
closeLabel.textContent = "Close";
closeButton.append(closeIcon, closeLabel);
closeButton.addEventListener("click", () => {
  dialog.close();
  Form.reset();
});
dialog.append(image, text, description, closeButton);
dialogWrapper.append(dialog);

Form.addEventListener("submit", (event) => {
  let message;
  event.preventDefault();
  const isValidEmail = validateEmail(email);
  const isValidCountry = validateCountry(country);
  const isValidPostalCode = validatePostalCode(country, Postcode);
  const isValidPassword = validatePassword(password);
  const isValidConfirmPassword = validateConfirmPassword(
    password,
    confirmPassword,
  );
  const isValidCheckbox = validateCheckbox(
    checkboxWrapper,
    maleCheckbox,
    femaleCheckbox,
    termsCheckbox,
  );
  const isValidFirstName = validateFirstName(firstName);
  const isValidLastName = validateLastName(lastName);
  const isValidPhoneNumber = validatePhoneNumber(telephone, countryCode);

  if (
    isValidEmail &&
    isValidCountry &&
    isValidPostalCode &&
    isValidPassword &&
    isValidConfirmPassword &&
    isValidCheckbox &&
    isValidFirstName &&
    isValidLastName &&
    isValidPhoneNumber
  ) {
    message = "Form submitted successfully!";
    dialog.showModal();
  } else {
    message = "Please correct the errors in the form before submitting.";
  }

  renderFieldsetError(submitButton, message);
});
