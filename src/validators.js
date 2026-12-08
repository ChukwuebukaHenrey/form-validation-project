import { nameRegex, postalRules, digitsCheck } from "./rules.js";

function renderFieldsetError(inputElement, message) {
  const isInput = inputElement.tagName === "INPUT";
  const isSelect = inputElement.tagName === "SELECT";

  if (
    (isInput || isSelect) &&
    inputElement.type !== "radio" &&
    inputElement.type !== "checkbox"
  ) {
    inputElement.setAttribute("aria-invalid", message ? "true" : "false");
  }

  const errorSpan = document.getElementById(`${inputElement.id}-error`);
  if (errorSpan) errorSpan.textContent = message;
}

function validateEmail(email) {
  email.setCustomValidity("");
  const validity = email.validity;
  let message = "";

  if (validity.valueMissing) {
    message = "Email address is required.";
  } else if (validity.typeMismatch) {
    message = "Please enter a valid email address (e.g., alex@example.com).";
  } else if (validity.tooShort) {
    message = `Email address should be at least ${email.minLength} characters, yours is ${email.value.length} characters`;
  }
  email.setCustomValidity(message);
  renderFieldsetError(email, message);
  return validity.valid;
}

function validateCountry(country) {
  country.setCustomValidity("");
  const validity = country.validity;
  let message = "";

  if (validity.valueMissing) {
    message = "Please select your country";
  }

  renderFieldsetError(country, message);
  country.setCustomValidity(message);
  return validity.valid;
}

function validatePostalCode(country, Postcode) {
  Postcode.setCustomValidity("");
  const selectedCountry = country.value;
  const rule = postalRules[selectedCountry];

  let message = "";

  if (!selectedCountry) {
    message = "Please select your country first.";
  } else if (!rule) {
    message =
      "Postal code validation is not available for the selected country.";
  } else if (Postcode.validity.valueMissing) {
    message = "Postal code is required.";
  } else {
    const postalRule = new RegExp(rule.regex);
    if (!postalRule.test(Postcode.value)) {
      message = `Please enter a valid ${selectedCountry} Postal Code (e.g., ${rule["example"]}).`;
    }
  }
  Postcode.setCustomValidity(message);
  renderFieldsetError(Postcode, message);
  return Postcode.validity.valid;
}

function validatePassword(password) {
  password.setCustomValidity("");
  const validity = password.validity;
  let message = "";

  if (validity.valueMissing) {
    message = "Password is required.";
  } else if (validity.tooShort) {
    const currentLength = password.value.length;
    const remaining = 8 - currentLength;
    const charWord = remaining === 1 ? "character" : "characters";

    message = `Passwords should be at least 8 characters long. Yours is ${currentLength} long; you need ${remaining} more ${charWord}.`;
  }

  password.setCustomValidity(message);
  renderFieldsetError(password, message);
  return validity.valid;
}

function validateConfirmPassword(password, confirmPassword) {
  confirmPassword.setCustomValidity("");
  const validity = confirmPassword.validity;
  let message = "";

  if (validity.valueMissing) {
    message = "Please confirm your password.";
  } else if (password.value !== confirmPassword.value) {
    message = "Passwords do not match.";
  }

  confirmPassword.setCustomValidity(message);
  renderFieldsetError(confirmPassword, message);
  return validity.valid;
}

function validateCheckbox(
  checkboxWrapper,
  maleCheckbox,
  femaleCheckbox,
  termsCheckbox,
) {
  maleCheckbox.setCustomValidity("");
  termsCheckbox.setCustomValidity("");
  let message = "";

  if (!femaleCheckbox.checked && !maleCheckbox.checked) {
    message = "Please select your gender.";
    maleCheckbox.setCustomValidity(message);
  }

  if (termsCheckbox.validity.valueMissing) {
    message = "You must agree to the terms and conditions.";
    termsCheckbox.setCustomValidity(message);
  }

  renderFieldsetError(termsCheckbox, message);
  return message === "";
}

function validateFirstName(firstName) {
  firstName.setCustomValidity("");
  const currentLength = firstName.value.length;
  const remaining = 3 - currentLength;
  const charWord = remaining === 1 ? "letter" : "letters";
  let message = "";

  if (firstName.validity.valueMissing) {
    message = "First name is required.";
  } else if (firstName.validity.tooShort) {
    message = `First name should be at least 3 characters long. Yours is ${currentLength} long; you need ${remaining} more ${charWord}.`;
  } else if (!nameRegex.test(firstName.value)) {
    message =
      "First name can only contain letters, spaces, hyphens, and apostrophes.";
  }

  firstName.setCustomValidity(message);
  renderFieldsetError(firstName, message);
  return firstName.validity.valid;
}

function validateLastName(lastName) {
  lastName.setCustomValidity("");
  const currentLength = lastName.value.length;
  const remaining = 3 - currentLength;
  const charWord = remaining === 1 ? "letter" : "letters";
  let message = "";

  if (lastName.validity.valueMissing) {
    message = "Last name is required.";
  } else if (lastName.validity.tooShort) {
    message = `Last name should be at least 3 characters long. Yours is ${currentLength} long; you need ${remaining} more ${charWord}.`;
  } else if (!nameRegex.test(lastName.value)) {
    message =
      "Last name can only contain letters, spaces, hyphens, and apostrophes.";
  }

  lastName.setCustomValidity(message);
  renderFieldsetError(lastName, message);
  return lastName.validity.valid;
}

function updatePhonePlaceholder(countryCode, telephone) {
  const selectedOption = countryCode.options[countryCode.selectedIndex];
  telephone.placeholder = selectedOption.dataset.placeholder || "";
}

function validatePhoneNumber(telephone, countryCode) {
  telephone.setCustomValidity("");
  let message = "";
  const selectedOption = countryCode.options[countryCode.selectedIndex];
  const minDigits = Number(selectedOption.dataset.min);
  const maxDigits = Number(selectedOption.dataset.max);
  const digitsOnly = telephone.value.replace(/\D/g, "");

  if (telephone.validity.valueMissing) {
    message = "Phone number is required.";
  } else if (digitsCheck.test(telephone.value)) {
    message =
      "Phone number can only contain digits, spaces, parentheses, and hyphens.";
  } else if (digitsOnly.length < minDigits || digitsOnly.length > maxDigits) {
    message =
      minDigits === maxDigits
        ? `Phone number must be exactly ${minDigits} digits long.`
        : `Phone number must be between ${minDigits} and ${maxDigits} digits long.`;
  }
  telephone.setCustomValidity(message);
  renderFieldsetError(telephone, message);
  return telephone.validity.valid;
}

export {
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
};
