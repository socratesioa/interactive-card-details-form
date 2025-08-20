const form = document.getElementById("form");
const thankYouSection = document.getElementById("thank-you");

// FORCE NUMBER INPUTS
const cvcInput = document.getElementById("cvc");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");
const numberInput = document.getElementById("number");
const nameInput = document.getElementById("name");

nameInput.addEventListener("input", () => {
  const nameElement = document.getElementById("nameError");

  nameInput.classList.remove("input-error");
  nameInput.setAttribute("aria-invalid", "false");
  nameElement.textContent = "";
});

numberInput.addEventListener("input", () => {
  let digits = numberInput.value.replace(/\D/g, "");

  digits = digits.replace(/(.{4})/g, "$1 ").trim();

  numberInput.value = digits;

  const numberElement = document.getElementById("numberError");
  numberInput.classList.remove("input-error");
  numberInput.setAttribute("aria-invalid", "false");
  numberElement.textContent = "";
});

cvcInput.addEventListener("input", () => {
  cvcInput.value = cvcInput.value.replace(/\D/g, "");

  const cvcElement = document.getElementById("cvcError");
  cvcInput.classList.remove("input-error");
  cvcInput.setAttribute("aria-invalid", "false");
  cvcElement.textContent = "";
});

monthInput.addEventListener("input", () => {
  monthInput.value = monthInput.value.replace(/\D/g, "");

  const expError = document.getElementById("expError");
  monthInput.classList.remove("input-error");
  yearInput.classList.remove("input-error");
  monthInput.setAttribute("aria-invalid", "false");
  yearInput.setAttribute("aria-invalid", "false");
  expError.textContent = "";
});

yearInput.addEventListener("input", () => {
  yearInput.value = yearInput.value.replace(/\D/g, "");

  const expError = document.getElementById("expError");
  monthInput.classList.remove("input-error");
  yearInput.classList.remove("input-error");
  monthInput.setAttribute("aria-invalid", "false");
  yearInput.setAttribute("aria-invalid", "false");
  expError.textContent = "";
});

// FORMAT INPUTS
monthInput.addEventListener("blur", () => {
  const month = monthInput.value.trim();
  if (month && month.length === 1) {
    monthInput.value = "0" + month;
  }
});

// FORM VALIDATION

// Validate Name
function validateName(value) {
  if (!value.trim()) return "Can't be blank";
  if (!/^[A-Za-z\s'-]+$/.test(value)) return "Invalid name";
  return "";
}

// Validate Card Number
function validateNumber(value) {
  const digitsOnly = value.replace(/\s/g, "");
  if (!digitsOnly.trim()) return "Can't be blank";
  if (!/^\d{16}$/.test(digitsOnly)) return "Must be 16 digits";
  return "";
}

// Validate Expiration Date
function validateExpiration() {
  const month = document.getElementById("month").value;
  const year = document.getElementById("year").value;

  if (!month.trim() || !year.trim()) return "Can't be blank";

  if (!/^(0[1-9]|1[0-2])$/.test(month)) return "Invalid date";

  if (!/^\d{2}$/.test(year)) return "Invalid date";

  const currentDate = new Date();
  const inputYear = parseInt(year, 10) + 2000;
  const inputMonth = parseInt(month, 10);

  if (
    inputYear < currentDate.getFullYear() ||
    (inputYear === currentDate.getFullYear() &&
      inputMonth < currentDate.getMonth() + 1)
  ) {
    return "Invalid date";
  }

  return "";
}

// Validate CVC
function validateCvc(value) {
  if (!value.trim()) return "Can't be blank";
  if (!/^\d{3}$/.test(value)) return "Invalid CVC";
  return "";
}

// Validators
const validators = {
  name: validateName,
  number: validateNumber,
  cvc: validateCvc,
  exp: validateExpiration,
};

// FORM SUBMISSION
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  let isValid = true;

  for (const [field, validator] of Object.entries(validators)) {
    const errorMessage = validator(data[field]);

    let inputElement, errorElement;

    if (field === "exp") {
      const month = document.getElementById("month");
      const year = document.getElementById("year");
      const expError = document.getElementById("expError");

      const expValidation = validateExpiration();

      expError.textContent = expValidation;

      month.classList.toggle("input-error", !month.value.trim());
      month.setAttribute(
        "aria-invalid",
        !month.value.trim() ? "true" : "false"
      );

      year.classList.toggle("input-error", !year.value.trim());
      year.setAttribute("aria-invalid", !year.value.trim() ? "true" : "false");

      if (expValidation) isValid = false;
    } else {
      inputElement = document.getElementById(field);
      errorElement = document.getElementById(field + "Error");

      errorElement.textContent = errorMessage;
      inputElement.classList.toggle("input-error", !!errorMessage);
      inputElement.setAttribute(
        "aria-invalid",
        !!errorMessage ? "true" : "false"
      );

      if (errorMessage) isValid = false;
    }
  }

  if (isValid) {
    console.log("Form submitted successfully", data);

    document.getElementById(
      "displayExp"
    ).textContent = `${data.month}/${data.year}`;
    document.getElementById("displayName").textContent = data.name;
    document.getElementById("displayNumber").textContent = data.number;
    document.getElementById("displayCvc").textContent = data.cvc;

    form.style.display = "none";
    thankYouSection.hidden = false;
    thankYouSection.style.display = "grid";

    document.getElementById("thank-you-heading").focus();
  }
});

const continueBtn = document.getElementById("continueBtn");

continueBtn.addEventListener("click", () => {
  thankYouSection.hidden = true;
  thankYouSection.style.display = "none";

  form.reset();
  form.style.display = "grid";

  document.getElementById("displayName").textContent = "Jane Appleseed";
  document.getElementById("displayNumber").textContent = "0000 0000 0000 0000";
  document.getElementById("displayExp").textContent = "00/00";
  document.getElementById("displayCvc").textContent = "000";

  document.getElementById("card-form-heading").focus();
});
